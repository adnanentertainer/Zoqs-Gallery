export type HeroLayoutId =
  | "classic"
  | "centered"
  | "editorial"
  | "minimal"
  | "panel"
  | "badge"
  | "stacked"
  | "frame"
  | "diagonal"
  | "duo"
  | "overlay"
  | "arch"
  | "triptych"
  | "cameo"
  | "collage";
export type PromoBannerLayoutId =
  | "classic"
  | "splitReverse"
  | "fullBleed"
  | "panel"
  | "badge"
  | "centered"
  | "ticker"
  | "stacked"
  | "diagonal"
  | "marquee"
  | "frame"
  | "layered"
  | "minimalText"
  | "arch"
  | "voucher"
  | "cameo"
  | "glass";
export type CategoryLayoutId =
  | "grid"
  | "row"
  | "spotlight"
  | "circles"
  | "list"
  | "tiles"
  | "masonry"
  | "carousel"
  | "banner"
  | "numbered"
  | "quad"
  | "arches"
  | "bento"
  | "panels"
  | "plaques";
export type ProductLayoutId =
  | "grid"
  | "carousel"
  | "featured"
  | "compact"
  | "duo"
  | "masonry"
  | "list"
  | "spotlight"
  | "banner"
  | "wide"
  | "lookbook"
  | "jewelBox"
  | "velvet"
  | "centrepiece";
export type BridalLayoutId =
  | "classic"
  | "editorial"
  | "quote"
  | "side"
  | "banner"
  | "overlay"
  | "frame"
  | "diagonal"
  | "ribbon"
  | "minimalCta"
  | "arch"
  | "invitation"
  | "medallion"
  | "cinema";
export type BenefitsLayoutId =
  | "inline"
  | "cards"
  | "steps"
  | "ticker"
  | "banner"
  | "circles"
  | "minimalDivider"
  | "iconGrid"
  | "marquee"
  | "stackedList"
  | "medallions"
  | "framed"
  | "velvet"
  | "tags";
export type ReviewsLayoutId =
  | "grid"
  | "carousel"
  | "spotlight"
  | "masonry"
  | "list"
  | "compact"
  | "quote"
  | "marquee"
  | "avatar"
  | "highlight"
  | "velvet"
  | "bubbles"
  | "notes"
  | "summary";
export type SocialGalleryLayoutId =
  | "grid"
  | "carousel"
  | "mosaic"
  | "banner"
  | "circles"
  | "masonry"
  | "storiesBar"
  | "quad"
  | "filmstrip"
  | "pinned"
  | "polaroid"
  | "arches"
  | "petals"
  | "goldFrames";

export interface LayoutTemplate {
  hero: HeroLayoutId;
  /** Classic Split hides its photo below the `lg` breakpoint by default (to
   * save mobile scroll height) -- set this to show it there too, as a
   * short, uncropped strip beneath the heading/CTAs instead. Layouts that
   * already show their photo on mobile regardless (Centered Spotlight,
   * Editorial Full-Bleed, Side Panel, Floating Badge) ignore this flag. */
  heroShowImageOnMobile: boolean;
  promoBanner: PromoBannerLayoutId;
  categories: CategoryLayoutId;
  products: ProductLayoutId;
  bridal: BridalLayoutId;
  benefits: BenefitsLayoutId;
  reviews: ReviewsLayoutId;
  socialGallery: SocialGalleryLayoutId;
}

export const DEFAULT_LAYOUT_TEMPLATE: LayoutTemplate = {
  hero: "classic",
  heroShowImageOnMobile: false,
  promoBanner: "classic",
  categories: "grid",
  products: "grid",
  bridal: "classic",
  benefits: "inline",
  reviews: "grid",
  socialGallery: "grid",
};

export interface LayoutVariantOption<Id extends string> {
  id: Id;
  name: string;
  description: string;
  /** Image/content requirements for this specific variant -- recommended
   * pixel dimensions and aspect ratio where a photo is used, which admin
   * page edits that photo, or a note when the variant uses no photo at
   * all. Shown on the variant's card in /admin/layout-template so the
   * admin knows what to prepare before switching to it. */
  spec: string;
}

