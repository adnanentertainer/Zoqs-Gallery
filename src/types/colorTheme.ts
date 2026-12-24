export interface ColorThemeTokens {
  /** Body text, headings — overrides --color-charcoal. */
  primary: string;
  /** Page background — overrides --color-cream. */
  secondary: string;
  /** CTAs, focus rings, the "gold" accent everywhere in the UI — overrides
   * --color-gold. Every value here is pre-checked at >= 4.5:1 contrast on
   * white, the same bar the original gold/maroon were tuned to. */
  accent: string;
  /** Card/section surface tint, borders — overrides --color-beige. */
  beige: string;
  /** Secondary text (prices' "of", captions, timestamps) — overrides
   * --color-muted. */
  muted: string;
}

export interface ColorTheme {
  id: string;
  name: string;
  mood: string;
  tokens: ColorThemeTokens;
}

// Maroon (Wedding Collection accent), success, and error are deliberately
// NOT themed -- maroon is a fixed bridal-red brand element independent of
// the general theme, and success/error are functional (cart/form) colors
// that should mean the same thing regardless of which theme is active.
export const COLOR_THEMES: ColorTheme[] = [
  {
    id: "default",
    name: "Default",
    mood: "Ivory & antique gold -- what the site uses today.",
    tokens: {
      primary: "#1c1a17",
      secondary: "#faf6ef",
      accent: "#8a6a24",
      beige: "#ece3d3",
      muted: "#6f6a61",
    },
  },
  {
    id: "rose-gold",
    name: "Rose Gold & Blush",
    mood: "Romantic, feminine, bridal-shower soft.",
    tokens: {
      primary: "#241a1c",
      secondary: "#fdf3f0",
      accent: "#9c5f4a",
      beige: "#f3e0da",
      muted: "#756560",
    },
  },
  {
    id: "emerald-gold",
    name: "Emerald & Gold",
    mood: "Rich jewel-tone, classic bridal green.",
    tokens: {
      primary: "#141f18",
      secondary: "#f6f8f4",
      accent: "#1a5c3f",
      beige: "#e3ebe0",
      muted: "#5f6b62",
    },
  },
  {
    id: "royal-sapphire",
    name: "Royal Sapphire & Gold",
    mood: "Regal, cool, formal-occasion elegant.",
    tokens: {
      primary: "#141a24",
      secondary: "#f5f7fa",
      accent: "#243f66",
      beige: "#e2e7ef",
      muted: "#5f6672",
    },
  },
  {
    id: "ruby-champagne",
    name: "Ruby & Champagne",
    mood: "Bold bridal red, festive and warm.",
    tokens: {
      primary: "#1f1315",
      secondary: "#fbf3ee",
      accent: "#7a1a35",
      beige: "#f0e2de",
      muted: "#6f6360",
    },
  },
  {
    id: "antique-copper",
    name: "Antique Copper & Ivory",
    mood: "Warm metallic alternative to gold, earthy.",
    tokens: {
      primary: "#1e1712",
      secondary: "#f8f4ee",
      accent: "#8a4a28",
      beige: "#ecdfd1",
      muted: "#6b5c52",
    },
  },
  {
    id: "plum-rose-gold",
    name: "Plum & Rose Gold",
    mood: "Modern, moody, evening-wear elegant.",
    tokens: {
      primary: "#1d1620",
      secondary: "#f8f4f7",
      accent: "#5e3152",
      beige: "#ece3e8",
      muted: "#6a616a",
    },
  },
  {
    id: "peacock-teal",
    name: "Peacock Teal & Gold",
    mood: "Distinctive, ties to the Royal Peacock sets.",
    tokens: {
      primary: "#0c1a1a",
      secondary: "#f3f8f7",
      accent: "#0b5c5c",
      beige: "#dce8e6",
      muted: "#5a6866",
    },
  },
  {
    id: "onyx-silver",
    name: "Onyx & Silver",
    mood: "Cool monochrome, fits silver/stainless pieces.",
    tokens: {
      primary: "#15171a",
      secondary: "#f6f7f8",
      accent: "#3e4750",
      beige: "#e3e6e9",
      muted: "#5c6670",
    },
  },
  {
    id: "honey-amber",
    name: "Honey Amber & Ivory",
    mood: "Warmer, more orange-toned than the default gold.",
    tokens: {
      primary: "#201a12",
      secondary: "#faf5ec",
      accent: "#8a5212",
      beige: "#efe3cd",
      muted: "#74645a",
    },
  },
  {
    id: "lavender-amethyst",
    name: "Lavender Amethyst",
    mood: "Soft purple, bridal-shower chic.",
    tokens: {
      primary: "#1d1922",
      secondary: "#f8f5fb",
      accent: "#5b3a7a",
      beige: "#e8e0f0",
      muted: "#686273",
    },
  },
  {
    id: "coral-blush",
    name: "Coral Blush",
    mood: "Warm coral pink, summer-bridal bright.",
    tokens: {
      primary: "#231614",
      secondary: "#fdf4f1",
      accent: "#a14a3a",
      beige: "#f3ddd7",
      muted: "#726460",
    },
  },
  {
    id: "midnight-navy-gold",
    name: "Midnight Navy & Gold",
    mood: "Deep navy, formal evening-wear.",
    tokens: {
      primary: "#11151f",
      secondary: "#f5f6f9",
      accent: "#1c2f52",
      beige: "#dfe3ec",
      muted: "#5c6270",
    },
  },
  {
    id: "forest-jade",
    name: "Forest Jade",
    mood: "Deep jade green, nature-inspired luxury.",
    tokens: {
      primary: "#121d16",
      secondary: "#f4f8f5",
      accent: "#255c3a",
      beige: "#dde9df",
      muted: "#5c6b60",
    },
  },
  {
    id: "burgundy-wine",
    name: "Burgundy Wine",
    mood: "Rich wine red, formal and dramatic.",
    tokens: {
      primary: "#1d1213",
      secondary: "#faf2f1",
      accent: "#6e1f28",
      beige: "#efd9da",
      muted: "#6c5c5c",
    },
  },
  {
    id: "turquoise-silver",
    name: "Turquoise & Silver",
    mood: "Bright turquoise with cool silver.",
    tokens: {
      primary: "#0f1c1d",
      secondary: "#f2f9fa",
      accent: "#136b73",
      beige: "#d8ebec",
      muted: "#566970",
    },
  },
  {
    id: "blush-pink-rose",
    name: "Blush Pink & Rose",
    mood: "Soft blush pink, light and romantic.",
    tokens: {
      primary: "#241a1d",
      secondary: "#fdf1f2",
      accent: "#a35468",
      beige: "#f3dde1",
      muted: "#766164",
    },
  },
  {
    id: "charcoal-platinum",
    name: "Charcoal & Platinum",
    mood: "Cool monochrome, modern and minimal.",
    tokens: {
      primary: "#17181a",
      secondary: "#f6f6f7",
      accent: "#4a4d52",
      beige: "#e4e4e6",
      muted: "#5f6266",
    },
  },
  {
    id: "mint-pistachio",
    name: "Mint Pistachio",
    mood: "Fresh light green, youthful and crisp.",
    tokens: {
      primary: "#141d16",
      secondary: "#f5f9f4",
      accent: "#3c6b3f",
      beige: "#dfe9dd",
      muted: "#5e6a5d",
    },
  },
  {
    id: "terracotta-clay",
    name: "Terracotta Clay",
    mood: "Earthy orange-brown, artisanal warmth.",
    tokens: {
      primary: "#201510",
      secondary: "#faf4ee",
      accent: "#a0502c",
      beige: "#efdfcf",
      muted: "#71625a",
    },
  },
  {
    id: "deep-teal-copper",
    name: "Deep Teal & Copper",
    mood: "Teal paired with a warm copper accent.",
    tokens: {
      primary: "#0e1c1c",
      secondary: "#f3f8f8",
      accent: "#0f5f5c",
      beige: "#dbe9e8",
      muted: "#596866",
    },
  },
  {
    id: "lilac-orchid",
    name: "Lilac Orchid",
    mood: "Playful purple-pink, modern boho.",
    tokens: {
      primary: "#1f1620",
      secondary: "#faf4fa",
      accent: "#74387a",
      beige: "#ecdfec",
      muted: "#6a606a",
    },
  },
  {
    id: "chocolate-mocha",
    name: "Chocolate Mocha",
    mood: "Warm brown, cozy and grounded luxury.",
    tokens: {
      primary: "#1d1512",
      secondary: "#f8f3ee",
      accent: "#5a3a24",
      beige: "#ebdccb",
      muted: "#6c5f55",
    },
  },
  {
    id: "ocean-blue-pearl",
    name: "Ocean Blue & Pearl",
    mood: "Cool ocean blue, clean and fresh.",
    tokens: {
      primary: "#101820",
      secondary: "#f3f7fa",
      accent: "#1c5a82",
      beige: "#dde7ee",
      muted: "#58636e",
    },
  },
  {
    id: "garnet-gold",
    name: "Garnet & Gold",
    mood: "Deep garnet red with gold, festive.",
    tokens: {
      primary: "#1c1012",
      secondary: "#faf2ef",
      accent: "#7a1f1f",
      beige: "#efdbd6",
      muted: "#6c5c5a",
    },
  },
  // Two-tone palettes: `primary` is a deep jewel colour rather than the
  // near-black used above, so dark sections (bridal banner, promo strip,
  // photo overlays) take on the theme's own colour too.
  {
    id: "maharani-magenta",
    name: "Maharani Magenta & Gold",
    mood: "Deep royal magenta with antique gold buttons, full shaadi glamour.",
    tokens: {
      primary: "#3a0d2a",
      secondary: "#fdf5f4",
      accent: "#906619",
      beige: "#f3dfe2",
      muted: "#735d68",
    },
  },
  {
    id: "mughal-emerald",
    name: "Mughal Emerald & Gold",
    mood: "Palace-garden green with gold buttons, grand and traditional.",
    tokens: {
      primary: "#08261e",
      secondary: "#f8f6ec",
      accent: "#8a691b",
      beige: "#e6e6d2",
      muted: "#5a675d",
    },
  },
  {
    id: "royal-velvet",
    name: "Royal Velvet & Gold",
    mood: "Deep purple velvet with warm gold, like an open jewellery box.",
    tokens: {
      primary: "#2a1244",
      secondary: "#faf6fb",
      accent: "#946721",
      beige: "#e9deee",
      muted: "#685d73",
    },
  },
  {
    id: "sindoor-red",
    name: "Sindoor Red & Gold",
    mood: "Rich bridal red with burnished gold, made for baraat season.",
    tokens: {
      primary: "#430b12",
      secondary: "#fef6ee",
      accent: "#a85c1a",
      beige: "#f6e0cf",
      muted: "#735e58",
    },
  },
  {
    id: "midnight-pearl",
    name: "Midnight & Pearl",
    mood: "Night-sky navy on soft pearl, with quiet gold details.",
    tokens: {
      primary: "#14213d",
      secondary: "#faf8f3",
      accent: "#89672a",
      beige: "#e6e3da",
      muted: "#5d6270",
    },
  },
  {
    id: "pashmina-rose",
    name: "Pashmina Rose",
    mood: "Dusky rose and mulberry, soft as a winter shawl.",
    tokens: {
      primary: "#35161f",
      secondary: "#fcf4f1",
      accent: "#ab4f70",
      beige: "#f3dcda",
      muted: "#735e65",
    },
  },
  {
    id: "peacock-royale",
    name: "Peacock Royale",
    mood: "Deep peacock blue-green with bright teal buttons.",
    tokens: {
      primary: "#05242c",
      secondary: "#f2f8f6",
      accent: "#10797a",
      beige: "#d3e8e3",
      muted: "#526869",
    },
  },
  {
    id: "mehndi-olive",
    name: "Mehndi Olive",
    mood: "Henna green and warm ivory, for mehndi and dholki looks.",
    tokens: {
      primary: "#1d260b",
      secondary: "#f9f8ec",
      accent: "#717216",
      beige: "#e8e7cb",
      muted: "#62644b",
    },
  },
  {
    id: "haldi-marigold",
    name: "Haldi Marigold",
    mood: "Sunny marigold and spice brown, bright and festive.",
    tokens: {
      primary: "#371e07",
      secondary: "#fffaeb",
      accent: "#a85d0b",
      beige: "#fae7bd",
      muted: "#725f47",
    },
  },
  {
    id: "gulabi-pink",
    name: "Gulabi Pink",
    mood: "Vivid festive pink on blush, playful and eye-catching.",
    tokens: {
      primary: "#3b0c25",
      secondary: "#fff3f7",
      accent: "#c62b6d",
      beige: "#fbd9e5",
      muted: "#785b67",
    },
  },
  {
    id: "sapphire-rose",
    name: "Sapphire & Rose Gold",
    mood: "Deep sapphire with rose gold buttons, modern and elegant.",
    tokens: {
      primary: "#101f42",
      secondary: "#fbf5f3",
      accent: "#a55b50",
      beige: "#f0dfda",
      muted: "#636373",
    },
  },
  {
    id: "black-cherry",
    name: "Black Cherry",
    mood: "Dark cherry with crimson buttons, dramatic evening glamour.",
    tokens: {
      primary: "#27050f",
      secondary: "#fbf3f3",
      accent: "#bd2a56",
      beige: "#f0d7dc",
      muted: "#70595f",
    },
  },
  {
    id: "ocean-coral",
    name: "Ocean & Coral",
    mood: "Deep sea blue with lively coral buttons, fresh for summer.",
    tokens: {
      primary: "#092838",
      secondary: "#fdf6f2",
      accent: "#bf4a36",
      beige: "#f6ddd3",
      muted: "#59646a",
    },
  },
  {
    id: "moonstone-blue",
    name: "Moonstone Blue",
    mood: "Icy blue and silver, a cool match for zircon and silver sets.",
    tokens: {
      primary: "#15233a",
      secondary: "#f4f8fc",
      accent: "#4373a6",
      beige: "#dbe6f1",
      muted: "#596777",
    },
  },
  {
    id: "noor-champagne",
    name: "Noor Champagne",
    mood: "Creamy champagne and soft bronze, understated luxury.",
    tokens: {
      primary: "#2e231c",
      secondary: "#fcf8f1",
      accent: "#8f6845",
      beige: "#efe4d3",
      muted: "#71645a",
    },
  },
  {
    id: "rani-feroza",
    name: "Rani Pink & Feroza",
    mood: "Deep feroza with vivid rani pink buttons, a true mehndi-night mix.",
    tokens: {
      primary: "#052a29",
      secondary: "#fbf6f3",
      accent: "#c5367d",
      beige: "#f2dfe3",
      muted: "#5c6865",
    },
  },
  {
    id: "zafran-plum",
    name: "Zafran & Plum",
    mood: "Saffron orange on ivory with rich plum, warm and celebratory.",
    tokens: {
      primary: "#3a1238",
      secondary: "#fff8ef",
      accent: "#b1530a",
      beige: "#f8e3cb",
      muted: "#71606b",
    },
  },
  {
    id: "anar-pomegranate",
    name: "Anar Pomegranate",
    mood: "Juicy pomegranate red with deep wine, bold bridal colour.",
    tokens: {
      primary: "#4a0a24",
      secondary: "#fdf4f2",
      accent: "#c53f4f",
      beige: "#f5dad8",
      muted: "#745b61",
    },
  },
  {
    id: "jamun-violet",
    name: "Jamun Violet",
    mood: "Bright violet over midnight purple, glamorous and modern.",
    tokens: {
      primary: "#1f1147",
      secondary: "#f8f5fd",
      accent: "#864bbc",
      beige: "#e6dcf4",
      muted: "#635d79",
    },
  },
  {
    id: "gulshan-garden",
    name: "Gulshan Garden",
    mood: "Garden green with rose pink buttons, fresh as a spring nikah.",
    tokens: {
      primary: "#0f2e1f",
      secondary: "#f7f9f2",
      accent: "#b94c73",
      beige: "#e2ebd8",
      muted: "#58685a",
    },
  },
  {
    id: "lapis-gold",
    name: "Lapis & Gold",
    mood: "Brilliant lapis blue with bright gold, like hand-painted tilework.",
    tokens: {
      primary: "#0d1f5c",
      secondary: "#f8f7f3",
      accent: "#8c6b16",
      beige: "#e4e4ee",
      muted: "#5d6277",
    },
  },
  {
    id: "chandni-silver",
    name: "Chandni Silver",
    mood: "Moonlit silver and soft indigo, a calm match for silver jewellery.",
    tokens: {
      primary: "#202434",
      secondary: "#f6f7fb",
      accent: "#656ba0",
      beige: "#e1e4ef",
      muted: "#5d6278",
    },
  },
  {
    id: "kashmiri-walnut",
    name: "Kashmiri Walnut",
    mood: "Carved-walnut brown with warm russet, rich and homely.",
    tokens: {
      primary: "#342011",
      secondary: "#fbf6ee",
      accent: "#af5432",
      beige: "#eedfcb",
      muted: "#6b5b4e",
    },
  },
  {
    id: "lala-tulip",
    name: "Lala Tulip",
    mood: "Bright tulip red on soft cream, confident and eye-catching.",
    tokens: {
      primary: "#2e0a0c",
      secondary: "#fff6f3",
      accent: "#c42a20",
      beige: "#f9dcd5",
      muted: "#745955",
    },
  },
  {
    id: "sheesh-mahal",
    name: "Sheesh Mahal",
    mood: "Mirror-work teal and pale silver with amber gold lights.",
    tokens: {
      primary: "#11282d",
      secondary: "#f7f8f6",
      accent: "#9a6322",
      beige: "#dfe8e6",
      muted: "#566769",
    },
  },
  {
    id: "motia-jasmine",
    name: "Motia Jasmine",
    mood: "Jasmine white with leaf green, light, clean and natural.",
    tokens: {
      primary: "#1e2b19",
      secondary: "#fdfcf5",
      accent: "#65792c",
      beige: "#eeeeda",
      muted: "#646854",
    },
  },
  {
    id: "falsa-berry",
    name: "Falsa Berry",
    mood: "Berry magenta with deep aubergine, sweet and striking.",
    tokens: {
      primary: "#3d1439",
      secondary: "#fcf4f9",
      accent: "#b5419b",
      beige: "#f1d9ea",
      muted: "#705b6e",
    },
  },
  {
    id: "lagoon-aqua",
    name: "Lagoon Aqua",
    mood: "Clear aqua and deep sea teal, breezy for summer collections.",
    tokens: {
      primary: "#042c35",
      secondary: "#f1fafb",
      accent: "#167c94",
      beige: "#cfe8ee",
      muted: "#4c656d",
    },
  },
  {
    id: "cholistan-sand",
    name: "Cholistan Sand",
    mood: "Desert sand with baked clay, earthy and elegant.",
    tokens: {
      primary: "#371f1b",
      secondary: "#fbf5ef",
      accent: "#ac573e",
      beige: "#f0ddd0",
      muted: "#725d57",
    },
  },
  {
    id: "shahi-black-gold",
    name: "Shahi Black & Gold",
    mood: "Jet black with bright gold on warm ivory, pure luxury.",
    tokens: {
      primary: "#12100c",
      secondary: "#fbf8ee",
      accent: "#876407",
      beige: "#eee3c2",
      muted: "#676049",
    },
  },
];

