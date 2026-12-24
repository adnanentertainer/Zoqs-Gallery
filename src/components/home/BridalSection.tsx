import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Heading, Text } from "@/components/ui/Typography";
import { buttonVariants } from "@/components/ui/Button";
import { bridalBannerImage } from "@/constants/images";
import { cn } from "@/lib/utils";
import type { BridalLayoutId } from "@/types/layoutTemplate";

interface BridalSectionProps {
  /** Which of the admin-selected layout variants to render -- see
   * src/types/layoutTemplate.ts. Defaults to the original "classic" look. */
  layout?: BridalLayoutId;
  /** Overrides the built-in placeholder photo — set in Admin → Settings →
   * Bridal Collection Banner Image. Unused by the photo-free "quote" and
   * "banner" variants. */
  imageUrl?: string;
}

const defaultBridalImageAlt =
  "Bride in a flowing red and gold embroidered lehenga wearing a gold choker necklace, jhumka earrings, maang tikka and bangles";

export function BridalSection({
  layout = "classic",
  imageUrl,
}: BridalSectionProps) {
  if (layout === "editorial") return <BridalEditorial imageUrl={imageUrl} />;
  if (layout === "quote") return <BridalQuote />;
  if (layout === "side") return <BridalSide imageUrl={imageUrl} />;
  if (layout === "banner") return <BridalBanner />;
  if (layout === "overlay") return <BridalOverlay imageUrl={imageUrl} />;
  if (layout === "frame") return <BridalFrame imageUrl={imageUrl} />;
  if (layout === "diagonal") return <BridalDiagonal imageUrl={imageUrl} />;
  if (layout === "ribbon") return <BridalRibbon imageUrl={imageUrl} />;
  if (layout === "minimalCta") return <BridalMinimalCta />;
  if (layout === "arch") return <BridalArch imageUrl={imageUrl} />;
  if (layout === "invitation") return <BridalInvitation imageUrl={imageUrl} />;
  if (layout === "medallion") return <BridalMedallion imageUrl={imageUrl} />;
  if (layout === "cinema") return <BridalCinema imageUrl={imageUrl} />;
  return <BridalClassic imageUrl={imageUrl} />;
}

function BridalCopy() {
  return (
    <>
      <span className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold">
        <span className="h-px w-8 bg-gold" aria-hidden="true" />
        Bridal Collection
      </span>
      <Heading variant="h2" as="h2" className="max-w-md text-white">
        Made for Your Most Beautiful Moments
      </Heading>
      <Text variant="bodyLg" className="max-w-md text-white/80">
        Discover elegant bridal jewellery designed for unforgettable
        celebrations.
      </Text>
      <Link
        href="/category/bridal-jewellery"
        className={cn(
          buttonVariants("gold", "lg"),
          "group transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg",
        )}
      >
        Explore Bridal Collection
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </Link>
    </>
  );
}

function BridalClassic({ imageUrl }: { imageUrl?: string }) {
  return (
    <section className="relative overflow-hidden bg-primary text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,color-mix(in_oklab,var(--color-gold)_14%,transparent),transparent_50%),radial-gradient(circle_at_10%_90%,color-mix(in_oklab,var(--color-gold)_10%,transparent),transparent_50%)]"
      />

      <Container className="relative grid grid-cols-1 items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">
        <div className="relative mx-auto w-full max-w-md lg:mx-0">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-3 hidden rounded-2xl border border-gold/25 sm:block"
          />
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6)] ring-1 ring-gold/40">
            <Image
              src={imageUrl || bridalBannerImage}
              alt={defaultBridalImageAlt}
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 448px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col items-center gap-5 text-center lg:items-start lg:text-left">
          <BridalCopy />
        </div>
      </Container>
    </section>
  );
}

function BridalEditorial({ imageUrl }: { imageUrl?: string }) {
  return (
    <section className="relative flex min-h-[60vh] items-center overflow-hidden bg-primary">
      <Image
        src={imageUrl || bridalBannerImage}
        alt={defaultBridalImageAlt}
        fill
        loading="lazy"
        sizes="100vw"
        className="object-cover [object-position:50%_20%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/60 to-primary/15"
      />

      <Container className="relative flex flex-col items-start gap-5 py-16 sm:py-20 lg:py-28">
        <BridalCopy />
      </Container>
    </section>
  );
}