export const HERO_LAYOUTS: LayoutVariantOption<HeroLayoutId>[] = [
  {
    id: "classic",
    name: "Classic Split",
    description: "Boxed photo beside the headline -- the current look.",
    spec: "Photo: 900×1125px (4:5 portrait) or larger. Set in Admin → Settings → Homepage Hero Image, or add 2+ in Admin → Hero Carousel to auto-scroll between them. Optional mobile crop: 1200×675px (16:9) -- see \"Show hero photo on mobile\" below.",
  },
  {
    id: "centered",
    name: "Centered Spotlight",
    description: "Centered headline with a wide photo band beneath it.",
    spec: "Photo: 2400×1050px (21:9 landscape) or larger. Set in Admin → Settings → Homepage Hero Image, or add 2+ in Admin → Hero Carousel to auto-scroll between them.",
  },
  {
    id: "editorial",
    name: "Editorial Full-Bleed",
    description:
      "Full-bleed cinematic photo with the headline overlaid on top, magazine-style.",
    spec: "Photo: 1920×1200px (landscape) or larger -- fills the full screen. Set in Admin → Settings → Homepage Hero Image, or add 2+ in Admin → Hero Carousel to auto-scroll between them.",
  },
  {
    id: "minimal",
    name: "Minimal Typographic",
    description:
      "No photo -- just a large centered headline on a soft tinted background.",
    spec: "No photo needed -- headline-only layout.",
  },
  {
    id: "panel",
    name: "Side Panel",
    description:
      "Photo bleeds edge-to-edge in a tall side panel, no frame or padding.",
    spec: "Photo: 1600×1200px or larger, portrait or landscape both work -- bleeds to the edge. Set in Admin → Settings → Homepage Hero Image, or add 2+ in Admin → Hero Carousel to auto-scroll between them.",
  },
  {
    id: "badge",
    name: "Floating Badge",
    description:
      "Full-bleed photo with the headline in a floating card over the corner.",
    spec: "Photo: 1920×1200px (landscape) or larger -- fills the full screen. Set in Admin → Settings → Homepage Hero Image, or add 2+ in Admin → Hero Carousel to auto-scroll between them.",
  },
  {
    id: "stacked",
    name: "Stacked Photo Top",
    description:
      "A full-width photo banner on top, headline and CTAs centered beneath it.",
    spec: "Photo: 1600×900px (16:9 landscape) or larger. Set in Admin → Settings → Homepage Hero Image, or add 2+ in Admin → Hero Carousel to auto-scroll between them.",
  },
  {
    id: "frame",
    name: "Gallery Frame",
    description:
      "A single centered portrait photo in an elegant thin gold frame, poster-style.",
    spec: "Photo: 900×1125px (4:5 portrait) or larger. Set in Admin → Settings → Homepage Hero Image, or add 2+ in Admin → Hero Carousel to auto-scroll between them.",
  },
  {
    id: "diagonal",
    name: "Diagonal Split",
    description:
      "Text panel and photo divided by a bold diagonal edge instead of a straight line.",
    spec: "Photo: 1200×1200px (square) or larger. Set in Admin → Settings → Homepage Hero Image, or add 2+ in Admin → Hero Carousel to auto-scroll between them.",
  },
  {
    id: "duo",
    name: "Duo Photo Spotlight",
    description:
      "Two offset, overlapping photo cards beside the text, a mood-board feel.",
    spec: "Add 2+ photos in Admin → Hero Carousel to fill both cards -- with only one photo, it's shown in both. Photo: 900×1125px (4:5 portrait) or larger.",
  },
  {
    id: "overlay",
    name: "Center Overlay Card",
    description:
      "Full-bleed photo with a translucent glass card centered over it.",
    spec: "Photo: 1920×1200px (landscape) or larger -- fills the full screen. Set in Admin → Settings → Homepage Hero Image, or add 2+ in Admin → Hero Carousel to auto-scroll between them.",
  },
  {
    id: "arch",
    name: "Royal Arch",
    description:
      "Photo inside a tall palace arch with a fine gold outline, beside the headline.",
    spec: "Photo: 900×1200px (3:4 portrait) or larger, with the face or jewellery near the centre. Set in Admin → Settings → Homepage Hero Image, or add 2+ in Admin → Hero Carousel to auto-scroll between them.",
  },
  {
    id: "triptych",
    name: "Arch Trio",
    description:
      "Centered headline above three arched photos, the middle one raised -- a boutique window display.",
    spec: "Add 3+ photos in Admin → Hero Carousel to fill all three arches -- with fewer, photos repeat. Photo: 900×1200px (3:4 portrait) or larger.",
  },
  {
    id: "cameo",
    name: "Midnight Cameo",
    description:
      "Dark, dramatic hero with the photo in a glowing gold-ringed oval, like a cameo pendant.",
    spec: "Photo: 1000×1250px (4:5 portrait) or larger, with the face or jewellery near the centre. Set in Admin → Settings → Homepage Hero Image, or add 2+ in Admin → Hero Carousel to auto-scroll between them.",
  },
  {
    id: "collage",
    name: "Photo Collage",
    description:
      "One tall photo and two smaller ones arranged beside the headline.",
    spec: "Add 3+ photos in Admin → Hero Carousel to fill the collage -- with fewer, photos repeat. Photo: 1000×1250px (4:5 portrait) or larger.",
  },
];