export const DEFAULT_COLOR_THEME_ID = "default";

export function getColorThemeById(id: string): ColorTheme {
  return COLOR_THEMES.find((theme) => theme.id === id) ?? COLOR_THEMES[0];
}

export const DAYS_OF_WEEK = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
] as const;

export type DayOfWeek = (typeof DAYS_OF_WEEK)[number];

/**
 * Optional day-of-week rotation layered on top of the single `color_theme`
 * setting. When disabled (or a given day has no theme assigned), that day
 * just uses `color_theme` -- the base setting is never a dead option, it's
 * the schedule's own fallback. `null` means "no override for this day",
 * distinct from a theme id, so a day can be deliberately left on the
 * fallback without the admin having to pick "Default" explicitly.
 */
export interface ColorThemeSchedule {
  enabled: boolean;
  days: Record<DayOfWeek, string | null>;
}

export const DEFAULT_COLOR_THEME_SCHEDULE: ColorThemeSchedule = {
  enabled: false,
  days: {
    sunday: null,
    monday: null,
    tuesday: null,
    wednesday: null,
    thursday: null,
    friday: null,
    saturday: null,
  },
};

// Pakistan Standard Time -- the storefront's own locale (siteConfig.country
// is "Pakistan"), not the server's timezone, which on Vercel is UTC and
// would otherwise flip "today" at the wrong hour for every visitor.
const SITE_TIME_ZONE = "Asia/Karachi";

export function getCurrentDayOfWeek(now: Date = new Date()): DayOfWeek {
  const weekday = new Intl.DateTimeFormat("en-US", {
    timeZone: SITE_TIME_ZONE,
    weekday: "long",
  }).format(now);
  return weekday.toLowerCase() as DayOfWeek;
}

/**
 * Resolves the schedule + base theme id down to the one theme id that
 * should actually be live right now. The only place this logic lives --
 * both the public storefront read and the admin "active today" preview
 * call this, so they can never disagree.
 */
export function resolveScheduledThemeId(
  baseThemeId: string,
  schedule: ColorThemeSchedule,
  now: Date = new Date(),
): string {
  if (!schedule.enabled) return baseThemeId;
  const today = getCurrentDayOfWeek(now);
  return schedule.days[today] ?? baseThemeId;
}
