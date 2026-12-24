"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { EmptyState } from "@/components/product";
import {
  ShippingAddressForm,
  type ShippingFieldErrors,
} from "@/components/checkout/ShippingAddressForm";
import { PaymentMethodSelector } from "@/components/checkout/PaymentMethodSelector";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { CheckoutTrustBadges } from "@/components/checkout/CheckoutTrustBadges";
import {
  PromoCodeInput,
  type AppliedPromo,
} from "@/components/checkout/PromoCodeInput";
import { PlaceOrderButton } from "@/components/checkout/PlaceOrderButton";
import { useCart } from "@/context/CartContext";
import { CartWhatsAppButton } from "@/components/cart/CartWhatsAppButton";
import { getVariantImage, getVariantSummaryLabel } from "@/lib/cart";
import { trackInitiateCheckout } from "@/lib/metaPixel";
import { consumePendingPromoCode } from "@/lib/pendingPromo";
import { siteConfig } from "@/constants/site";
import { placeOrder, type PlaceOrderResult } from "@/app/checkout/actions";
import {
  validateAddressLine1,
  validateCheckoutEmail,
  validateCity,
  validateCustomerNotes,
  validateFullName,
  validatePakistaniPhone,
  validateProvince,
  CUSTOMER_NOTES_MAX_LENGTH,
} from "@/lib/checkout/validation";
import {
  calculateShippingCost,
  type ShippingSettings,
} from "@/lib/checkout/shipping";
import { calculateBlessedFridayDiscount } from "@/lib/checkout/blessedFriday";
import { calculateSaleDiscount, isSaleActive } from "@/lib/checkout/sale";
import type { PaymentMethod, ShippingAddress } from "@/types/order";
import type { BlessedFridayOffer } from "@/types/blessedFridayOffer";
import type { SaleOffer } from "@/types/saleOffer";

/** The fields handleSubmit() can reject, in the order they appear. */
const VALIDATED_FIELDS = [
  "fullName",
  "email",
  "phone",
  "addressLine1",
  "city",
] as const;

interface CheckoutFormProps {
  initialShipping: Pick<ShippingAddress, "fullName" | "email" | "phone">;
  shippingSettings: ShippingSettings;
  /** Hide the "Have a promo code?" field entirely when no promo code is
   * currently active — see promoCodeService.hasActivePromoCode(). */
  showPromoCode: boolean;
  blessedFridayOffer: BlessedFridayOffer;
  saleOffer: SaleOffer;
}

