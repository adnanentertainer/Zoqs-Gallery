// The catalogue item IDs Meta knows are the g:id values in /product-feed.xml,
// which are SKUs (see productFeedService.ts). content_ids must equal them
// exactly or Meta can't tell which catalogue product an event is about, so
// never pass a database id here.
//
// A product with no SKU isn't in the feed at all. Its event is still sent,
// just without product fields: the visit or sale counts, but no unknown ID
// is reported.
export function catalogFields(
  skus: (string | null | undefined)[],
): { content_ids: string[]; content_type: "product" } | Record<string, never> {
  const ids = [...new Set(skus.filter((sku): sku is string => !!sku))];
  return ids.length > 0 ? { content_ids: ids, content_type: "product" } : {};
}
