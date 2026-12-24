"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Share2, ShoppingBag, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { VariantSelector } from "@/components/product/VariantSelector";
import { QuantitySelector } from "@/components/product/QuantitySelector";
import { ProductPrice } from "@/components/product/ProductPrice";
import { WishlistButton } from "@/components/wishlist/WishlistButton";
import { cn, formatPrice } from "@/lib/utils";
import { isInStock, isLowStock } from "@/lib/products";
import { getMaxAddableQuantity, makeCartItemKey } from "@/lib/cart";
import { useCart } from "@/context/CartContext";
import { useProductVariantSelection } from "@/context/ProductVariantImageContext";
import { registerProduct } from "@/lib/productCache";
import type { Product } from "@/types";

type CartStatus = "idle" | "loading" | "added";

const iconButtonStyles =
  "inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-beige text-primary transition-colors hover:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold";

interface ProductActionsProps {
  product: Product;
}

export function ProductActions({ product }: ProductActionsProps) {
  const cart = useCart();
  const router = useRouter();
  const { selections, setSelections } = useProductVariantSelection();
  const [quantity, setQuantity] = useState(1);
  const [cartStatus, setCartStatus] = useState<CartStatus>("idle");
  const [linkCopied, setLinkCopied] = useState(false);
  const [shareFallbackUrl, setShareFallbackUrl] = useState<string | null>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const primaryActionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerProduct(product);
  }, [product]);

  // The mobile sticky bar duplicates the Add to Cart / Buy Now buttons
  // above, so it only appears once those have scrolled out of view —
  // otherwise a shopper sees the same two buttons twice on first load.
  useEffect(() => {
    const target = primaryActionsRef.current;
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => setShowStickyBar(!entry.isIntersecting),
      { rootMargin: "0px 0px -1px 0px" },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const selectedOptions = (product.variants ?? []).map((group) =>
    group.options.find((option) => option.value === selections[group.type])!,
  );
  const variantOutOfStock = selectedOptions.some(
    (option) => option.inStock === false,
  );
  const priceOverride = selectedOptions.find(
    (option) => option.priceOverride !== undefined,
  )?.priceOverride;
  const currentPrice = priceOverride ?? product.price;
  const productInStock = isInStock(product);
  const canPurchase = productInStock && !variantOutOfStock;
  // A variant with its own tracked stock (e.g. only 1 "Half white" left)
  // must cap the stepper on its own number, not the base product's shared
  // stock -- otherwise switching to a near-sold-out color still let a
  // shopper dial up a quantity no color variant could actually fulfill.
  const maxQuantity = Math.max(
    1,
    getMaxAddableQuantity(
      cart.items,
      product,
      selections,
      makeCartItemKey(product.slug, selections),
    ),
  );

  // Re-clamp the stepper the moment a variant switch lowers maxQuantity
  // (e.g. from 2 "Black" down to 1 "Half white") instead of leaving a
  // stale, now-unfulfillable quantity selected.
  const [previousMaxQuantity, setPreviousMaxQuantity] = useState(maxQuantity);
  if (maxQuantity !== previousMaxQuantity) {
    setPreviousMaxQuantity(maxQuantity);
    if (quantity > maxQuantity) setQuantity(maxQuantity);
  }

  function handleAddToCart() {
    if (!canPurchase) return;
    // silent:false lets addItem's own toast explain a blocked add (e.g. a
    // different color of this same low-stock product already claimed the
    // shared stock) instead of the generic success toast — only show the
    // button's "Added to Cart" animation when it actually went through.
    const added = cart.addItem(product, quantity, selections, {
      silent: true,
    });
    if (!added) return;
    setCartStatus("loading");
    window.setTimeout(() => {
      setCartStatus("added");
      window.setTimeout(() => setCartStatus("idle"), 2200);
    }, 500);
  }

  function handleBuyNow() {
    if (!canPurchase) return;
    const added = cart.addItem(product, quantity, selections, {
      silent: true,
    });
    if (!added) return;
    // Login/register prompt (/checkout/start) is disabled — go straight to
    // checkout so guests aren't asked to sign in first.
    router.push("/checkout");
  }

  async function handleShare() {
    const shareData = {
      title: product.name,
      text: product.description,
      url: typeof window !== "undefined" ? window.location.href : "",
    };

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // user dismissed the native share sheet
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(shareData.url);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2200);
    } catch {
      // Clipboard write failed (unsupported browser, denied permission, etc).
      // Fall back to showing the link so the user can copy it manually.
      setShareFallbackUrl(shareData.url);
      window.setTimeout(() => setShareFallbackUrl(null), 8000);
    }
  }

  return (
    <div className="flex flex-col gap-5">
      {(product.variants ?? []).map((group) => (
        <VariantSelector
          key={group.type}
          group={group}
          selectedValue={selections[group.type]}
          onSelect={(value) =>
            setSelections((prev) => ({ ...prev, [group.type]: value }))
          }
        />
      ))}

      {priceOverride !== undefined && (
        <ProductPrice product={product} price={currentPrice} size="md" />
      )}

      <div className="flex flex-wrap items-end gap-6">
        <QuantitySelector
          value={quantity}
          max={maxQuantity}
          onChange={setQuantity}
        />
        {canPurchase &&
          productInStock &&
          isLowStock(product) && (
            <span className="pb-3 font-body text-sm font-medium text-error">
              Only {product.stock} left in stock
            </span>
          )}
        {variantOutOfStock && (
          <span className="pb-3 font-body text-sm font-medium text-error">
            This option is out of stock
          </span>
        )}
      </div>

      <div ref={primaryActionsRef} className="flex flex-col gap-3">
        <div className="flex gap-3">
          <Button
            type="button"
            variant="gold"
            size="lg"
            className="flex-1"
            onClick={handleAddToCart}
            isLoading={cartStatus === "loading"}
            disabled={!canPurchase}
          >
            {cartStatus === "added" ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                Added to Cart
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                Add to Cart
              </>
            )}
          </Button>
          <WishlistButton
            productSlug={product.slug}
            productName={product.name}
            className={iconButtonStyles}
            iconClassName="h-5 w-5"
          />
        </div>

        <div className="flex gap-3">
          <Button
            type="button"
            variant="gold"
            size="lg"
            className="flex-1"
            onClick={handleBuyNow}
            disabled={!canPurchase}
          >
            <Zap className="h-4 w-4" aria-hidden="true" />
            Buy Now
          </Button>
          <button
            type="button"
            onClick={handleShare}
            aria-label="Share this product"
            className={iconButtonStyles}
          >
            {linkCopied ? (
              <Check className="h-5 w-5 text-success" aria-hidden="true" />
            ) : (
              <Share2 className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        <div aria-live="polite" className="min-h-5">
          {linkCopied && (
            <p className="font-body text-sm text-success">Link copied!</p>
          )}
          {shareFallbackUrl && (
            <p className="break-all font-body text-sm text-muted">
              Couldn&apos;t copy automatically — copy this link:{" "}
              <span className="underline">{shareFallbackUrl}</span>
            </p>
          )}
        </div>
      </div>

      <div
        aria-hidden={!showStickyBar}
        className={cn(
          "fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-30 flex items-center gap-3 border-t border-beige bg-white/95 px-4 py-3 max-[359px]:gap-2 max-[359px]:px-3 shadow-[0_-4px_16px_rgba(31,31,31,0.08)] backdrop-blur transition-transform duration-200 motion-reduce:transition-none lg:hidden",
          showStickyBar ? "translate-y-0" : "pointer-events-none translate-y-full",
        )}
      >
        <div className="flex flex-col leading-tight">
          <span className="font-body text-[0.65rem] uppercase tracking-wide text-muted">
            Price
          </span>
          <span className="whitespace-nowrap font-heading text-lg font-semibold text-primary">
            {formatPrice(currentPrice)}
          </span>
        </div>
        <Button
          type="button"
          variant="outline-gold"
          size="md"
          className="flex-1 whitespace-nowrap px-2! max-[359px]:px-1! max-[359px]:text-xs!"
          tabIndex={showStickyBar ? 0 : -1}
          onClick={handleAddToCart}
          isLoading={cartStatus === "loading"}
          disabled={!canPurchase}
        >
          {cartStatus === "added" ? "Added" : "Add to Cart"}
        </Button>
        <Button
          type="button"
          variant="gold"
          size="md"
          className="flex-1 whitespace-nowrap px-2! max-[359px]:px-1! max-[359px]:text-xs!"
          tabIndex={showStickyBar ? 0 : -1}
          onClick={handleBuyNow}
          disabled={!canPurchase}
        >
          Buy Now
        </Button>
      </div>
    </div>
  );
}