function BridalQuote() {
  return (
    <section className="relative overflow-hidden bg-primary text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,color-mix(in_oklab,var(--color-gold)_14%,transparent),transparent_55%)]"
      />

      <Container className="relative flex flex-col items-center gap-6 py-20 text-center sm:py-24 lg:py-28">
        <span className="h-px w-10 bg-gold" aria-hidden="true" />
        <span className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-gold">
          Bridal Collection
        </span>
        <Heading
          variant="display"
          as="h2"
          className="max-w-2xl font-normal italic text-white"
        >
          &ldquo;Made for Your Most Beautiful Moments&rdquo;
        </Heading>
        <Text variant="bodyLg" className="max-w-lg text-white/80">
          Discover elegant bridal jewellery designed for unforgettable
          celebrations.
        </Text>
        <Link
          href="/category/bridal-jewellery"
          className={cn(
            buttonVariants("gold", "lg"),
            "group mt-2 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg",
          )}
        >
          Explore Bridal Collection
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
        <span className="mt-2 h-px w-10 bg-gold" aria-hidden="true" />
      </Container>
    </section>
  );
}

function BridalSide({ imageUrl }: { imageUrl?: string }) {
  return (
    <section className="relative overflow-hidden bg-primary text-white">
      <div className="flex flex-col lg:min-h-[60vh] lg:flex-row-reverse">
        <div className="relative order-1 aspect-[4/3] w-full sm:aspect-[16/9] lg:order-2 lg:aspect-auto lg:w-[45%]">
          <Image
            src={imageUrl || bridalBannerImage}
            alt={defaultBridalImageAlt}
            fill
            loading="lazy"
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover [object-position:50%_20%]"
          />
        </div>

        <div className="order-2 flex flex-1 flex-col items-center justify-center gap-5 px-4 py-14 text-center sm:px-6 lg:order-1 lg:items-start lg:px-16 lg:text-left">
          <BridalCopy />
        </div>
      </div>
    </section>
  );
}

function BridalBanner() {
  return (
    <section className="relative overflow-hidden bg-primary text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_50%,color-mix(in_oklab,var(--color-gold)_14%,transparent),transparent_55%)]"
      />
      <Container className="relative flex flex-col items-center gap-6 py-10 text-center sm:py-12 lg:flex-row lg:justify-between lg:text-left">
        <div className="flex flex-col items-center gap-2 lg:items-start">
          <span className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            Bridal Collection
          </span>
          <Heading variant="h3" as="h2" className="max-w-md text-white">
            Made for Your Most Beautiful Moments
          </Heading>
        </div>
        <Link
          href="/category/bridal-jewellery"
          className={cn(
            buttonVariants("gold", "lg"),
            "group shrink-0 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg",
          )}
        >
          Explore Bridal Collection
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </Container>
    </section>
  );
}

function BridalOverlay({ imageUrl }: { imageUrl?: string }) {
  return (
    <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden bg-primary">
      <Image
        src={imageUrl || bridalBannerImage}
        alt={defaultBridalImageAlt}
        fill
        loading="lazy"
        sizes="100vw"
        className="object-cover [object-position:50%_20%]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-primary/55" />

      <Container className="relative flex justify-center py-16 sm:py-20 lg:py-24">
        <div className="flex w-full max-w-lg flex-col items-center gap-5 rounded-2xl border border-white/20 bg-white/10 p-8 text-center backdrop-blur-md sm:p-10">
          <BridalCopy />
        </div>
      </Container>
    </section>
  );
}

