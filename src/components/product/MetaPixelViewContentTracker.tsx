"use client";

import { useEffect } from "react";
import { trackViewContent } from "@/lib/metaPixel";

// Renders nothing — just fires the Meta Pixel ViewContent event once per
// product page load, mirroring RecentlyViewedTracker's pattern.
export function MetaPixelViewContentTracker({
  sku,
  productName,
  price,
  currency,
}: {
  sku: string | undefined;
  productName: string;
  price: number;
  currency: string;
}) {
  useEffect(() => {
    trackViewContent({
      skus: [sku],
      contentName: productName,
      value: price,
      currency,
    });
  }, [sku, productName, price, currency]);

  return null;
}
