import Link from "next/link";
import { ArrowRight, Banknote, ShieldCheck, Truck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Heading, Text } from "@/components/ui/Typography";
import { buttonVariants } from "@/components/ui/Button";
import { HeroImageCarousel } from "@/components/home/HeroImageCarousel";
import { cn } from "@/lib/utils";
import { heroImage } from "@/constants/images";
import type { HeroLayoutId } from "@/types/layoutTemplate";
import type { HeroImage } from "@/types/heroImage";

const trustBadges = [
  { icon: Truck, label: "Nationwide Delivery" },
  { icon: Banknote, label: "Cash on Delivery" },
  { icon: ShieldCheck, label: "Authentic Quality" },
];

interface HeroSectionProps {
  /** Which of the admin-selected layout variants to render -- see
   * src/types/layoutTemplate.ts. Defaults to the original "classic" look. */
  layout?: HeroLayoutId;
  /** Overrides the default model photo — passed down when a scheduled
   * promo code currently has a hero banner uploaded for it. See
   * lib/services/promoCodeService.ts's getActiveHeroImage(). */
  imageUrl?: string;
  imageAlt?: string;
  /** Admin-managed carousel slides (Admin → Hero Carousel). When there are
   * 2+ of these, every photo-bearing variant below auto-advances between
   * them instead of showing the single `imageUrl` photo -- pass an empty
   * array (e.g. while a scheduled promo code's own hero image is active)
   * to keep a variant on the single-photo behavior. */
  images?: HeroImage[];
  /** Admin → Layout's "Show hero photo on mobile" checkbox. Only
   * HeroClassic reads this -- the other photo-bearing variants already
   * show their photo on mobile regardless. */
  showImageOnMobile?: boolean;
}

export function HeroSection({
  layout = "classic",
  imageUrl,
  imageAlt,
  images = [],
  showImageOnMobile = false,
}: HeroSectionProps) {
  if (layout === "centered") {
    return <HeroCentered imageUrl={imageUrl} imageAlt={imageAlt} images={images} />;
  }
  if (layout === "editorial") {
    return <HeroEditorial imageUrl={imageUrl} imageAlt={imageAlt} images={images} />;
  }
  if (layout === "minimal") {
    return <HeroMinimal />;
  }
  if (layout === "panel") {
    return <HeroPanel imageUrl={imageUrl} imageAlt={imageAlt} images={images} />;
  }
  if (layout === "badge") {
    return <HeroBadge imageUrl={imageUrl} imageAlt={imageAlt} images={images} />;
  }
  if (layout === "stacked") {
    return <HeroStacked imageUrl={imageUrl} imageAlt={imageAlt} images={images} />;
  }
  if (layout === "frame") {
    return <HeroFrame imageUrl={imageUrl} imageAlt={imageAlt} images={images} />;
  }
  if (layout === "diagonal") {
    return <HeroDiagonal imageUrl={imageUrl} imageAlt={imageAlt} images={images} />;
  }
  if (layout === "duo") {
    return <HeroDuo imageUrl={imageUrl} imageAlt={imageAlt} images={images} />;
  }
  if (layout === "overlay") {
    return <HeroOverlay imageUrl={imageUrl} imageAlt={imageAlt} images={images} />;
  }
  if (layout === "arch") {
    return <HeroArch imageUrl={imageUrl} imageAlt={imageAlt} images={images} />;
  }
  if (layout === "triptych") {
    return <HeroTriptych imageUrl={imageUrl} imageAlt={imageAlt} images={images} />;
  }
  if (layout === "cameo") {
    return <HeroCameo imageUrl={imageUrl} imageAlt={imageAlt} images={images} />;
  }
  if (layout === "collage") {
    return <HeroCollage imageUrl={imageUrl} imageAlt={imageAlt} images={images} />;
  }
  return (
    <HeroClassic
      imageUrl={imageUrl}
      imageAlt={imageAlt}
      images={images}
      showImageOnMobile={showImageOnMobile}
    />
  );
}

interface HeroVariantProps {
  imageUrl?: string;
  imageAlt?: string;
  images?: HeroImage[];
  showImageOnMobile?: boolean;
}

const defaultImageAlt =
  "Bride wearing a gold statement necklace, drop earrings and maang tikka";