export const PROMO_BANNER_LAYOUTS: LayoutVariantOption<PromoBannerLayoutId>[] =
  [
    {
      id: "classic",
      name: "Classic Split",
      description:
        "Text on the left, a circular photo badge on the right -- the current look.",
      spec: "Banner Image: 400×400px (square) or larger, shown as a circle. Edit each banner in Admin → Promo Banners.",
    },
    {
      id: "splitReverse",
      name: "Split Reverse",
      description: "Same as Classic Split, mirrored -- photo badge on the left.",
      spec: "Banner Image: 400×400px (square) or larger, shown as a circle. Edit each banner in Admin → Promo Banners.",
    },
    {
      id: "fullBleed",
      name: "Full-Bleed Photo",
      description:
        "The photo fills the entire banner edge-to-edge, text overlaid on top.",
      spec: "Background Image: 1920×600px (wide landscape) or larger -- fills the full banner. Edit each banner in Admin → Promo Banners.",
    },
    {
      id: "panel",
      name: "Side Panel",
      description:
        "Photo bleeds edge-to-edge in a rectangular side panel, no frame or circle crop.",
      spec: "Banner Image: 800×600px or larger, portrait or landscape both work. Edit each banner in Admin → Promo Banners.",
    },
    {
      id: "badge",
      name: "Floating Badge",
      description:
        "Full-bleed photo with the text in a floating card over the corner.",
      spec: "Background Image: 1920×600px (wide landscape) or larger. Edit each banner in Admin → Promo Banners.",
    },
    {
      id: "centered",
      name: "Centered Minimal",
      description:
        "No photo -- centered text and button on a solid color band.",
      spec: "No photo needed -- text-only layout.",
    },
    {
      id: "ticker",
      name: "Compact Ticker",
      description:
        "A short single-row announcement strip -- text and button inline, no subtitle.",
      spec: "No photo needed -- text-only, compact layout.",
    },
    {
      id: "stacked",
      name: "Stacked Poster",
      description: "A wide photo on top, text and button centered beneath it.",
      spec: "Banner Image: 1200×675px (16:9 landscape) or larger. Edit each banner in Admin → Promo Banners.",
    },
    {
      id: "diagonal",
      name: "Diagonal Split",
      description:
        "Text panel and photo divided by a bold diagonal edge instead of a straight line.",
      spec: "Banner Image: 600×600px (square) or larger. Edit each banner in Admin → Promo Banners.",
    },
    {
      id: "marquee",
      name: "Scrolling Marquee",
      description:
        "A continuously auto-scrolling single-line announcement strip.",
      spec: "No photo needed -- text-only, auto-scrolling layout.",
    },
    {
      id: "frame",
      name: "Framed Square",
      description:
        "Same idea as Classic Split, but the photo is a square in a thick gold frame instead of a circle.",
      spec: "Banner Image: 500×500px (square) or larger. Edit each banner in Admin → Promo Banners.",
    },
    {
      id: "layered",
      name: "Layered Depth",
      description:
        "A dimmed full-bleed background photo behind a circular badge photo and text, for extra depth.",
      spec: "Uses both images -- Background Image: 1920×600px (wide landscape); Banner Image: 400×400px (square), shown as a circle on top. Edit each banner in Admin → Promo Banners.",
    },
    {
      id: "minimalText",
      name: "Minimal Text Only",
      description:
        "The smallest footprint variant -- just a headline and a text link, no button or photo.",
      spec: "No photo needed -- text-only, ultra-compact layout.",
    },
      {
      id: "arch",
      name: "Royal Arch",
      description:
        "Text on the left, the photo rising from the bottom edge inside a gold-outlined arch.",
      spec: "Banner Image: 600×800px (3:4 portrait) or larger. Edit each banner in Admin → Promo Banners.",
    },
    {
      id: "voucher",
      name: "Gift Voucher",
      description:
        "A light gift-voucher card with a tear-off edge -- makes a promo code stand out.",
      spec: "Banner Image: 800×600px or larger, optional. Edit each banner in Admin → Promo Banners.",
    },
    {
      id: "cameo",
      name: "Cameo Oval",
      description:
        "A light banner with the photo in a gold-ringed oval beside the offer.",
      spec: "Banner Image: 800×1000px (4:5 portrait) or larger. Edit each banner in Admin → Promo Banners.",
    },
    {
      id: "glass",
      name: "Frosted Glass",
      description:
        "Your photo across the whole banner with the offer on a frosted glass card.",
      spec: "Banner Image or Background Image: 1920×800px (landscape) or larger. Edit each banner in Admin → Promo Banners.",
    },
];