export function CheckoutForm({
  initialShipping,
  shippingSettings,
  showPromoCode,
  blessedFridayOffer,
  saleOffer,
}: CheckoutFormProps) {
  const router = useRouter();
  const cart = useCart();

  const [shipping, setShipping] = useState<ShippingAddress>({
    fullName: initialShipping.fullName,
    email: initialShipping.email,
    phone: initialShipping.phone,
    addressLine1: "",
    addressLine2: "",
    city: "",
    province: "",
    postalCode: "",
    country: "Pakistan",
  });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(
    "cod",
  );
  const [customerNotes, setCustomerNotes] = useState("");
  const [errors, setErrors] = useState<ShippingFieldErrors>({});
  const [paymentError, setPaymentError] = useState<string | undefined>();
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [appliedPromo, setAppliedPromo] = useState<AppliedPromo | null>(null);
  const [pendingPromoCode, setPendingPromoCode] = useState("");

  // A banner CTA carries its linked code through as a pre-filled field only
  // — never auto-applied — so the customer still sees and confirms the
  // discount before it affects their total (see PromoBannerCarousel). This
  // has to be an effect (not a lazy useState initializer) since it reads
  // localStorage, which isn't available during server rendering.
  useEffect(() => {
    const code = consumePendingPromoCode();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (code) setPendingPromoCode(code);
  }, []);

  const hasTrackedCheckout = useRef(false);
  useEffect(() => {
    if (hasTrackedCheckout.current || cart.lineItems.length === 0) return;
    hasTrackedCheckout.current = true;
    trackInitiateCheckout({
      skus: cart.lineItems.map((item) => item.product.sku),
      value: cart.subtotal,
      currency: siteConfig.currency,
      numItems: cart.totalQuantity,
    });
  }, [cart.lineItems, cart.subtotal, cart.totalQuantity]);

  if (cart.lineItems.length === 0) {
    return (
      <EmptyState
        title="Your cart is empty"
        description="Add something you love before checking out."
        actionLabel="Continue Shopping"
        actionHref="/shop"
      />
    );
  }

  const effectiveShippingSettings: ShippingSettings = shippingSettings;

  // The Sale overrides Blessed Friday outright whenever it's currently
  // active (see lib/checkout/sale.ts and SaleOfferForm's copy) — never
  // both at once. Whichever one of those "wins" then never stacks with an
  // entered promo code either — the customer gets whichever saves them
  // more. create_order() independently makes the same choices server-side
  // from the same settings, so this is a preview that always matches
  // what's charged.
  const saleActive = isSaleActive(saleOffer);
  const saleDiscount = calculateSaleDiscount(cart.subtotal, saleOffer);
  const blessedFridayDiscount = saleActive
    ? 0
    : calculateBlessedFridayDiscount(cart.subtotal, blessedFridayOffer);
  const autoDiscount = saleActive ? saleDiscount : blessedFridayDiscount;
  const promoDiscount = appliedPromo?.discountAmount ?? 0;
  const useAutoDiscount = autoDiscount > promoDiscount;
  const effectiveDiscountAmount = Math.max(autoDiscount, promoDiscount);
  // Whether an offer is in play for shipping purposes — mirrors
  // create_order()'s v_sale_active or v_bf_enabled or v_promo_id is not
  // null check, which decides whether freeShippingEnabledOffers or
  // freeShippingEnabledNormalOrders governs the free-shipping-above-
  // threshold perk.
  const isOfferActive =
    saleActive || blessedFridayOffer.enabled || Boolean(appliedPromo);
  const effectiveDiscountLabel = useAutoDiscount
    ? saleActive
      ? `${saleOffer.name.trim() || "Sale"} (${saleOffer.discountPercentage}% off)`
      : `Blessed Friday Offer (${blessedFridayOffer.discountPercentage}% off)`
    : undefined;
  const effectivePromoCode = useAutoDiscount ? null : appliedPromo?.code;

  const fieldErrorHint = Object.values(errors).some(Boolean)
    ? "Please fix the highlighted fields above."
    : undefined;

  function updateField(field: keyof ShippingAddress, value: string) {
    setShipping((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors: ShippingFieldErrors = {
      fullName: validateFullName(shipping.fullName),
      email: validateCheckoutEmail(shipping.email),
      phone: validatePakistaniPhone(shipping.phone),
      addressLine1: validateAddressLine1(shipping.addressLine1),
      city: validateCity(shipping.city),
      province: validateProvince(shipping.province),
    };
    const notesError = validateCustomerNotes(customerNotes);
    const nextPaymentError = paymentMethod
      ? undefined
      : "Select a payment method.";

    setErrors(nextErrors);
    setPaymentError(nextPaymentError);
    setFormError(notesError ?? null);

    const hasFieldErrors = Object.values(nextErrors).some(Boolean);
    if (hasFieldErrors || nextPaymentError || notesError || !paymentMethod) {
      // Place Order sits far below the address fields, so take the customer
      // to the first one that needs fixing.
      const firstInvalid = VALIDATED_FIELDS.find((name) => nextErrors[name]);
      const input =
        firstInvalid && event.currentTarget.elements.namedItem(firstInvalid);
      if (input instanceof HTMLElement) {
        input.scrollIntoView({ block: "center" });
        input.focus({ preventScroll: true });
      }
      return;
    }

    setIsSubmitting(true);
    setFormError(null);

    // placeOrder() returns its own errors; it only rejects when the request
    // itself fails, e.g. the connection drops. The order may still have been
    // created by then, so the message must not simply say to try again.
    const result = await placeOrder({
      items: cart.lineItems.map((item) => ({
        productSlug: item.productSlug,
        quantity: item.quantity,
        selectedVariants: item.selectedVariants,
      })),
      paymentMethod,
      shipping,
      customerNotes,
      promoCode: appliedPromo?.code,
    }).catch(
      (): PlaceOrderResult => ({
        error:
          "The connection dropped before we could confirm your order. Please message us on WhatsApp to check it before trying again.",
      }),
    );

    if (result.error || !result.orderNumber) {
      setIsSubmitting(false);
      setFormError(result.error ?? "Something went wrong. Please try again.");
      // create_order() is the final authority on the code's validity — if it
      // rejected the code (expired/limit hit in the moment between Apply and
      // Submit), clear it here so the customer can retry without it blocking
      // checkout, rather than resubmitting the same now-invalid code.
      if (result.error?.toLowerCase().includes("promo code")) {
        setAppliedPromo(null);
      }
      return;
    }

    cart.clearCart();
    const confirmationUrl = result.guestToken
      ? `/order-confirmation/${result.orderNumber}?token=${result.guestToken}`
      : `/order-confirmation/${result.orderNumber}`;
    router.push(confirmationUrl);
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-start"
    >
      <CartWhatsAppButton />
      <div className="flex flex-col gap-8 lg:col-span-2">
        <section className="flex flex-col gap-4 rounded-sm border border-beige p-6">
          <h2 className="font-heading text-lg font-semibold text-primary">
            Shipping Address
          </h2>
          <ShippingAddressForm
            values={shipping}
            errors={errors}
            onChange={updateField}
          />
        </section>

        <section className="rounded-sm border border-beige p-6">
          <PaymentMethodSelector
            value={paymentMethod}
            onChange={(method) => {
              setPaymentMethod(method);
              setPaymentError(undefined);
            }}
            error={paymentError}
            shippingCost={calculateShippingCost(
              cart.subtotal - effectiveDiscountAmount,
              effectiveShippingSettings,
              isOfferActive,
            )}
          />
        </section>

        <section className="flex flex-col gap-2 rounded-sm border border-beige p-6">
          <label
            htmlFor="customerNotes"
            className="font-body text-sm font-medium text-primary"
          >
            Order Notes (optional)
          </label>
          <textarea
            id="customerNotes"
            name="customerNotes"
            rows={3}
            maxLength={CUSTOMER_NOTES_MAX_LENGTH}
            placeholder="e.g. Please call before delivery."
            value={customerNotes}
            onChange={(event) => setCustomerNotes(event.target.value)}
            className="w-full rounded-2xl border border-beige bg-white px-4 py-3 font-body text-sm text-primary placeholder:text-muted focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold"
          />
        </section>

        <div className="hidden lg:block">
          <PlaceOrderButton
            paymentMethod={paymentMethod}
            isSubmitting={isSubmitting}
            disabled={false}
            error={formError}
            fieldErrorHint={fieldErrorHint}
          />
        </div>
      </div>

      <div className="flex flex-col gap-4 lg:sticky lg:top-24">
        {showPromoCode && (
          <div className="rounded-sm border border-beige p-6">
            <PromoCodeInput
              subtotal={cart.subtotal}
              email={shipping.email}
              appliedPromo={appliedPromo}
              onApply={setAppliedPromo}
              onRemove={() => setAppliedPromo(null)}
              initialCode={pendingPromoCode}
            />
          </div>
        )}
        <OrderSummary
          items={cart.lineItems.map((item) => ({
            key: item.key,
            imageUrl: getVariantImage(item.product, item.selectedVariants) ?? null,
            name: item.product.name,
            variantLabel: getVariantSummaryLabel(
              item.product,
              item.selectedVariants,
            ),
            quantity: item.quantity,
            lineTotal: item.lineSubtotal,
          }))}
          subtotal={cart.subtotal}
          shippingSettings={effectiveShippingSettings}
          discountAmount={effectiveDiscountAmount}
          promoCode={effectivePromoCode}
          discountLabel={effectiveDiscountLabel}
          blessedFridayOffer={blessedFridayOffer}
          saleOffer={saleOffer}
          saleActive={saleActive}
          isOfferActive={isOfferActive}
        />
        <CheckoutTrustBadges />
        <div className="lg:hidden">
          <PlaceOrderButton
            paymentMethod={paymentMethod}
            isSubmitting={isSubmitting}
            disabled={false}
            error={formError}
            fieldErrorHint={fieldErrorHint}
          />
        </div>
      </div>
    </form>
  );
}
