"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ShoppingBag, Truck, Zap } from "lucide-react";
import { VariantSelector } from "@/components/product/VariantSelector";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Typography";
import { siteConfig } from "@/constants/site";
import { useCart } from "@/context/CartContext";
import {
  getDefaultVariantSelections,
  getVariantImage,
  getVariantSummaryLabel,
  getVariantUnitPrice,
} from "@/lib/cart";
import {
  calculateShippingCost,
  type ShippingSettings,
} from "@/lib/checkout/shipping";
import type { DisplayOffer } from "@/lib/checkout/sale";
import type { LookSlot } from "@/lib/mehndiLook";
import { trackViewContent } from "@/lib/metaPixel";
import { cn, formatPrice } from "@/lib/utils";

interface MehndiLookProps {
  title: string;
  /** Every slot must have at least one product (the page checks this). */
  slots: LookSlot[];
  displayOffer: DisplayOffer;
  shippingSettings: ShippingSettings;
}

export function MehndiLook({
  title,
  slots,
  displayOffer,
  shippingSettings,
}: MehndiLookProps) {
  const cart = useCart();
  const router = useRouter();
  const [chosen, setChosen] = useState<Record<string, string>>({});
  const [variantPicks, setVariantPicks] = useState<
    Record<string, Record<string, string>>
  >({});
  const [showStickyBar, setShowStickyBar] = useState(false);
  const actionsRef = useRef<HTMLDivElement>(null);
  const viewTracked = useRef(false);

  const pieces = slots.map((slot) => {
    const product =
      slot.products.find(({ slug }) => slug === chosen[slot.id]) ??
      slot.products[0];
    const selections = {
      ...getDefaultVariantSelections(product),
      ...variantPicks[product.slug],
    };
    return {
      product,
      selections,
      slot,
      price: getVariantUnitPrice(product, selections),
      image: getVariantImage(product, selections),
      variantLabel: getVariantSummaryLabel(product, selections),
    };
  });
  const total = pieces.reduce((sum, piece) => sum + piece.price, 0);

  // Free delivery is judged on what's left after an automatic offer, so take
  // that off before promising it here.
  const offerDiscount =
    displayOffer.enabled && total >= displayOffer.minSpend
      ? Math.floor((total * displayOffer.discountPercentage) / 100)
      : 0;
  const shippingCost = calculateShippingCost(
    total - offerDiscount,
    shippingSettings,
    displayOffer.enabled,
  );

  // Once per visit, for the look as first shown — not on every swap.
  useEffect(() => {
    if (viewTracked.current) return;
    viewTracked.current = true;
    trackViewContent({
      skus: pieces.map((piece) => piece.product.sku),
      contentName: title,
      value: total,
      currency: siteConfig.currency,
    });
  }, [pieces, title, total]);

  useEffect(() => {
    const target = actionsRef.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) =>
      setShowStickyBar(!entry.isIntersecting),
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  // Pieces already in the cart are left alone, so pressing a button twice
  // (or coming back from checkout) never doubles the order.
  function addLook(): boolean {
    return pieces
      .filter(
        ({ product, selections }) => !cart.isInCart(product.slug, selections),
      )
      .map(({ product, selections }) =>
        cart.addItem(product, 1, selections, { silent: true }),
      )
      .every(Boolean);
  }

  function handleAddToCart() {
    if (addLook()) cart.openDrawer();
  }

  function handleBuyNow() {
    if (addLook()) router.push("/checkout");
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start lg:gap-16">
        <div className="grid grid-cols-2 gap-3 lg:sticky lg:top-28">
          {pieces.map(({ product, slot, image }, index) => (
            <Link
              key={slot.id}
              href={`/product/${product.slug}`}
              className={cn(
                "relative block overflow-hidden rounded-2xl bg-beige focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
                index === 0 ? "col-span-2 aspect-[4/3]" : "aspect-square",
              )}
            >
              <Image
                src={image}
                alt={product.name}
                fill
                priority={index === 0}
                sizes={
                  index === 0
                    ? "(max-width: 1024px) 100vw, 50vw"
                    : "(max-width: 1024px) 50vw, 25vw"
                }
                className="object-cover"
              />
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-6">
          {pieces.map(({ product, selections, slot, price, variantLabel }) => (
            <section
              key={slot.id}
              aria-label={slot.label}
              className="flex flex-col gap-3 border-b border-beige pb-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <Text variant="caption">
                    {slot.label}
                    {variantLabel && ` · ${variantLabel}`}
                  </Text>
                  <Link
                    href={`/product/${product.slug}`}
                    className="rounded-sm font-body text-sm font-medium text-primary transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    {product.name}
                  </Link>
                </div>
                <span className="shrink-0 font-body text-sm font-semibold text-primary">
                  {formatPrice(price)}
                </span>
              </div>

              {slot.products.length > 1 && (
                <div
                  role="radiogroup"
                  aria-label={`Choose your ${slot.label.toLowerCase()}`}
                  className="flex flex-wrap gap-2"
                >
                  {slot.products.map((option) => {
                    const isSelected = option.slug === product.slug;
                    return (
                      <button
                        key={option.slug}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        aria-label={option.name}
                        title={option.name}
                        onClick={() =>
                          setChosen((previous) => ({
                            ...previous,
                            [slot.id]: option.slug,
                          }))
                        }
                        className={cn(
                          "relative h-12 w-12 overflow-hidden rounded-xl border-2 bg-beige transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 sm:h-14 sm:w-14",
                          isSelected
                            ? "border-gold"
                            : "border-transparent hover:border-gold/50",
                        )}
                      >
                        <Image
                          src={getVariantImage(
                            option,
                            getDefaultVariantSelections(option),
                          )}
                          alt=""
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}

              {(product.variants ?? [])
                .filter((group) => group.options.length > 1)
                .map((group) => (
                  <VariantSelector
                    key={group.type}
                    group={group}
                    selectedValue={selections[group.type]}
                    onSelect={(value) =>
                      setVariantPicks((previous) => ({
                        ...previous,
                        [product.slug]: {
                          ...previous[product.slug],
                          [group.type]: value,
                        },
                      }))
                    }
                  />
                ))}
            </section>
          ))}

          <div className="flex flex-col gap-2" aria-live="polite">
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-body text-base font-medium text-primary">
                Total for {pieces.length}{" "}
                {pieces.length === 1 ? "piece" : "pieces"}
              </span>
              <span className="font-heading text-2xl font-semibold text-primary sm:text-3xl">
                {formatPrice(total)}
              </span>
            </div>
            <span
              className={cn(
                "inline-flex items-center gap-2 font-body text-sm font-medium",
                shippingCost === 0 ? "text-success" : "text-muted",
              )}
            >
              <Truck className="h-4 w-4" aria-hidden="true" />
              {shippingCost === 0
                ? "Free delivery on this look"
                : `Delivery ${formatPrice(shippingCost)}`}
            </span>
          </div>

          <div ref={actionsRef} className="flex flex-col gap-3 sm:flex-row">
            <Button
              type="button"
              variant="outline-gold"
              size="lg"
              className="sm:flex-1"
              onClick={handleAddToCart}
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              Add full look
            </Button>
            <Button
              type="button"
              variant="gold"
              size="lg"
              className="sm:flex-1"
              onClick={handleBuyNow}
            >
              <Zap className="h-4 w-4" aria-hidden="true" />
              Buy Now
            </Button>
          </div>
        </div>
      </div>

      <div
        aria-hidden={!showStickyBar}
        className={cn(
          "fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-30 flex items-center gap-4 border-t border-beige bg-white/95 px-4 py-3 pr-24 shadow-[0_-4px_16px_rgba(31,31,31,0.08)] backdrop-blur transition-transform duration-200 motion-reduce:transition-none lg:hidden",
          showStickyBar
            ? "translate-y-0"
            : "pointer-events-none translate-y-full",
        )}
      >
        <span className="font-heading text-lg font-semibold text-primary">
          {formatPrice(total)}
        </span>
        <Button
          type="button"
          variant="gold"
          size="md"
          className="flex-1"
          tabIndex={showStickyBar ? 0 : -1}
          onClick={handleBuyNow}
        >
          Buy Now
        </Button>
      </div>
    </>
  );
}