export const CATEGORY_LAYOUTS: LayoutVariantOption<CategoryLayoutId>[] = [
  {
    id: "grid",
    name: "Rounded Grid",
    description: "Rounded square cards in an even grid -- the current look.",
    spec: "Photos: 600×600px (square) or larger. Edit each category's photo in Admin → Categories.",
  },
  {
    id: "row",
    name: "Minimal Row",
    description: "Flush square photos in a clean horizontal row.",
    spec: "Photos: 600×600px (square) or larger. Edit each category's photo in Admin → Categories.",
  },
  {
    id: "spotlight",
    name: "Featured Spotlight",
    description: "One large featured category beside the smaller ones.",
    spec: "The first category's photo looks best at 1200×900px (4:3) or larger; the rest at 600×600px squares. Edit in Admin → Categories.",
  },
  {
    id: "circles",
    name: "Circle Avatars",
    description: "Round category photos in a row, app-style.",
    spec: "Photos: 400×400px (square) or larger. Edit each category's photo in Admin → Categories.",
  },
  {
    id: "list",
    name: "Compact List",
    description: "A vertical list of rows -- thumbnail, name and count.",
    spec: "Photos: any size works (square crop recommended). Edit each category's photo in Admin → Categories.",
  },
  {
    id: "tiles",
    name: "Banner Tiles",
    description: "Wide rectangular tiles with the name overlaid on each photo.",
    spec: "Photos: 900×560px (16:10 landscape) or larger. Edit each category's photo in Admin → Categories.",
  },
  {
    id: "masonry",
    name: "Masonry",
    description: "Staggered columns of varying height, Pinterest-style.",
    spec: "Photos: 600×600px (square) or larger. Edit each category's photo in Admin → Categories.",
  },
  {
    id: "carousel",
    name: "Scrolling Carousel",
    description: "A horizontally scrollable row of rounded category cards.",
    spec: "Photos: 600×600px (square) or larger. Edit each category's photo in Admin → Categories.",
  },
  {
    id: "banner",
    name: "Full Banners",
    description:
      "One large full-width banner per category, stacked -- a bolder, slower-scrolling showcase.",
    spec: "Photos: 1600×700px (wide landscape) or larger. Edit each category's photo in Admin → Categories.",
  },
  {
    id: "numbered",
    name: "Numbered List",
    description:
      "Like Compact List, with a large number badge beside each row.",
    spec: "Photos: any size works (square crop recommended). Edit each category's photo in Admin → Categories.",
  },
  {
    id: "quad",
    name: "Quad Feature",
    description:
      "Exactly four large equal-size square tiles, a bigger showcase feel.",
    spec: "Photos: 800×800px (square) or larger -- only the first four categories are shown. Edit each category's photo in Admin → Categories.",
  },
  {
    id: "arches",
    name: "Royal Arches",
    description:
      "Each category in a tall palace arch with a gold outline.",
    spec: "Photos: 600×800px (3:4 portrait) or larger; squares are cropped at the sides. Edit each category's photo in Admin → Categories.",
  },
  {
    id: "bento",
    name: "Bento Mosaic",
    description:
      "Large, wide and small photo tiles fitted together with no gaps, names overlaid.",
    spec: "Photos: 900×900px (square) or larger. Edit each category's photo in Admin → Categories.",
  },
  {
    id: "panels",
    name: "Sliding Panels",
    description:
      "Tall side-by-side panels that widen as you hover. On phones they swipe sideways.",
    spec: "Photos: 900×1200px (3:4 portrait) or larger, with the piece near the centre. Edit each category's photo in Admin → Categories.",
  },
  {
    id: "plaques",
    name: "Gold Plaques",
    description:
      "Each photo with a small gold-edged name plate overlapping its lower edge.",
    spec: "Photos: 800×1000px (4:5 portrait) or larger. Edit each category's photo in Admin → Categories.",
  },
];

