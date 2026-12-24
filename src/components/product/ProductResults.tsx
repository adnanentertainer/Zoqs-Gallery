import { ProductResultsList } from "@/components/product/ProductResultsList";
import { EmptyState } from "@/components/product/EmptyState";
import { PRODUCTS_PER_PAGE } from "@/constants/filters";
import type { Product } from "@/types";

interface ProductResultsProps {
  products: Product[];
  pageSize?: number;
  emptyTitle?: string;
  emptyDescription?: string;
  /** Shown as a "Clear Filters" link on filterable pages (Shop, Category,
   * Search) — pass emptyActionLabel/emptyActionHref instead for a curated,
   * unfilterable page (New Arrivals, Best Sellers) where "clear filters"
   * wouldn't make sense. */
  clearFiltersHref?: string;
  emptyActionLabel?: string;
  emptyActionHref?: string;
}

/**
 * Stays a server component on purpose: anything passed on to
 * ProductResultsList is sent to the browser, so it gets the first page of
 * products in full and only the slugs of the rest. The list then fetches
 * those as the visitor scrolls, in this same (already filtered and sorted)
 * order.
 */
export function ProductResults({
  products,
  pageSize = PRODUCTS_PER_PAGE,
  emptyTitle = "No jewellery found",
  emptyDescription = "Try adjusting your filters or search for something else.",
  clearFiltersHref,
  emptyActionLabel,
  emptyActionHref,
}: ProductResultsProps) {
  if (products.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        actionLabel={
          emptyActionLabel ?? (clearFiltersHref ? "Clear Filters" : undefined)
        }
        actionHref={emptyActionHref ?? clearFiltersHref}
      />
    );
  }

  return (
    <ProductResultsList
      initialProducts={products.slice(0, pageSize)}
      remainingSlugs={products.slice(pageSize).map((product) => product.slug)}
      pageSize={pageSize}
    />
  );
}
