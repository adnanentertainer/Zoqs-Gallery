"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { Eye, ShoppingBag } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { RatingStars } from "@/components/shared/RatingStars";
import { WishlistButton } from "@/components/wishlist/WishlistButton";
import { ProductPhoto } from "@/components/product/ProductPhoto";
import { QuickViewModal } from "@/components/product/QuickViewModal";
import { categoryLabel, cn, formatPrice } from "@/lib/utils";
import { getDefaultVariantSelections } from "@/lib/cart";
import {
  getDiscountPercentage,
  getProductBadge,
  isInStock,
} from "@/lib/products";
import { useCart } from "@/context/CartContext";
import { usePromoStatus } from "@/context/PromoStatusContext";
import { registerProduct } from "@/lib/productCache";
import type { Product, ProductBadge } from "@/types";

const badgeVariant: Record<
  ProductBadge,
  "gold" | "default" | "error" | "outline" | "warning"
> = {
  New: "gold",
  "Best Seller": "default",
  Sale: "error",
  "Limited Stock": "warning",
  "Out of Stock": "outline",
};

const iconButtonStyles =
  "inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-primary opacity-90 shadow-sm transition-colors hover:bg-gold hover:text-white hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold disabled:pointer-events-none disabled:opacity-40";

function preventCardNavigation(event: MouseEvent) {
  event.preventDefault();
  event.stopPropagation();
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  // While a promo code is running, a product's own "already discounted"
  // signal is hidden — stacking a strike-through sale price with a promo
  // code on top reads as deceptive. The promo discount still applies to the
  // real product.price at checkout either way.
  const promoActive = usePromoStatus();
  const badge = getProductBadge(product);
  const hideBadge = promoActive && badge === "Sale";
  const inStock = isInStock(product);
  // A group with more than one option is a real choice (size, color, ...)
  // that quick-add can't safely guess — route those to the product page
  // instead of silently picking the first option. See handleAddToCart.
  const requiresVariantChoice = (product.variants ?? []).some(
    (group) => group.options.length > 1,
  );
  const [primaryImage, secondaryImage = primaryImage] = product.images;
  const cart = useCart();
  const router = useRouter();
  // The hover-swap second photo is a desktop-only interaction: mobile has no
  // hover, so it never shows there. Deferring the mount to first hover (mouse
  // only — touch taps don't fire mouseenter) means grids full of cards don't
  // download a second full image per product that most visitors never see.
  const [hasHoveredOnce, setHasHoveredOnce] = useState(false);
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  useEffect(() => {
    registerProduct(product);
  }, [product]);

  function handleAddToCart(event: MouseEvent) {
    preventCardNavigation(event);
    if (!inStock) return;
    // Options like size or color need the customer's own pick, so this
    // button only one-click-adds when there's nothing to choose; otherwise
    // it sends them to the product page to select options first.
    if (requiresVariantChoice) {
      router.push(`/product/${product.slug}`);
      return;
    }
    cart.addItem(product, 1, getDefaultVariantSelections(product));
  }

  function handleQuickView(event: MouseEvent) {
    preventCardNavigation(event);
    setQuickViewOpen(true);
  }

  return (
    <article className="group flex flex-col transition-transform duration-300 hover:-translate-y-1">
      <Link
        href={`/product/${product.slug}`}
        onMouseEnter={() => setHasHoveredOnce(true)}
        className="relative block aspect-[3/4] w-full overflow-hidden rounded-2xl bg-beige shadow-sm transition-shadow duration-300 group-hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
      >
        <ProductPhoto
          src={primaryImage}
          alt={product.name}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          loading="lazy"
          className={cn(
            "object-cover transition-opacity duration-500",
            !inStock && "opacity-60",
            "group-hover:opacity-0",
          )}
        />
        {hasHoveredOnce && (
          <ProductPhoto
            src={secondaryImage}
            alt=""
            aria-hidden="true"
            shimmer={false}
            loaderClassName="opacity-0 group-hover:opacity-100"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={cn(
              "object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100",
              !inStock && "group-hover:opacity-60",
            )}
          />
        )}

        {badge && !hideBadge && (
          <Badge
            variant={badgeVariant[badge]}
            className="absolute left-3 top-3"
          >
            {badge}
          </Badge>
        )}

        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <WishlistButton
            productSlug={product.slug}
            productName={product.name}
            className={iconButtonStyles}
            iconClassName="h-4 w-4"
          />
          <button
            type="button"
            onClick={handleQuickView}
            aria-label={`Quick view ${product.name}`}
            className={iconButtonStyles}
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!inStock}
            aria-label={
              !inStock
                ? `${product.name} is out of stock`
                : requiresVariantChoice
                  ? `Choose options for ${product.name}`
                  : `Add ${product.name} to cart`
            }
            title={requiresVariantChoice ? "Choose options" : "Add to cart"}
            className={iconButtonStyles}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </Link>

      <div className="mt-3 flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <span className="font-body text-xs uppercase tracking-wide text-muted">
            {categoryLabel(product.categorySlug)}
          </span>
          {product.isWeddingPick && (
            <span className="inline-flex items-center rounded-sm border border-gold/40 bg-secondary px-1.5 py-0.5 font-body text-[0.6rem] font-semibold uppercase tracking-[0.06em] text-maroon">
              Wedding Pick
            </span>
          )}
        </div>
        <Link
          href={`/product/${product.slug}`}
          className="line-clamp-2 rounded-sm font-body text-sm font-medium text-primary transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          {product.name}
        </Link>
        <div className="flex items-center gap-1.5">
          <RatingStars rating={product.rating} />
          <span className="font-body text-xs text-muted">
            ({product.reviewsCount})
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "font-body text-sm font-semibold",
              product.originalPrice && !promoActive
                ? "text-success"
                : "text-primary",
            )}
          >
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && !promoActive && (
            <span className="font-body text-xs text-muted line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
          {!promoActive && getDiscountPercentage(product) !== undefined && (
            <span className="inline-flex items-center rounded-full bg-error px-2 py-0.5 font-body text-[0.65rem] font-semibold text-white">
              -{getDiscountPercentage(product)}%
            </span>
          )}
        </div>
      </div>

      {quickViewOpen && (
        <QuickViewModal
          product={product}
          onClose={() => setQuickViewOpen(false)}
        />
      )}
    </article>
  );
}
