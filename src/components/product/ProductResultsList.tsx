"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ProductGrid } from "@/components/product/ProductGrid";
import type { Product } from "@/types";

interface ProductResultsListProps {
  initialProducts: Product[];
  /** Slugs of every product after the first page, in display order. */
  remainingSlugs: string[];
  pageSize: number;
}

export function ProductResultsList({
  initialProducts,
  remainingSlugs,
  pageSize,
}: ProductResultsListProps) {
  const [loadedProducts, setLoadedProducts] = useState<Product[]>([]);
  // Counts slugs asked for, not products received: one that was hidden or
  // removed since the page was built comes back missing and must not be
  // requested again.
  const [requestedCount, setRequestedCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const isLoadingRef = useRef(false);
  const hasMore = requestedCount < remainingSlugs.length;

  // Every page whose products can change while mounted (Shop, Category,
  // Wedding Collection, Search) gives ProductResults a `key` tied to the
  // filters/search params, which remounts this list and starts it afresh.

  const loadMore = useCallback(async () => {
    if (isLoadingRef.current) return;
    isLoadingRef.current = true;
    setIsLoading(true);
    setHasFailed(false);

    const slugs = remainingSlugs.slice(
      requestedCount,
      requestedCount + pageSize,
    );
    try {
      const params = new URLSearchParams({ slugs: slugs.join(",") });
      const response = await fetch(`/api/products/lookup?${params.toString()}`);
      if (!response.ok) throw new Error(`Lookup failed: ${response.status}`);
      const products = (await response.json()) as Product[];
      setLoadedProducts((current) => [...current, ...products]);
      setRequestedCount(requestedCount + slugs.length);
    } catch {
      setHasFailed(true);
    } finally {
      isLoadingRef.current = false;
      setIsLoading(false);
    }
  }, [pageSize, remainingSlugs, requestedCount]);

  // Fetches the next batch a good distance before the visitor reaches the
  // end of the grid. Re-observing after each batch re-checks the position,
  // so a tall screen keeps loading until it's full. After a failure it
  // waits for the button instead of retrying in a loop.
  useEffect(() => {
    if (!hasMore || hasFailed || isLoading) return;
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) void loadMore();
      },
      { rootMargin: "800px" },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasFailed, hasMore, isLoading, loadMore]);

  const visibleProducts = [...initialProducts, ...loadedProducts];
  const totalCount =
    visibleProducts.length + (remainingSlugs.length - requestedCount);

  return (
    <div className="flex flex-col gap-8">
      <p className="font-body text-sm text-muted" aria-live="polite">
        Showing 1–{visibleProducts.length} of {totalCount} products
      </p>
      <ProductGrid products={visibleProducts} />
      {hasMore && !hasFailed && (
        <div
          ref={sentinelRef}
          className="flex h-10 w-full items-center justify-center font-body text-sm text-muted"
        >
          {isLoading && "Loading more products…"}
        </div>
      )}
      {hasFailed && (
        <div className="flex flex-col items-center gap-3 text-center">
          <p role="alert" className="font-body text-sm text-muted">
            We couldn&rsquo;t load more products. Please check your connection.
          </p>
          <button
            type="button"
            onClick={() => void loadMore()}
            className="rounded-full border border-gold px-6 py-2.5 font-body text-sm font-semibold text-primary transition-colors hover:bg-gold hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );
}
