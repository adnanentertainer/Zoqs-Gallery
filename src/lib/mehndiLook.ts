import {
  getDedicatedVariantStock,
  getDefaultVariantSelections,
} from "@/lib/cart";
import { isInStock } from "@/lib/products";
import type { Product } from "@/types";
import {
  MEHNDI_LOOK_LIMITS,
  type MehndiLookGroup,
  type MehndiLookSettings,
} from "@/types/mehndiLook";

export interface LookSlot {
  id: string;
  label: string;
  products: Product[];
}

function isAvailable(product: Product): boolean {
  if (!isInStock(product)) return false;
  const variantStock = getDedicatedVariantStock(
    product,
    getDefaultVariantSelections(product),
  );
  return variantStock === undefined || variantStock > 0;
}

/** Fills each group with the products that can be bought right now, in the
 * admin's order. A slot comes back empty when all its products are sold out
 * or removed. */
export function buildMehndiLook(
  groups: MehndiLookGroup[],
  products: Product[],
): LookSlot[] {
  const bySlug = new Map(products.map((product) => [product.slug, product]));
  return groups.map(({ id, label, productSlugs }) => ({
    id,
    label,
    products: productSlugs
      .flatMap((slug) => bySlug.get(slug) ?? [])
      .filter(isAvailable),
  }));
}

function cleanText(value: unknown): string {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
}

/** Checks and tidies settings before they're saved, and when they're read
 * back. Takes `unknown` because it guards both a Server Action (callable with
 * anything) and a free-form jsonb column. */
export function parseMehndiLookSettings(
  input: unknown,
): { settings: MehndiLookSettings } | { error: string } {
  const raw = (input ?? {}) as Partial<
    Record<keyof MehndiLookSettings, unknown>
  >;
  const limits = MEHNDI_LOOK_LIMITS;

  const title = cleanText(raw.title);
  if (!title) return { error: "Please enter a page title." };
  if (title.length > limits.title) {
    return { error: `Keep the title under ${limits.title} characters.` };
  }
  const intro = cleanText(raw.intro);
  if (intro.length > limits.intro) {
    return { error: `Keep the intro under ${limits.intro} characters.` };
  }

  if (!Array.isArray(raw.groups) || raw.groups.length === 0) {
    return { error: "Add at least one group of items." };
  }
  if (raw.groups.length > limits.groups) {
    return { error: `Use at most ${limits.groups} groups.` };
  }

  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();
  const groups: MehndiLookGroup[] = [];

  for (const entry of raw.groups as unknown[]) {
    const group = (entry ?? {}) as Partial<
      Record<keyof MehndiLookGroup, unknown>
    >;
    const label = cleanText(group.label);
    if (!label) return { error: "Give every group a name." };
    if (label.length > limits.label) {
      return { error: `Keep group names under ${limits.label} characters.` };
    }
    const id = cleanText(group.id);
    if (!id || seenIds.has(id)) {
      return { error: "Something went wrong. Reload the page and try again." };
    }
    seenIds.add(id);

    const slugs = Array.isArray(group.productSlugs)
      ? group.productSlugs.map(cleanText).filter(Boolean)
      : [];
    if (slugs.length === 0) {
      return { error: `Add at least one item to "${label}".` };
    }
    if (slugs.length > limits.productsPerGroup) {
      return {
        error: `Use at most ${limits.productsPerGroup} items in "${label}".`,
      };
    }
    for (const slug of slugs) {
      // The same product in two groups would put it in the cart twice.
      if (seenSlugs.has(slug)) {
        return { error: "The same item is added more than once." };
      }
      seenSlugs.add(slug);
    }
    groups.push({ id, label, productSlugs: slugs });
  }

  return { settings: { enabled: raw.enabled === true, title, intro, groups } };
}