function BridalFrame({ imageUrl }: { imageUrl?: string }) {
  return (
    <section className="relative overflow-hidden bg-primary text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,color-mix(in_oklab,var(--color-gold)_12%,transparent),transparent_55%)]"
      />
      <Container className="relative flex flex-col items-center gap-6 py-16 text-center sm:py-20 lg:py-24">
        <span className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          <span className="h-px w-8 bg-gold" aria-hidden="true" />
          Bridal Collection
        </span>
        <Heading variant="h2" as="h2" className="max-w-md text-white">
          Made for Your Most Beautiful Moments
        </Heading>

        <div className="relative mt-2 w-full max-w-xs sm:max-w-sm">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 rounded-sm border border-gold/40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-sm border border-gold/15"
          />
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6)] ring-1 ring-gold/40">
            <Image
              src={imageUrl || bridalBannerImage}
              alt={defaultBridalImageAlt}
              fill
              loading="lazy"
              sizes="(max-width: 640px) 90vw, 384px"
              className="object-cover"
            />
          </div>
        </div>

        <Text variant="bodyLg" className="max-w-md text-white/80">
          Discover elegant bridal jewellery designed for unforgettable
          celebrations.
        </Text>
        <Link
          href="/category/bridal-jewellery"
          className={cn(
            buttonVariants("gold", "lg"),
            "group transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg",
          )}
        >
          Explore Bridal Collection
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </Container>
    </section>
  );
}

function BridalDiagonal({ imageUrl }: { imageUrl?: string }) {
  return (
    <section className="relative overflow-hidden bg-primary text-white">
      <div className="flex flex-col lg:min-h-[60vh] lg:flex-row">
        <div className="order-2 flex flex-1 flex-col items-center justify-center gap-5 px-4 py-14 text-center sm:px-6 lg:order-1 lg:items-start lg:px-16 lg:text-left">
          <BridalCopy />
        </div>
        <div
          className="relative order-1 aspect-[4/3] w-full sm:aspect-[16/9] lg:order-2 lg:aspect-auto lg:w-[48%]"
          style={{
            clipPath: "polygon(8% 0, 100% 0, 100% 100%, 0 100%)",
          }}
        >
          <Image
            src={imageUrl || bridalBannerImage}
            alt={defaultBridalImageAlt}
            fill
            loading="lazy"
            sizes="(max-width: 1024px) 100vw, 48vw"
            className="object-cover [object-position:50%_20%]"
          />
        </div>
      </div>
    </section>
  );
}

function BridalRibbon({ imageUrl }: { imageUrl?: string }) {
  return (
    <section className="relative overflow-hidden bg-maroon text-white">
      <div className="flex flex-col lg:min-h-[55vh] lg:flex-row">
        <div className="order-2 flex flex-1 flex-col items-center justify-center gap-5 bg-maroon px-4 py-14 text-center sm:px-6 lg:order-1 lg:items-start lg:px-16 lg:text-left">
          <BridalCopy />
        </div>
        <div className="relative order-1 aspect-[4/3] w-full sm:aspect-[16/9] lg:order-2 lg:aspect-auto lg:w-1/2">
          <Image
            src={imageUrl || bridalBannerImage}
            alt={defaultBridalImageAlt}
            fill
            loading="lazy"
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover [object-position:50%_20%]"
          />
        </div>
      </div>
    </section>
  );
}

function BridalMinimalCta() {
  return (
    <section className="relative overflow-hidden bg-primary text-white">
      <Container className="relative flex flex-col items-center gap-2 py-6 text-center sm:flex-row sm:justify-between sm:py-7">
        <h2 className="font-heading text-lg font-semibold text-white sm:text-xl">
          Made for Your Most Beautiful Moments
        </h2>
        <Link
          href="/category/bridal-jewellery"
          className="group inline-flex items-center gap-1.5 font-body text-sm font-semibold uppercase tracking-[0.1em] text-gold underline decoration-gold/40 underline-offset-4 transition-colors hover:text-white"
        >
          Explore Bridal Collection
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </Container>
    </section>
  );
}