function TrustBadges({
  className,
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  return (
    <div className={className}>
      {trustBadges.map(({ icon: Icon, label }) => (
        <span
          key={label}
          className={cn(
            "flex items-center gap-2 font-body text-xs font-medium",
            light ? "text-white/80" : "text-muted",
          )}
        >
          <Icon className="h-4 w-4 text-gold" aria-hidden="true" />
          {label}
        </span>
      ))}
    </div>
  );
}

function HeroClassic({
  imageUrl,
  imageAlt,
  images = [],
  showImageOnMobile = false,
}: HeroVariantProps) {
  return (
    <section className="relative flex items-center overflow-hidden bg-secondary lg:min-h-[85vh]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,color-mix(in_oklab,var(--color-gold)_14%,transparent),transparent_45%),radial-gradient(circle_at_85%_85%,color-mix(in_oklab,var(--color-gold)_10%,transparent),transparent_45%)]"
      />

      <Container className="relative grid grid-cols-1 items-center gap-8 py-10 sm:py-14 lg:grid-cols-2 lg:gap-16 lg:py-24">
        {/* Text leads on every breakpoint (order-2 on mobile would otherwise
            push the heading and "Shop" CTA below a full-bleed photo, costing
            a full scroll before a mobile visitor sees any call to action). */}
        {/* Hidden below lg (not just phone-width) to match the grid's own
            single-column-until-lg breakpoint -- showing it again at an
            intermediate tablet width would just cram it above/below the
            text in a narrow column instead of side-by-side. Saves a full
            aspect-[4/5] image's worth of scroll height on every page that
            renders this section on mobile. */}
        <div className="order-2 hidden justify-center lg:flex animate-fade-rise-in-delayed">
          <div className="relative w-full max-w-md">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 hidden rounded-2xl border border-gold/25 sm:block"
            />
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-[0_25px_60px_-15px_rgba(31,31,31,0.35)] ring-1 ring-gold/30">
              <HeroImageCarousel
                images={images}
                fallbackUrl={imageUrl || heroImage}
                fallbackAlt={imageAlt || defaultImageAlt}
                sizes="(max-width: 1024px) 100vw, 448px"
              />
            </div>
          </div>
        </div>

        <div className="order-1 flex flex-col items-center gap-5 text-center lg:items-start lg:text-left animate-fade-rise-in">
          <span className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            Premium Artificial Jewellery
          </span>

          <Heading variant="display" as="h1" className="max-w-md">
            Jewellery That Completes Your Story
          </Heading>

          <Text variant="bodyLg" className="max-w-md text-muted">
            Discover elegant artificial jewellery and fashion accessories
            designed to make every moment beautiful.
          </Text>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="#new-arrivals"
              className={buttonVariants(
                "gold",
                "lg",
                "group transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg",
              )}
            >
              Shop New Arrivals
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="#categories"
              className={buttonVariants(
                "outline-gold",
                "lg",
                "transition-transform duration-200 hover:-translate-y-0.5",
              )}
            >
              Explore Collections
            </Link>
          </div>

          {showImageOnMobile && (
            // Shown only below lg, where the tall 4:5 cover-cropped version
            // above stays hidden. Uses each slide's own mobile crop when the
            // admin set one (filling the frame); otherwise falls back to the
            // same desktop photo shown uncropped (letterboxed against the
            // beige frame) instead of cutting off parts of it.
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-beige shadow-[0_15px_35px_-10px_rgba(31,31,31,0.3)] ring-1 ring-gold/20 lg:hidden">
              <HeroImageCarousel
                images={images}
                fallbackUrl={imageUrl || heroImage}
                fallbackAlt={imageAlt || defaultImageAlt}
                sizes="100vw"
                preferMobileImage
              />
            </div>
          )}

          <TrustBadges className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 pt-2 lg:justify-start" />
        </div>
      </Container>
    </section>
  );
}

function HeroCentered({ imageUrl, imageAlt, images = [] }: HeroVariantProps) {
  return (
    <section className="relative overflow-hidden bg-secondary">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,color-mix(in_oklab,var(--color-gold)_12%,transparent),transparent_50%)]"
      />

      <Container className="relative flex flex-col items-center gap-8 py-12 text-center sm:py-16 lg:py-20">
        <div className="flex flex-col items-center gap-5 animate-fade-rise-in">
          <span className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            Premium Artificial Jewellery
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
          </span>

          <Heading variant="display" as="h1" className="max-w-2xl">
            Jewellery That Completes Your Story
          </Heading>

          <Text variant="bodyLg" className="max-w-xl text-muted">
            Discover elegant artificial jewellery and fashion accessories
            designed to make every moment beautiful.
          </Text>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row">
            <Link
              href="#new-arrivals"
              className={buttonVariants(
                "gold",
                "lg",
                "group transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg",
              )}
            >
              Shop New Arrivals
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="#categories"
              className={buttonVariants(
                "outline-gold",
                "lg",
                "transition-transform duration-200 hover:-translate-y-0.5",
              )}
            >
              Explore Collections
            </Link>
          </div>

          <TrustBadges className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 pt-2" />
        </div>

        <div className="relative w-full animate-fade-rise-in-delayed">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 hidden rounded-2xl border border-gold/25 sm:block"
          />
          <div className="relative aspect-[21/9] w-full overflow-hidden rounded-2xl shadow-[0_25px_60px_-15px_rgba(31,31,31,0.35)] ring-1 ring-gold/30 sm:aspect-[21/8]">
            <HeroImageCarousel
              images={images}
              fallbackUrl={imageUrl || heroImage}
              fallbackAlt={imageAlt || defaultImageAlt}
              sizes="100vw"
              imageClassName="[object-position:50%_20%]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

function HeroEditorial({ imageUrl, imageAlt, images = [] }: HeroVariantProps) {
  return (
    <section className="relative flex min-h-[70vh] items-end overflow-hidden bg-primary lg:min-h-[88vh]">
      <HeroImageCarousel
        images={images}
        fallbackUrl={imageUrl || heroImage}
        fallbackAlt={imageAlt || defaultImageAlt}
        sizes="100vw"
        imageClassName="[object-position:60%_20%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary/75 via-primary/15 to-transparent"
      />

      <Container className="relative flex flex-col items-start gap-5 py-12 sm:py-16 lg:py-24 animate-fade-rise-in">
        <span className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
          <span className="h-px w-8 bg-gold" aria-hidden="true" />
          Premium Artificial Jewellery
        </span>

        <Heading variant="display" as="h1" className="max-w-md text-white">
          Jewellery That <em className="italic text-gold">Completes</em> Your
          Story
        </Heading>

        <Text variant="bodyLg" className="max-w-md text-white/85">
          Discover elegant artificial jewellery and fashion accessories
          designed to make every moment beautiful.
        </Text>

        <div className="flex flex-col gap-3 pt-1 sm:flex-row">
          <Link
            href="#new-arrivals"
            className={buttonVariants(
              "gold",
              "lg",
              "group transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg",
            )}
          >
            Shop New Arrivals
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
          <Link
            href="#categories"
            className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-2xl border border-white/70 px-8 font-body text-base font-semibold uppercase tracking-[0.08em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
          >
            Explore Collections
          </Link>
        </div>

        <TrustBadges
          light
          className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2"
        />
      </Container>
    </section>
  );
}

function HeroMinimal() {
  return (
    <section className="relative overflow-hidden bg-secondary">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,color-mix(in_oklab,var(--color-gold)_12%,transparent),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none font-heading text-[28rem] leading-none text-primary/[0.03]"
      >
        Z
      </div>

      <Container className="relative flex flex-col items-center gap-6 py-20 text-center sm:py-28 lg:py-32 animate-fade-rise-in">
        <span className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.25em] text-gold">
          <span className="h-px w-10 bg-gold" aria-hidden="true" />
          Premium Artificial Jewellery
          <span className="h-px w-10 bg-gold" aria-hidden="true" />
        </span>

        <Heading variant="display" as="h1" className="max-w-2xl">
          Jewellery That Completes Your Story
        </Heading>

        <Text variant="bodyLg" className="max-w-lg text-muted">
          Discover elegant artificial jewellery and fashion accessories
          designed to make every moment beautiful.
        </Text>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <Link
            href="#new-arrivals"
            className={buttonVariants(
              "gold",
              "lg",
              "group transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg",
            )}
          >
            Shop New Arrivals
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
          <Link
            href="#categories"
            className={buttonVariants(
              "outline-gold",
              "lg",
              "transition-transform duration-200 hover:-translate-y-0.5",
            )}
          >
            Explore Collections
          </Link>
        </div>

        <TrustBadges className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 pt-4" />
      </Container>
    </section>
  );
}

function HeroPanel({ imageUrl, imageAlt, images = [] }: HeroVariantProps) {
  return (
    <section className="relative overflow-hidden bg-secondary">
      <div className="flex flex-col lg:min-h-[80vh] lg:flex-row">
        <div className="relative order-1 aspect-[4/3] w-full sm:aspect-[16/9] lg:order-2 lg:aspect-auto lg:w-[45%]">
          <HeroImageCarousel
            images={images}
            fallbackUrl={imageUrl || heroImage}
            fallbackAlt={imageAlt || defaultImageAlt}
            sizes="(max-width: 1024px) 100vw, 45vw"
          />
        </div>

        <div className="order-2 flex flex-1 flex-col items-center justify-center gap-5 px-4 py-10 text-center sm:px-6 lg:order-1 lg:items-start lg:px-16 lg:text-left animate-fade-rise-in">
          <span className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            Premium Artificial Jewellery
          </span>

          <Heading variant="display" as="h1" className="max-w-md">
            Jewellery That Completes Your Story
          </Heading>

          <Text variant="bodyLg" className="max-w-md text-muted">
            Discover elegant artificial jewellery and fashion accessories
            designed to make every moment beautiful.
          </Text>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="#new-arrivals"
              className={buttonVariants(
                "gold",
                "lg",
                "group transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg",
              )}
            >
              Shop New Arrivals
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="#categories"
              className={buttonVariants(
                "outline-gold",
                "lg",
                "transition-transform duration-200 hover:-translate-y-0.5",
              )}
            >
              Explore Collections
            </Link>
          </div>

          <TrustBadges className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 pt-2 lg:justify-start" />
        </div>
      </div>
    </section>
  );
}

function HeroBadge({ imageUrl, imageAlt, images = [] }: HeroVariantProps) {
  return (
    // Below lg, the image is a normal in-flow block (its own aspect ratio)
    // with the card sitting underneath it, not overlaid -- a bottom-anchored
    // card that has to span nearly the full viewport width (max-w-md is
    // already wider than most phones) left almost nothing of the photo
    // visible behind it. At lg there's enough width for both, so the image
    // switches to a full-bleed absolute background with the card floating
    // over its bottom-left corner, same as before. One <Image> throughout
    // (repositioned by breakpoint, not duplicated) so it's never fetched twice.
    <section className="relative overflow-hidden bg-primary lg:min-h-[85vh]">
      <div className="relative aspect-[4/3] w-full sm:aspect-[16/9] lg:absolute lg:inset-0 lg:aspect-auto lg:h-full">
        <HeroImageCarousel
          images={images}
          fallbackUrl={imageUrl || heroImage}
          fallbackAlt={imageAlt || defaultImageAlt}
          sizes="100vw"
          imageClassName="[object-position:65%_20%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 to-transparent"
        />
      </div>

      <Container className="relative flex flex-col py-6 sm:py-8 lg:absolute lg:inset-0 lg:min-h-[85vh] lg:items-end lg:py-14">
        <div className="w-full max-w-md rounded-2xl bg-white/95 p-6 shadow-[0_25px_60px_-15px_rgba(31,31,31,0.35)] backdrop-blur sm:p-8 animate-fade-rise-in">
          <span className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            Premium Artificial Jewellery
          </span>

          <Heading variant="h1" as="h1" className="mt-3">
            Jewellery That Completes Your Story
          </Heading>

          <Text variant="body" className="mt-2 text-muted">
            Discover elegant artificial jewellery and fashion accessories
            designed to make every moment beautiful.
          </Text>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#new-arrivals"
              className={buttonVariants(
                "gold",
                "md",
                "group transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg",
              )}
            >
              Shop New Arrivals
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="#categories"
              className={buttonVariants(
                "outline-gold",
                "md",
                "transition-transform duration-200 hover:-translate-y-0.5",
              )}
            >
              Explore Collections
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

function HeroCtaButtons({
  className,
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  return (
    <div className={className}>
      <Link
        href="#new-arrivals"
        className={buttonVariants(
          "gold",
          "lg",
          "group transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg",
        )}
      >
        Shop New Arrivals
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </Link>
      {light ? (
        <Link
          href="#categories"
          className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-2xl border border-white/70 px-8 font-body text-base font-semibold uppercase tracking-[0.08em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
        >
          Explore Collections
        </Link>
      ) : (
        <Link
          href="#categories"
          className={buttonVariants(
            "outline-gold",
            "lg",
            "transition-transform duration-200 hover:-translate-y-0.5",
          )}
        >
          Explore Collections
        </Link>
      )}
    </div>
  );
}

function HeroEyebrow({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold",
        className,
      )}
    >
      <span className="h-px w-8 bg-gold" aria-hidden="true" />
      Premium Artificial Jewellery
    </span>
  );
}

function HeroStacked({ imageUrl, imageAlt, images = [] }: HeroVariantProps) {
  return (
    <section className="relative overflow-hidden bg-secondary">
      <div className="relative aspect-[16/9] w-full sm:aspect-[21/9]">
        <HeroImageCarousel
          images={images}
          fallbackUrl={imageUrl || heroImage}
          fallbackAlt={imageAlt || defaultImageAlt}
          sizes="100vw"
          imageClassName="[object-position:50%_25%]"
        />
      </div>

      <Container className="relative flex flex-col items-center gap-5 py-10 text-center sm:py-14 animate-fade-rise-in">
        <HeroEyebrow />

        <Heading variant="display" as="h1" className="max-w-2xl">
          Jewellery That Completes Your Story
        </Heading>

        <Text variant="bodyLg" className="max-w-xl text-muted">
          Discover elegant artificial jewellery and fashion accessories
          designed to make every moment beautiful.
        </Text>

        <HeroCtaButtons className="flex flex-col gap-3 pt-1 sm:flex-row" />

        <TrustBadges className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 pt-2" />
      </Container>
    </section>
  );
}

function HeroFrame({ imageUrl, imageAlt, images = [] }: HeroVariantProps) {
  return (
    <section className="relative overflow-hidden bg-secondary">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,color-mix(in_oklab,var(--color-gold)_12%,transparent),transparent_55%)]"
      />

      <Container className="relative flex flex-col items-center gap-6 py-12 text-center sm:py-16 lg:py-20 animate-fade-rise-in">
        <HeroEyebrow />

        <Heading variant="display" as="h1" className="max-w-xl">
          Jewellery That Completes Your Story
        </Heading>

        <div className="relative mt-2 w-full max-w-xs animate-fade-rise-in-delayed sm:max-w-sm">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 rounded-sm border border-gold/40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-sm border border-gold/15"
          />
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm shadow-[0_25px_60px_-15px_rgba(31,31,31,0.35)] ring-1 ring-gold/30">
            <HeroImageCarousel
              images={images}
              fallbackUrl={imageUrl || heroImage}
              fallbackAlt={imageAlt || defaultImageAlt}
              sizes="(max-width: 640px) 90vw, 384px"
            />
          </div>
        </div>

        <Text variant="bodyLg" className="max-w-md text-muted">
          Discover elegant artificial jewellery and fashion accessories
          designed to make every moment beautiful.
        </Text>

        <HeroCtaButtons className="flex flex-col gap-3 pt-1 sm:flex-row" />

        <TrustBadges className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 pt-2" />
      </Container>
    </section>
  );
}

function HeroDiagonal({ imageUrl, imageAlt, images = [] }: HeroVariantProps) {
  return (
    <section className="relative overflow-hidden bg-primary lg:min-h-[80vh]">
      <div className="flex flex-col lg:flex-row">
        <div className="relative order-2 flex flex-1 flex-col items-center justify-center gap-5 px-4 py-12 text-center sm:px-6 lg:order-1 lg:items-start lg:px-16 lg:py-0 lg:text-left animate-fade-rise-in">
          <HeroEyebrow className="text-white" />

          <Heading variant="display" as="h1" className="max-w-md text-white">
            Jewellery That <em className="italic text-gold">Completes</em>{" "}
            Your Story
          </Heading>

          <Text variant="bodyLg" className="max-w-md text-white/80">
            Discover elegant artificial jewellery and fashion accessories
            designed to make every moment beautiful.
          </Text>

          <HeroCtaButtons light className="flex flex-col gap-3 sm:flex-row" />

          <TrustBadges
            light
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 pt-2 lg:justify-start"
          />
        </div>

        <div
          className="relative order-1 aspect-[4/3] w-full sm:aspect-[16/9] lg:order-2 lg:aspect-auto lg:w-[48%]"
          style={{
            clipPath: "polygon(0 8%, 100% 0, 100% 100%, 0 100%)",
          }}
        >
          <HeroImageCarousel
            images={images}
            fallbackUrl={imageUrl || heroImage}
            fallbackAlt={imageAlt || defaultImageAlt}
            sizes="(max-width: 1024px) 100vw, 48vw"
          />
        </div>
      </div>
    </section>
  );
}

function HeroDuo({ imageUrl, imageAlt, images = [] }: HeroVariantProps) {
  const [first, second] = images.length > 0 ? images : [];
  return (
    <section className="relative flex items-center overflow-hidden bg-secondary lg:min-h-[80vh]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,color-mix(in_oklab,var(--color-gold)_14%,transparent),transparent_45%)]"
      />

      <Container className="relative grid grid-cols-1 items-center gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div className="order-2 hidden justify-center lg:flex animate-fade-rise-in-delayed">
          <div className="relative h-[420px] w-full max-w-md">
            <div className="absolute left-0 top-6 aspect-[4/5] w-[72%] overflow-hidden rounded-2xl shadow-[0_20px_50px_-15px_rgba(31,31,31,0.35)] ring-1 ring-gold/30">
              <HeroImageCarousel
                images={first ? [first] : []}
                fallbackUrl={imageUrl || heroImage}
                fallbackAlt={imageAlt || defaultImageAlt}
                sizes="(max-width: 1024px) 100vw, 320px"
              />
            </div>
            <div className="absolute bottom-0 right-0 aspect-[4/5] w-[52%] overflow-hidden rounded-2xl shadow-[0_20px_50px_-15px_rgba(31,31,31,0.35)] ring-4 ring-secondary">
              <HeroImageCarousel
                images={second ? [second] : first ? [first] : []}
                fallbackUrl={imageUrl || heroImage}
                fallbackAlt={imageAlt || defaultImageAlt}
                sizes="(max-width: 1024px) 100vw, 230px"
              />
            </div>
          </div>
        </div>

        <div className="order-1 flex flex-col items-center gap-5 text-center lg:items-start lg:text-left animate-fade-rise-in">
          <HeroEyebrow />

          <Heading variant="display" as="h1" className="max-w-md">
            Jewellery That Completes Your Story
          </Heading>

          <Text variant="bodyLg" className="max-w-md text-muted">
            Discover elegant artificial jewellery and fashion accessories
            designed to make every moment beautiful.
          </Text>

          <HeroCtaButtons className="flex flex-col gap-3 sm:flex-row" />

          {/* lg:hidden mirror of the two-photo spotlight above -- every other
              hero variant shows a photo on mobile, so duo shouldn't be the
              one exception just because its desktop layout is absolutely
              positioned and awkward to shrink responsively. */}
          <div className="relative h-[280px] w-full max-w-sm lg:hidden">
            <div className="absolute left-0 top-4 aspect-[4/5] w-[68%] overflow-hidden rounded-2xl shadow-[0_15px_35px_-10px_rgba(31,31,31,0.3)] ring-1 ring-gold/30">
              <HeroImageCarousel
                images={first ? [first] : []}
                fallbackUrl={imageUrl || heroImage}
                fallbackAlt={imageAlt || defaultImageAlt}
                sizes="60vw"
              />
            </div>
            <div className="absolute bottom-0 right-0 aspect-[4/5] w-[48%] overflow-hidden rounded-2xl shadow-[0_15px_35px_-10px_rgba(31,31,31,0.3)] ring-4 ring-secondary">
              <HeroImageCarousel
                images={second ? [second] : first ? [first] : []}
                fallbackUrl={imageUrl || heroImage}
                fallbackAlt={imageAlt || defaultImageAlt}
                sizes="42vw"
              />
            </div>
          </div>

          <TrustBadges className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 pt-2 lg:justify-start" />
        </div>
      </Container>
    </section>
  );
}

function HeroOverlay({ imageUrl, imageAlt, images = [] }: HeroVariantProps) {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-primary lg:min-h-[88vh]">
      <HeroImageCarousel
        images={images}
        fallbackUrl={imageUrl || heroImage}
        fallbackAlt={imageAlt || defaultImageAlt}
        sizes="100vw"
        imageClassName="[object-position:50%_25%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-primary/55"
      />

      <Container className="relative flex justify-center py-12 sm:py-16 lg:py-20">
        <div className="flex w-full max-w-lg flex-col items-center gap-5 rounded-2xl border border-white/20 bg-white/10 p-8 text-center backdrop-blur-md sm:p-10 animate-fade-rise-in">
          <HeroEyebrow className="text-white" />

          <Heading variant="display" as="h1" className="max-w-md text-white">
            Jewellery That Completes Your Story
          </Heading>

          <Text variant="bodyLg" className="max-w-md text-white/85">
            Discover elegant artificial jewellery and fashion accessories
            designed to make every moment beautiful.
          </Text>

          <HeroCtaButtons light className="flex flex-col gap-3 sm:flex-row" />

          <TrustBadges
            light
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 pt-2"
          />
        </div>
      </Container>
    </section>
  );
}