export const PRODUCT_LAYOUTS: LayoutVariantOption<ProductLayoutId>[] = [
  {
    id: "grid",
    name: "Grid",
    description: "An even product grid -- the current look.",
    spec: "Uses your product photos as-is (3:4 portrait, already set per product). No extra setup for this layout.",
  },
  {
    id: "carousel",
    name: "Scrolling Carousel",
    description: "A horizontally scrollable row of product cards.",
    spec: "Uses your product photos as-is (3:4 portrait, already set per product). No extra setup for this layout.",
  },
  {
    id: "featured",
    name: "Featured Grid",
    description: "The first product shown large beside a smaller grid.",
    spec: "Uses your product photos as-is (3:4 portrait, already set per product). No extra setup for this layout.",
  },
  {
    id: "compact",
    name: "Compact Grid",
    description: "More columns, tighter spacing -- a denser catalog feel.",
    spec: "Uses your product photos as-is (3:4 portrait, already set per product). No extra setup for this layout.",
  },
  {
    id: "duo",
    name: "Duo Feature",
    description: "The first two products shown large beside a smaller grid.",
    spec: "Uses your product photos as-is (3:4 portrait, already set per product). No extra setup for this layout.",
  },
  {
    id: "masonry",
    name: "Masonry",
    description: "Staggered columns of varying height, Pinterest-style.",
    spec: "Uses your product photos as-is (3:4 portrait, already set per product). No extra setup for this layout.",
  },
  {
    id: "list",
    name: "Compact List",
    description:
      "Horizontal rows -- thumbnail on the left, name and price on the right.",
    spec: "Uses your product photos as-is (3:4 portrait, already set per product). No extra setup for this layout.",
  },
  {
    id: "spotlight",
    name: "Featured Spotlight",
    description:
      "One large featured product spanning the full height beside a smaller grid of the rest.",
    spec: "Uses your product photos as-is (3:4 portrait, already set per product). No extra setup for this layout.",
  },
  {
    id: "banner",
    name: "Banner Strip",
    description:
      "One wide featured product banner on top, the rest in a grid beneath it.",
    spec: "Uses your product photos as-is (3:4 portrait, already set per product). No extra setup for this layout.",
  },
  {
    id: "wide",
    name: "Wide Cards",
    description:
      "Two columns of wide, landscape-oriented cards instead of the usual portrait grid.",
    spec: "Uses your product photos as-is (3:4 portrait, cropped wider). No extra setup for this layout.",
  },
  {
    id: "lookbook",
    name: "Lookbook",
    description:
      "Tall magazine-style photos with the name and price overlaid. No quick-add buttons -- shoppers open the product.",
    spec: "Uses your product photos as-is (3:4 portrait, already set per product). No extra setup for this layout.",
  },
  {
    id: "jewelBox",
    name: "Jewel Box",
    description:
      "A gold-bordered display case: one large hero piece beside a sliding row of the rest.",
    spec: "Uses your product photos as-is (3:4 portrait, already set per product). No extra setup for this layout.",
  },
  {
    id: "velvet",
    name: "Velvet Case",
    description:
      "A sliding row of products on a rich dark panel in the theme's deep colour. Keeps the quick add-to-cart buttons.",
    spec: "Uses your product photos as-is (3:4 portrait, already set per product). No extra setup for this layout.",
  },
  {
    id: "centrepiece",
    name: "Centrepiece",
    description:
      "One large piece in the middle with smaller products on both sides. Smaller products keep quick add-to-cart.",
    spec: "Uses your product photos as-is (3:4 portrait, already set per product). No extra setup for this layout.",
  },
];

export const BRIDAL_LAYOUTS: LayoutVariantOption<BridalLayoutId>[] = [
  {
    id: "classic",
    name: "Classic Split",
    description: "Boxed photo beside the text -- the current look.",
    spec: "Photo: 1200×1500px (4:5 portrait) or larger. Edit in Admin → Settings → Bridal Collection Banner Image.",
  },
  {
    id: "editorial",
    name: "Editorial Full-Bleed",
    description: "Full-bleed cinematic photo with the text overlaid on top.",
    spec: "Photo: 1920×1200px (landscape) or larger -- fills the full screen. Edit in Admin → Settings → Bridal Collection Banner Image.",
  },
  {
    id: "quote",
    name: "Minimal Quote",
    description: "No photo -- an elegant centered quote on a rich color field.",
    spec: "No photo -- quote-only layout.",
  },
  {
    id: "side",
    name: "Side Accent",
    description: "Photo bleeds edge-to-edge beside a solid-color text panel.",
    spec: "Photo: 1600×1200px or larger, portrait or landscape both work. Edit in Admin → Settings → Bridal Collection Banner Image.",
  },
  {
    id: "banner",
    name: "Compact Banner",
    description: "A shorter single-row banner -- photo, text and CTA inline.",
    spec: "No photo -- compact text-only banner.",
  },
  {
    id: "overlay",
    name: "Center Overlay Card",
    description:
      "Full-bleed photo with a translucent glass card centered over it.",
    spec: "Photo: 1920×1200px (landscape) or larger -- fills the full screen. Edit in Admin → Settings → Bridal Collection Banner Image.",
  },
  {
    id: "frame",
    name: "Gallery Frame",
    description:
      "A single centered portrait photo in an elegant thin gold frame, poster-style.",
    spec: "Photo: 1200×1500px (4:5 portrait) or larger. Edit in Admin → Settings → Bridal Collection Banner Image.",
  },
  {
    id: "diagonal",
    name: "Diagonal Split",
    description:
      "Text panel and photo divided by a bold diagonal edge instead of a straight line.",
    spec: "Photo: 1200×1200px (square) or larger. Edit in Admin → Settings → Bridal Collection Banner Image.",
  },
  {
    id: "ribbon",
    name: "Ribbon Banner",
    description:
      "An edge-to-edge two-tone split -- a solid color text panel beside the photo, no padding gaps.",
    spec: "Photo: 1200×1200px (square) or larger. Edit in Admin → Settings → Bridal Collection Banner Image.",
  },
  {
    id: "minimalCta",
    name: "Minimal CTA Line",
    description:
      "An even shorter single line -- headline and link inline, no button.",
    spec: "No photo -- ultra-compact text-only line.",
  },
  {
    id: "arch",
    name: "Royal Arch",
    description:
      "Bridal photo inside a tall palace arch with a double gold outline, beside the text.",
    spec: "Photo: 900×1200px (3:4 portrait) or larger. Edit in Admin → Settings → Bridal Collection Banner Image.",
  },
  {
    id: "invitation",
    name: "Wedding Invitation",
    description:
      "A light shaadi-card with a double gold border, laid over your bridal photo.",
    spec: "Photo: 1920×1200px (landscape) or larger -- shown softly behind the card. Edit in Admin → Settings → Bridal Collection Banner Image.",
  },
  {
    id: "medallion",
    name: "Royal Medallion",
    description:
      "Centered bridal text beneath a large round photo with triple gold rings.",
    spec: "Photo: 1000×1000px (square) or larger, with the face near the centre. Edit in Admin → Settings → Bridal Collection Banner Image.",
  },
  {
    id: "cinema",
    name: "Cinema Wide",
    description:
      "A wide film-style photo with a gold-edged text card overlapping its lower edge.",
    spec: "Photo: 1920×1000px (landscape) or larger. Edit in Admin → Settings → Bridal Collection Banner Image.",
  },
];

