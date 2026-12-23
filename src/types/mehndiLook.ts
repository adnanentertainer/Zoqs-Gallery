/** One part of the look (e.g. the jhumka) and the products that can fill it.
 * The first product that's in stock is the one preselected for shoppers. */
export interface MehndiLookGroup {
  id: string;
  label: string;
  productSlugs: string[];
}

/** Admin-managed content of /mehndi-look, stored in site_settings under
 * "mehndi_look" and edited from /admin/mehndi-look. Prices and stock are
 * never stored here: they always come from the live products. */
export interface MehndiLookSettings {
  enabled: boolean;
  title: string;
  intro: string;
  groups: MehndiLookGroup[];
}

export const MEHNDI_LOOK_LIMITS = {
  title: 60,
  intro: 200,
  label: 40,
  groups: 6,
  productsPerGroup: 12,
} as const;

/** Used until an admin saves their own version. Most pieces have only one or
 * two in stock, so each group lists alternatives instead of a single item. */
export const DEFAULT_MEHNDI_LOOK_SETTINGS: MehndiLookSettings = {
  enabled: true,
  title: "The Mehndi Look",
  intro: "Jhumka, gajra bracelet and ring, matched in gold tone.",
  groups: [
    {
      id: "jhumka",
      label: "Jhumka",
      productSlugs: [
        "royal-pearl-jhumka-earrings-golden-elegance",
        "royal-sunburst-jhumka-earrings-golden-elegance",
        "royal-white-zircon-jhumka-earrings-golden-noor",
        "royal-crystal-drop-jhumka-earrings-golden-elegance",
      ],
    },
    {
      id: "gajra",
      label: "Gajra bracelet",
      productSlugs: [
        "pearl-bloom-adjustable-cream-pearl-gajra-bracelet",
        "blush-pink-adjustable-beaded-gajra-bracelet",
        "pistachio-bloom-adjustable-green-beaded-gajra-bracelet",
        "champagne-bloom-adjustable-beaded-gajra-bracelet",
        "crimson-bloom-ruby-red-beaded-gajra-bracelet",
        "navratan-bloom-adjustable-multicolour-beaded-pearl-gajra-bracelet",
      ],
    },
    {
      id: "ring",
      label: "Ring",
      productSlugs: [
        "royal-clover-sparkle-crystal-ring-gold-silver",
        "royal-sparkle-clover-crystal-ring-gold",
        "royal-radiance-crystal-sunburst-ring-gold-silver",
        "royal-radiance-oval-crystal-halo-ring-gold",
        "royal-luxe-crystal-link-band-ring-gold",
        "royal-four-row-white-stone-gold-band-ring",
      ],
    },
  ],
};