/** Palace-arch photo beside the text. One photo block at every width: under
 * the text on mobile, to its right on desktop. */
function HeroArch({ imageUrl, imageAlt, images = [] }: HeroVariantProps) {
  return (
    <section className="relative flex items-center overflow-hidden bg-secondary lg:min-h-[85vh]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,color-mix(in_oklab,var(--color-gold)_16%,transparent),transparent_50%)]"
      />

      <Container className="relative grid grid-cols-1 items-center gap-10 py-10 sm:py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div className="flex flex-col items-center gap-5 text-center lg:items-start lg:text-left animate-fade-rise-in">
          <HeroEyebrow />

          <Heading variant="display" as="h1" className="max-w-md">
            Jewellery That <em className="italic text-gold">Completes</em> Your
            Story
          </Heading>

          <Text variant="bodyLg" className="max-w-md text-muted">
            Discover elegant artificial jewellery and fashion accessories
            designed to make every moment beautiful.
          </Text>

          <HeroCtaButtons className="flex flex-col gap-3 sm:flex-row" />

          <TrustBadges className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 pt-2 lg:justify-start" />
        </div>

        <div className="flex justify-center px-4 pt-4 animate-fade-rise-in-delayed">
          <div className="relative w-full max-w-[17rem] sm:max-w-xs lg:max-w-md">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-b-3xl rounded-t-[16rem] border border-gold/50"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-5 rounded-b-[2rem] rounded-t-[17rem] border border-gold/20"
            />
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-b-2xl rounded-t-[15rem] bg-beige shadow-[0_25px_60px_-15px_rgba(31,31,31,0.35)]">
              <HeroImageCarousel
                images={images}
                fallbackUrl={imageUrl || heroImage}
                fallbackAlt={imageAlt || defaultImageAlt}
                sizes="(max-width: 640px) 272px, (max-width: 1024px) 320px, 448px"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Three arched photos under a centered headline, the middle one raised.
 * Each arch holds one still photo; photos repeat when fewer than three are
 * set, with a different crop so they don't look identical. */
function HeroTriptych({ imageUrl, imageAlt, images = [] }: HeroVariantProps) {
  const arches = [
    { slide: 1, position: "[object-position:30%_30%]" },
    { slide: 0, position: "[object-position:50%_20%]" },
    { slide: 2, position: "[object-position:70%_40%]" },
  ];

  return (
    <section className="relative overflow-hidden bg-secondary">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_70%,color-mix(in_oklab,var(--color-gold)_16%,transparent),transparent_50%)]"
      />

      <Container className="relative flex flex-col items-center gap-10 pt-10 text-center sm:pt-14 lg:pt-16">
        <div className="flex flex-col items-center gap-5 animate-fade-rise-in">
          <HeroEyebrow />

          <Heading variant="display" as="h1" className="max-w-3xl">
            Jewellery That <em className="italic text-gold">Completes</em> Your
            Story
          </Heading>

          <Text variant="bodyLg" className="max-w-xl text-muted">
            Discover elegant artificial jewellery and fashion accessories
            designed to make every moment beautiful.
          </Text>

          <HeroCtaButtons className="flex flex-col gap-3 pt-1 sm:flex-row" />
        </div>

        <div className="grid w-full max-w-4xl grid-cols-3 items-end gap-3 sm:gap-6 animate-fade-rise-in-delayed">
          {arches.map(({ slide, position }) => {
            const image =
              images.length > 0 ? images[slide % images.length] : undefined;
            const isCentre = slide === 0;
            return (
              <div
                key={slide}
                className={cn(
                  "rounded-t-[12rem] border border-b-0 border-gold/50 p-1.5 pb-0 sm:p-2.5 sm:pb-0",
                  isCentre ? "order-2" : slide === 1 ? "order-1" : "order-3",
                )}
              >
                <div
                  className={cn(
                    "relative w-full overflow-hidden rounded-t-[12rem] bg-beige",
                    isCentre ? "aspect-[3/5]" : "aspect-[3/4]",
                  )}
                >
                  <HeroImageCarousel
                    images={image ? [image] : []}
                    fallbackUrl={imageUrl || heroImage}
                    fallbackAlt={imageAlt || defaultImageAlt}
                    sizes="(max-width: 896px) 33vw, 280px"
                    imageClassName={position}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Container>

      <div className="relative border-t border-gold/40 bg-white/60">
        <Container>
          <TrustBadges className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-4" />
        </Container>
      </div>
    </section>
  );
}

/** Dark hero with the photo in a gold-ringed oval. */
function HeroCameo({ imageUrl, imageAlt, images = [] }: HeroVariantProps) {
  return (
    <section className="relative flex items-center overflow-hidden bg-primary lg:min-h-[85vh]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_75%,color-mix(in_oklab,var(--color-gold)_45%,transparent),transparent_55%)] lg:bg-[radial-gradient(circle_at_25%_50%,color-mix(in_oklab,var(--color-gold)_45%,transparent),transparent_50%)]"
      />

      <Container className="relative grid grid-cols-1 items-center gap-12 py-12 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div className="flex flex-col items-center gap-5 text-center lg:order-2 lg:items-start lg:text-left animate-fade-rise-in">
          <HeroEyebrow className="text-white" />

          <Heading variant="display" as="h1" className="max-w-md text-white">
            Jewellery That <em className="italic">Completes</em> Your Story
          </Heading>

          <Text variant="bodyLg" className="max-w-md text-white/85">
            Discover elegant artificial jewellery and fashion accessories
            designed to make every moment beautiful.
          </Text>

          <HeroCtaButtons light className="flex flex-col gap-3 sm:flex-row" />

          <TrustBadges
            light
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 pt-2 lg:justify-start"
          />
        </div>

        <div className="flex justify-center p-6 lg:order-1 animate-fade-rise-in-delayed">
          <div className="relative w-full max-w-[15rem] sm:max-w-xs lg:max-w-sm">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-[50%] border-2 border-gold"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-[50%] border border-white/30"
            />
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[50%] bg-beige shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6)]">
              <HeroImageCarousel
                images={images}
                fallbackUrl={imageUrl || heroImage}
                fallbackAlt={imageAlt || defaultImageAlt}
                sizes="(max-width: 640px) 240px, (max-width: 1024px) 320px, 384px"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** One tall photo and two smaller ones beside the text. Each tile holds one
 * still photo; photos repeat when fewer than three are set, with a different
 * crop so they don't look identical. */
function HeroCollage({ imageUrl, imageAlt, images = [] }: HeroVariantProps) {
  const tiles = [
    {
      shape: "row-span-2 rounded-tl-[5rem] rounded-br-[5rem] rounded-tr-xl rounded-bl-xl",
      position: "[object-position:50%_20%]",
    },
    {
      shape: "rounded-xl rounded-tr-[5rem]",
      position: "[object-position:30%_30%]",
    },
    {
      shape: "rounded-xl rounded-br-[5rem]",
      position: "[object-position:70%_60%]",
    },
  ];

  return (
    <section className="relative flex items-center overflow-hidden bg-secondary lg:min-h-[85vh]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,color-mix(in_oklab,var(--color-gold)_16%,transparent),transparent_50%)]"
      />

      <Container className="relative grid grid-cols-1 items-center gap-10 py-10 sm:py-14 lg:grid-cols-[5fr_6fr] lg:gap-14 lg:py-16">
        <div className="flex flex-col items-center gap-5 text-center lg:items-start lg:text-left animate-fade-rise-in">
          <HeroEyebrow />

          <Heading variant="display" as="h1" className="max-w-md">
            Jewellery That <em className="italic text-gold">Completes</em> Your
            Story
          </Heading>

          <Text variant="bodyLg" className="max-w-md text-muted">
            Discover elegant artificial jewellery and fashion accessories
            designed to make every moment beautiful.
          </Text>

          <HeroCtaButtons className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row" />

          <TrustBadges className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 pt-2 lg:justify-start" />
        </div>

        <div className="mx-auto grid aspect-[6/5] w-full max-w-2xl grid-cols-[3fr_2fr] grid-rows-2 gap-3 sm:gap-4 animate-fade-rise-in-delayed">
          {tiles.map(({ shape, position }, index) => {
            const image =
              images.length > 0 ? images[index % images.length] : undefined;
            return (
              <div
                key={shape}
                className={cn(
                  "relative overflow-hidden bg-beige shadow-lg",
                  shape,
                )}
              >
                <HeroImageCarousel
                  images={image ? [image] : []}
                  fallbackUrl={imageUrl || heroImage}
                  fallbackAlt={imageAlt || defaultImageAlt}
                  sizes={
                    index === 0
                      ? "(max-width: 1024px) 60vw, 400px"
                      : "(max-width: 1024px) 40vw, 270px"
                  }
                  imageClassName={position}
                />
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