export const BENEFITS_LAYOUTS: LayoutVariantOption<BenefitsLayoutId>[] = [
  {
    id: "inline",
    name: "Inline Row",
    description: "A divided row of icon + text -- the current look.",
    spec: "No photos used -- icon + text only.",
  },
  {
    id: "cards",
    name: "Bordered Cards",
    description: "Each benefit in its own bordered card.",
    spec: "No photos used -- icon + text only.",
  },
  {
    id: "steps",
    name: "Numbered Steps",
    description: "Each benefit shown as a large numbered step.",
    spec: "No photos used -- icon + text only.",
  },
  {
    id: "ticker",
    name: "Compact Ticker",
    description: "A tight single-line row -- icon and label only, no description.",
    spec: "No photos used -- icon + label only.",
  },
  {
    id: "banner",
    name: "Color Banner",
    description: "The whole strip on a bold color band, icons and text in white.",
    spec: "No photos used -- icon + text only.",
  },
  {
    id: "circles",
    name: "Icon Circles",
    description: "Each icon in a larger circular badge, label centered beneath.",
    spec: "No photos used -- icon + text only.",
  },
  {
    id: "minimalDivider",
    name: "Minimal Divider Row",
    description:
      "Text-only -- just the titles in a single row divided by thin lines, no icons.",
    spec: "No photos used -- text only, no icons.",
  },
  {
    id: "iconGrid",
    name: "Icon Grid",
    description:
      "A 2x2 grid of large icons on soft tinted backgrounds, more colorful than Bordered Cards.",
    spec: "No photos used -- icon + text only.",
  },
  {
    id: "marquee",
    name: "Scrolling Marquee",
    description: "The benefits continuously auto-scroll in a single row.",
    spec: "No photos used -- icon + text only, auto-scrolling.",
  },
  {
    id: "stackedList",
    name: "Stacked List",
    description:
      "Full-width rows, icon and text left-aligned, stacked vertically.",
    spec: "No photos used -- icon + text only.",
  },
  {
    id: "medallions",
    name: "Gold Medallions",
    description:
      "Icons in double-ring gold medallions, joined by a fine line.",
    spec: "No photos used -- icon + text only.",
  },
  {
    id: "framed",
    name: "Gold Frame",
    description:
      "All four benefits inside one elegant double gold border.",
    spec: "No photos used -- icon + text only.",
  },
  {
    id: "velvet",
    name: "Velvet Band",
    description:
      "A rich dark panel with the benefits divided by fine gold lines.",
    spec: "No photos used -- icon + text only.",
  },
  {
    id: "tags",
    name: "Jewellery Tags",
    description:
      "Each benefit on a hanging jewellery price tag with a gold eyelet.",
    spec: "No photos used -- icon + text only.",
  },
];

