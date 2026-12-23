export type Nullable<T> = T | null;

export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export type ProductBadge =
  "New" | "Best Seller" | "Sale" | "Limited Stock" | "Out of Stock";

export type ProductColor =
  | "Gold"
  | "Silver"
  | "Rose Gold"
  | "Pearl"
  | "Multicolor"
  | "Black"
  | "White"
  | "Red"
  | "Pink"
  | "Blue"
  | "Green"
  | "Purple"
  | "Maroon"
  | "Beige"
  | "Bronze"
  | "Copper"
  | "Turquoise"
  | "Champagne";

export type ProductMaterial =
  | "Artificial Gold"
  | "Artificial Silver"
  | "Kundan"
  | "Pearl"
  | "Crystal"
  | "Stainless Steel"
  | "Alloy"
  | "Beaded"
  | "Brass"
  | "Copper"
  | "Oxidized Silver"
  | "Antique Gold"
  | "Antique Silver"
  | "Meenakari"
  | "Thread"
  | "Resin"
  | "Rhinestone"
  | "Cubic Zirconia"
  | "Enamel"
  | "Wood"
  | "Fabric"
  | "Terracotta";

export type ProductOccasion =
  | "Everyday"
  | "Party"
  | "Wedding"
  | "Bridal"
  | "Festive"
  | "Gift"
  | "Engagement"
  | "Mehndi"
  | "Valima"
  | "Eid"
  | "Anniversary"
  | "Formal"
  | "Casual"
  | "Office Wear";

export interface ProductVariantOption {
  value: string;
  label: string;
  swatch?: string;
  priceOverride?: number;
  inStock?: boolean;
  /** This option's own stock count, when the admin tracks it per-variant
   * (product_variants.stock). Undefined/null means this option draws from
   * the base product's shared `stock` instead of its own pool — see
   * getMaxAddableQuantity in lib/cart.ts, which is what actually enforces
   * this distinction when adding to the cart. */
  stock?: number | null;
  image?: string;
}

export interface ProductVariantGroup {
  type: "color" | "size" | "style";
  label: string;
  options: ProductVariantOption[];
}

export interface Product {
  id: string;
  /** Matches g:id in /product-feed.xml, so it's the ID the Meta Pixel must
   * send. Undefined when the product has none set in admin. */
  sku?: string;
  slug: string;
  name: string;
  categorySlug: string;
  description: string;
  shortDescription?: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  images: string[];
  isNew: boolean;
  isBestSeller: boolean;
  isFeatured: boolean;
  stock: number;
  material: ProductMaterial;
  color: ProductColor;
  occasion: ProductOccasion;
  tags: string[];
  weight?: string;
  dimensions?: string;
  careInstructions?: string[];
  variants?: ProductVariantGroup[];
  minStockLevel?: number;
  /** Explicit admin selection — never inferred from category/occasion — that
   * surfaces this product in the homepage "Wedding Season Favourites"
   * section and the /wedding-collection page. See weddingDisplayOrder for
   * where it sorts among other picks. */
  isWeddingPick?: boolean;
  /** Lower shows first within the wedding collection; ties fall back to
   * newest first. Irrelevant when isWeddingPick is false. */
  weddingDisplayOrder?: number;
  createdAt?: string;
  updatedAt?: string;
}

/** Minimal projection of Product for the quick-search overlay
 * (SearchTrigger) -- just the fields searchProducts() matches on plus what
 * the suggestion row renders, so that one-time catalog fetch isn't also
 * hauling every product's images/variants/description over the wire. */
export interface ProductSearchSummary {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  price: number;
  material: ProductMaterial;
  color: ProductColor;
  occasion: ProductOccasion;
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  productCount: number;
  description: string;
  updatedAt?: string;
}

export interface Review {
  id: string;
  productId: string;
  customerName: string;
  rating: number;
  reviewText: string;
  date: string;
  verifiedPurchase: boolean;
  purchasedProduct: string;
}

export interface ReviewBreakdown {
  stars: 1 | 2 | 3 | 4 | 5;
  count: number;
  percentage: number;
}

/** A single curated review used for the homepage highlight reel — a subset
 * of Review's fields plus the product slug/image needed to link back. */
export interface Testimonial {
  id: string;
  customerName: string;
  rating: number;
  reviewText: string;
  verifiedPurchase: boolean;
  purchasedProduct: string;
  productSlug: string;
}

export type UserRole = "customer" | "admin";

export interface Profile {
  id: string;
  fullName: string | null;
  firstName: string | null;
  lastName: string | null;
  phone: string | null;
  avatarUrl: string | null;
  role: UserRole;
}

export interface SocialPost {
  id: string;
  image: string;
  alt: string;
  href: string;
}

export type SpecialFilter = "new" | "best-seller" | "sale";

export type AvailabilityFilter = "in-stock" | "out-of-stock";

export type SortKey =
  | "featured"
  | "newest"
  | "best-selling"
  | "price-low"
  | "price-high"
  | "rating"
  | "discount";

export interface FilterValues {
  category: string[];
  color: string[];
  material: string[];
  occasion: string[];
  special: SpecialFilter[];
  rating?: number;
  availability?: AvailabilityFilter;
  minPrice?: number;
  maxPrice?: number;
}