function BridalArch({ imageUrl }: { imageUrl?: string }) {
  return (
    <section className="relative overflow-hidden bg-primary text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_50%,color-mix(in_oklab,var(--color-gold)_30%,transparent),transparent_50%)]"
      />
      <Container className="relative grid grid-cols-1 items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div className="order-2 flex flex-col items-center gap-5 text-center lg:order-1 lg:items-start lg:text-left">
          <BridalCopy />
        </div>
        <div className="order-1 flex justify-center px-4 lg:order-2">
          <div className="relative w-full max-w-[17rem] sm:max-w-xs lg:max-w-sm">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-b-3xl rounded-t-[14rem] border border-gold"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-5 rounded-b-[2rem] rounded-t-[15rem] border border-gold/40"
            />
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-b-2xl rounded-t-[13rem] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6)]">
              <Image
                src={imageUrl || bridalBannerImage}
                alt={defaultBridalImageAlt}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 272px, 384px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function BridalInvitation({ imageUrl }: { imageUrl?: string }) {
  return (
    <section className="relative flex items-center justify-center overflow-hidden bg-primary">
      <Image
        src={imageUrl || bridalBannerImage}
        alt=""
        fill
        loading="lazy"
        sizes="100vw"
        className="object-cover opacity-45 [object-position:50%_20%] lg:opacity-75"
      />
      <Container className="relative flex justify-center py-14 sm:py-20 lg:justify-start lg:py-24">
        <div className="w-full max-w-xl rounded-sm bg-secondary p-2.5 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.65)] sm:p-3.5">
          <div className="border border-gold p-1">
            <div className="flex flex-col items-center gap-5 border border-gold/40 px-5 py-10 text-center sm:px-12 sm:py-14">
              <InvitationDivider />
              <span className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                Bridal Collection
              </span>
              <Heading
                variant="h2"
                as="h2"
                className="font-normal italic text-primary"
              >
                Made for Your Most Beautiful Moments
              </Heading>
              <Text variant="body" className="max-w-sm text-muted">
                Discover elegant bridal jewellery designed for unforgettable
                celebrations.
              </Text>
              <Link
                href="/category/bridal-jewellery"
                className={buttonVariants("gold", "md", "group mt-1")}
              >
                Explore Bridal
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <InvitationDivider />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function InvitationDivider() {
  return (
    <span aria-hidden="true" className="flex items-center gap-3">
      <span className="h-px w-12 bg-gold/60 sm:w-20" />
      <span className="h-2 w-2 rotate-45 border border-gold" />
      <span className="h-px w-12 bg-gold/60 sm:w-20" />
    </span>
  );
}

function BridalMedallion({ imageUrl }: { imageUrl?: string }) {
  return (
    <section className="relative overflow-hidden bg-secondary">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,color-mix(in_oklab,var(--color-gold)_22%,transparent),transparent_50%)]"
      />
      <Container className="relative flex flex-col items-center gap-14 py-16 text-center sm:py-20">
        <div className="relative w-56 sm:w-72 lg:w-80">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2.5 rounded-full border-2 border-gold"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-5 rounded-full border border-gold/60"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-8 rounded-full border border-dashed border-gold/50"
          />
          <div className="relative aspect-square w-full overflow-hidden rounded-full bg-beige shadow-xl">
            <Image
              src={imageUrl || bridalBannerImage}
              alt={defaultBridalImageAlt}
              fill
              loading="lazy"
              sizes="(max-width: 640px) 224px, 320px"
              className="object-cover [object-position:50%_20%]"
            />
          </div>
        </div>
        <BridalLightCopy />
      </Container>
    </section>
  );
}

function BridalCinema({ imageUrl }: { imageUrl?: string }) {
  return (
    <section className="bg-secondary pb-12 sm:pb-16">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-primary sm:aspect-[21/9]">
        <Image
          src={imageUrl || bridalBannerImage}
          alt={defaultBridalImageAlt}
          fill
          loading="lazy"
          sizes="100vw"
          className="object-cover [object-position:50%_25%]"
        />
      </div>
      <Container className="relative -mt-12 flex justify-center sm:-mt-16">
        <div className="flex w-full max-w-3xl flex-col items-center rounded-2xl border-t-4 border-gold bg-white px-5 py-9 text-center shadow-[0_25px_60px_-20px_rgba(31,31,31,0.4)] sm:px-12 sm:py-12">
          <BridalLightCopy />
        </div>
      </Container>
    </section>
  );
}

/** Centered bridal text for light backgrounds. */
function BridalLightCopy() {
  return (
    <div className="flex flex-col items-center gap-5">
      <span className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-gold">
        Bridal Collection
      </span>
      <Heading variant="h2" as="h2" className="max-w-xl">
        Made for Your Most Beautiful Moments
      </Heading>
      <Text variant="bodyLg" className="max-w-md text-muted">
        Discover elegant bridal jewellery designed for unforgettable
        celebrations.
      </Text>
      <Link
        href="/category/bridal-jewellery"
        className={buttonVariants("gold", "lg", "group")}
      >
        Explore Bridal
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </Link>
    </div>
  );
}