export const REVIEWS_LAYOUTS: LayoutVariantOption<ReviewsLayoutId>[] = [
  {
    id: "grid",
    name: "Grid",
    description: "An even grid of review cards -- the current look.",
    spec: "No photos used -- text only, pulled from your approved reviews.",
  },
  {
    id: "carousel",
    name: "Scrolling Carousel",
    description: "A horizontally scrollable row of review cards.",
    spec: "No photos used -- text only, pulled from your approved reviews.",
  },
  {
    id: "spotlight",
    name: "Featured Spotlight",
    description: "One large featured review beside the smaller ones.",
    spec: "No photos used -- text only, pulled from your approved reviews.",
  },
  {
    id: "masonry",
    name: "Masonry",
    description: "Staggered columns of varying height, Pinterest-style.",
    spec: "No photos used -- text only, pulled from your approved reviews.",
  },
  {
    id: "list",
    name: "Minimal List",
    description: "No cards -- a clean divided list of quotes.",
    spec: "No photos used -- text only, pulled from your approved reviews.",
  },
  {
    id: "compact",
    name: "Compact Cards",
    description: "A denser grid with more, smaller cards per row.",
    spec: "No photos used -- text only, pulled from your approved reviews.",
  },
  {
    id: "quote",
    name: "Single Big Quote",
    description:
      "One large centered featured quote, with the rest in a small grid beneath it.",
    spec: "No photos used -- text only, pulled from your approved reviews.",
  },
  {
    id: "marquee",
    name: "Scrolling Marquee",
    description:
      "Short review snippets continuously auto-scroll in a single row.",
    spec: "No photos used -- text only, pulled from your approved reviews.",
  },
  {
    id: "avatar",
    name: "Avatar Grid",
    description:
      "Each card leads with a large initials avatar and name, quote beneath.",
    spec: "No photos used -- text only, pulled from your approved reviews.",
  },
  {
    id: "highlight",
    name: "Highlighted Banner",
    description:
      "A bold rating-stat banner on top, then the usual grid of reviews beneath it.",
    spec: "No photos used -- text only, pulled from your approved reviews.",
  },
  {
    id: "velvet",
    name: "Velvet Showcase",
    description:
      "Reviews on a rich dark panel in the theme's deep colour, with gold details.",
    spec: "No photos used -- text only, pulled from your approved reviews.",
  },
  {
    id: "bubbles",
    name: "Speech Bubbles",
    description:
      "Each review in a soft speech bubble with the customer's initial beneath.",
    spec: "No photos used -- text only, pulled from your approved reviews.",
  },
  {
    id: "notes",
    name: "Thank-You Notes",
    description:
      "Reviews as gold-edged thank-you cards in elegant italic writing.",
    spec: "No photos used -- text only, pulled from your approved reviews.",
  },
  {
    id: "summary",
    name: "Rating Summary",
    description:
      "Your average rating on a large dark card beside a two-column wall of reviews.",
    spec: "No photos used -- text only, pulled from your approved reviews.",
  },
];

export const SOCIAL_GALLERY_LAYOUTS: LayoutVariantOption<SocialGalleryLayoutId>[] =
  [
    {
      id: "grid",
      name: "Grid",
      description: "An even photo grid -- the current look.",
      spec: "Photos: 450×450px (square) or larger. Edit in Admin → Follow Our Style.",
    },
    {
      id: "carousel",
      name: "Scrolling Carousel",
      description: "A horizontally scrollable row of photos.",
      spec: "Photos: 450×450px (square) or larger. Edit in Admin → Follow Our Style.",
    },
    {
      id: "mosaic",
      name: "Featured Mosaic",
      description: "One large featured photo beside a smaller grid.",
      spec: "The first photo looks best at 900×900px (square) or larger; the rest at 450×450px. Edit in Admin → Follow Our Style.",
    },
    {
      id: "banner",
      name: "Banner Strip",
      description: "One wide featured photo above a row of thumbnails.",
      spec: "The featured photo looks best at 2400×1050px (21:9 landscape); thumbnails at 300×300px squares. Edit in Admin → Follow Our Style.",
    },
    {
      id: "circles",
      name: "Circle Row",
      description: "Round photo avatars in a row, story-style.",
      spec: "Photos: 400×400px (square) or larger. Edit in Admin → Follow Our Style.",
    },
    {
      id: "masonry",
      name: "Masonry",
      description: "Staggered columns of varying height, Pinterest-style.",
      spec: "Photos: 450×450px (square) or larger. Edit in Admin → Follow Our Style.",
    },
    {
      id: "storiesBar",
      name: "Stories Bar",
      description:
        "A tight scrollable row of circle avatars on top, a larger photo grid beneath.",
      spec: "Photos: 450×450px (square) or larger. Edit in Admin → Follow Our Style.",
    },
    {
      id: "quad",
      name: "Quad Feature",
      description:
        "Exactly four large equal-size square photos, a bigger showcase feel.",
      spec: "Photos: 800×800px (square) or larger -- only the first four photos are shown. Edit in Admin → Follow Our Style.",
    },
    {
      id: "filmstrip",
      name: "Filmstrip",
      description:
        "A single continuous edge-to-edge horizontal strip of photos, no gaps.",
      spec: "Photos: 450×450px (square) or larger. Edit in Admin → Follow Our Style.",
    },
    {
      id: "pinned",
      name: "Pinned Feature",
      description:
        "One large pinned photo on the left spanning the full height of a smaller grid on the right.",
      spec: "The first photo looks best at 900×900px (square) or larger; the rest at 450×450px. Edit in Admin → Follow Our Style.",
    },
    {
      id: "polaroid",
      name: "Polaroid Wall",
      description:
        "White-framed prints at playful angles that straighten on hover.",
      spec: "Photos: 450×450px (square) or larger. Edit in Admin → Follow Our Style.",
    },
    {
      id: "arches",
      name: "Arch Gallery",
      description:
        "Photos in tall arches, every second one set lower for a gentle rhythm.",
      spec: "Photos: 450×600px (3:4 portrait) or larger; squares are cropped at the sides. Edit in Admin → Follow Our Style.",
    },
    {
      id: "petals",
      name: "Petal Mosaic",
      description:
        "Photos with soft petal-shaped corners that alternate from tile to tile.",
      spec: "Photos: 450×450px (square) or larger. Edit in Admin → Follow Our Style.",
    },
    {
      id: "goldFrames",
      name: "Gold Picture Frames",
      description:
        "Photos matted in white and hung in fine double gold frames.",
      spec: "Photos: 450×560px (4:5 portrait) or larger; squares are cropped at the sides. Edit in Admin → Follow Our Style.",
    },
  ];

export function isHeroLayoutId(value: string): value is HeroLayoutId {
  return HERO_LAYOUTS.some((layout) => layout.id === value);
}

export function isPromoBannerLayoutId(
  value: string,
): value is PromoBannerLayoutId {
  return PROMO_BANNER_LAYOUTS.some((layout) => layout.id === value);
}

export function isCategoryLayoutId(value: string): value is CategoryLayoutId {
  return CATEGORY_LAYOUTS.some((layout) => layout.id === value);
}

export function isProductLayoutId(value: string): value is ProductLayoutId {
  return PRODUCT_LAYOUTS.some((layout) => layout.id === value);
}

export function isBridalLayoutId(value: string): value is BridalLayoutId {
  return BRIDAL_LAYOUTS.some((layout) => layout.id === value);
}

export function isBenefitsLayoutId(value: string): value is BenefitsLayoutId {
  return BENEFITS_LAYOUTS.some((layout) => layout.id === value);
}

export function isReviewsLayoutId(value: string): value is ReviewsLayoutId {
  return REVIEWS_LAYOUTS.some((layout) => layout.id === value);
}

export function isSocialGalleryLayoutId(
  value: string,
): value is SocialGalleryLayoutId {
  return SOCIAL_GALLERY_LAYOUTS.some((layout) => layout.id === value);
}

/**
 * Resolves a partially-saved/stale LayoutTemplate (e.g. missing a section
 * added after the setting was first saved, or carrying a since-removed
 * variant id) into a fully valid one, falling back section-by-section so a
 * bad id in one section never breaks any other section. Shared by the
 * public and admin services so they can never disagree.
 */
export function resolveLayoutTemplate(
  stored: Partial<LayoutTemplate> | null | undefined,
): LayoutTemplate {
  return {
    hero:
      stored?.hero && isHeroLayoutId(stored.hero)
        ? stored.hero
        : DEFAULT_LAYOUT_TEMPLATE.hero,
    heroShowImageOnMobile:
      typeof stored?.heroShowImageOnMobile === "boolean"
        ? stored.heroShowImageOnMobile
        : DEFAULT_LAYOUT_TEMPLATE.heroShowImageOnMobile,
    promoBanner:
      stored?.promoBanner && isPromoBannerLayoutId(stored.promoBanner)
        ? stored.promoBanner
        : DEFAULT_LAYOUT_TEMPLATE.promoBanner,
    categories:
      stored?.categories && isCategoryLayoutId(stored.categories)
        ? stored.categories
        : DEFAULT_LAYOUT_TEMPLATE.categories,
    products:
      stored?.products && isProductLayoutId(stored.products)
        ? stored.products
        : DEFAULT_LAYOUT_TEMPLATE.products,
    bridal:
      stored?.bridal && isBridalLayoutId(stored.bridal)
        ? stored.bridal
        : DEFAULT_LAYOUT_TEMPLATE.bridal,
    benefits:
      stored?.benefits && isBenefitsLayoutId(stored.benefits)
        ? stored.benefits
        : DEFAULT_LAYOUT_TEMPLATE.benefits,
    reviews:
      stored?.reviews && isReviewsLayoutId(stored.reviews)
        ? stored.reviews
        : DEFAULT_LAYOUT_TEMPLATE.reviews,
    socialGallery:
      stored?.socialGallery && isSocialGalleryLayoutId(stored.socialGallery)
        ? stored.socialGallery
        : DEFAULT_LAYOUT_TEMPLATE.socialGallery,
  };
}
