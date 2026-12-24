import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Category } from "@/types";

interface CategoryCardProps {
  category: Category;
  className?: string;
  /** Overrides the photo's aspect ratio (default "aspect-square") -- used
   * by the "masonry" category layout to give columns genuinely different
   * heights. */
  aspectClassName?: string;
}

export function CategoryCard({
  category,
  className,
  aspectClassName = "aspect-square",
}: CategoryCardProps) {
  return (
    <Link
      href={`/category/${category.slug}`}
      className={cn(
        "group flex w-full flex-col rounded-2xl transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
        className,
      )}
    >
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-2xl bg-beige shadow-sm ring-1 ring-black/5 transition-all duration-300 group-hover:shadow-lg group-hover:ring-2 group-hover:ring-gold",
          aspectClassName,
        )}
      >
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="(max-width: 640px) 144px, (max-width: 1024px) 176px, 192px"
          loading="lazy"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-primary/0 transition-colors duration-300 group-hover:bg-primary/10"
        />
      </div>
      <div className="mt-3 flex flex-col items-center gap-0.5 text-center">
        <h3 className="font-heading text-base font-semibold text-primary transition-colors group-hover:text-gold">
          {category.name}
        </h3>
        <span className="font-body text-xs text-muted">
          {category.productCount} Products
        </span>
      </div>
    </Link>
  );
}

/** Flush (no rounding/shadow/ring) square photo with a label + arrow below
 * -- used by the "row" category layout, a tighter/more minimal look than
 * the default rounded grid card. */
export function CategoryCardMinimal({
  category,
  className,
}: CategoryCardProps & { className?: string }) {
  return (
    <Link
      href={`/category/${category.slug}`}
      className={cn(
        "group flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
        className,
      )}
    >
      <div className="relative aspect-square w-full overflow-hidden bg-beige">
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="(max-width: 640px) 128px, (max-width: 1024px) 200px, 240px"
          loading="lazy"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="mt-2.5 flex items-center justify-center gap-1.5">
        <span className="font-heading text-sm font-semibold text-primary transition-colors group-hover:text-gold">
          {category.name}
        </span>
        <ArrowRight
          className="h-3.5 w-3.5 text-gold transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}

/** Large tile with the category name overlaid on the photo -- the featured
 * tile in the "spotlight" category layout. */
export function CategorySpotlightCard({
  category,
  className,
}: CategoryCardProps & { className?: string }) {
  return (
    <Link
      href={`/category/${category.slug}`}
      className={cn(
        "group relative flex w-full overflow-hidden rounded-2xl bg-beige shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:shadow-lg hover:ring-2 hover:ring-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
        className,
      )}
    >
      <Image
        src={category.image}
        alt={category.name}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        loading="lazy"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/10 to-transparent"
      />
      <div className="relative mt-auto flex w-full items-center justify-between gap-2 p-5 sm:p-7">
        <h3 className="font-heading text-xl font-semibold text-white sm:text-2xl">
          {category.name}
        </h3>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/90 text-primary transition-colors group-hover:bg-gold group-hover:text-white">
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

/** Circular photo + label, Instagram-story-style -- used by the "circles"
 * category layout. */
export function CategoryCardCircle({
  category,
  className,
}: CategoryCardProps & { className?: string }) {
  return (
    <Link
      href={`/category/${category.slug}`}
      className={cn(
        "group flex flex-col items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
        className,
      )}
    >
      <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-gold via-maroon to-gold p-[2.5px] transition-transform duration-300 group-hover:scale-105 sm:h-24 sm:w-24">
        <span className="relative h-full w-full overflow-hidden rounded-full border-2 border-white bg-beige">
          <Image
            src={category.image}
            alt={category.name}
            fill
            sizes="96px"
            loading="lazy"
            className="object-cover"
          />
        </span>
      </span>
      <span className="max-w-[5.5rem] truncate font-body text-xs font-medium text-primary transition-colors group-hover:text-gold">
        {category.name}
      </span>
    </Link>
  );
}

/** A single settings-menu-style row -- small thumbnail, name, product
 * count, chevron -- used by the "list" category layout. */
export function CategoryCardListRow({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/category/${category.slug}`}
      className="group flex items-center gap-4 border-b border-beige py-3 transition-colors last:border-b-0 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold"
    >
      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-beige">
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="56px"
          loading="lazy"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col">
        <span className="font-heading text-sm font-semibold text-primary transition-colors group-hover:text-gold">
          {category.name}
        </span>
        <span className="font-body text-xs text-muted">
          {category.productCount} Products
        </span>
      </div>
      <ArrowRight
        className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-gold"
        aria-hidden="true"
      />
    </Link>
  );
}

/** Wide rectangular tile with the name overlaid on every photo -- used by
 * the "tiles" category layout (every tile gets the spotlight treatment,
 * not just one). */
export function CategoryCardTile({
  category,
  className,
  aspectClassName = "aspect-[16/10]",
}: CategoryCardProps) {
  return (
    <Link
      href={`/category/${category.slug}`}
      className={cn(
        "group relative flex w-full overflow-hidden rounded-xl bg-beige shadow-sm transition-all duration-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
        aspectClassName,
        className,
      )}
    >
      <Image
        src={category.image}
        alt={category.name}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        loading="lazy"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-primary/75 via-primary/5 to-transparent"
      />
      <div className="relative mt-auto flex w-full items-center justify-between gap-2 p-4">
        <span className="font-heading text-base font-semibold text-white">
          {category.name}
        </span>
        <ArrowRight className="h-4 w-4 text-white/90" aria-hidden="true" />
      </div>
    </Link>
  );
}

/** Tall palace-arch photo with a thin gold outline, name beneath -- used by
 * the "arches" category layout. */
export function CategoryCardArch({ category, className }: CategoryCardProps) {
  return (
    <Link
      href={`/category/${category.slug}`}
      className={cn(
        "group flex flex-col items-center gap-3 rounded-2xl text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
        className,
      )}
    >
      <span className="block w-full rounded-b-2xl rounded-t-[12rem] border border-gold/40 p-1.5 transition-all duration-300 group-hover:border-gold group-hover:shadow-lg sm:p-2">
        <span className="relative block aspect-[3/4] w-full overflow-hidden rounded-b-xl rounded-t-[12rem] bg-beige">
          <Image
            src={category.image}
            alt={category.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 280px"
            loading="lazy"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </span>
      </span>
      <span className="flex flex-col gap-0.5">
        <span className="font-heading text-base font-semibold text-primary transition-colors group-hover:text-gold sm:text-lg">
          {category.name}
        </span>
        <span className="font-body text-xs text-muted">
          {category.productCount} Products
        </span>
      </span>
    </Link>
  );
}

/** Tall panel for the "panels" category layout -- a fixed width inside a
 * swipeable row on small screens, widening on hover/focus from `lg` up. */
export function CategoryCardPanel({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/category/${category.slug}`}
      className="group relative flex h-80 w-[62%] shrink-0 snap-start overflow-hidden rounded-3xl bg-beige shadow-sm transition-all duration-500 ease-out hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold motion-reduce:transition-none sm:h-96 sm:w-[38%] lg:h-[28rem] lg:w-0 lg:min-w-0 lg:shrink lg:grow lg:basis-0 lg:hover:grow-[2.5] lg:focus-visible:grow-[2.5]"
    >
      <Image
        src={category.image}
        alt={category.name}
        fill
        sizes="(max-width: 640px) 62vw, (max-width: 1024px) 38vw, 420px"
        loading="lazy"
        className="object-cover"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 via-50% to-transparent"
      />
      <span className="relative mt-auto flex w-full min-w-0 flex-col gap-1 p-4 text-white lg:p-5">
        <span className="font-heading text-lg font-semibold leading-tight">
          {category.name}
        </span>
        <span className="font-body text-xs text-white/85">
          {category.productCount} Products
        </span>
      </span>
    </Link>
  );
}

/** Portrait photo with a gold-edged name plate over its lower edge -- used
 * by the "plaques" category layout. */
export function CategoryCardPlaque({ category, className }: CategoryCardProps) {
  return (
    <Link
      href={`/category/${category.slug}`}
      className={cn(
        "group flex flex-col items-center rounded-2xl text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
        className,
      )}
    >
      <span className="relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-beige shadow-sm transition-shadow duration-300 group-hover:shadow-xl">
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 280px"
          loading="lazy"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </span>
      <span className="relative -mt-8 block w-[86%] bg-white p-1 shadow-md">
        <span className="flex flex-col gap-0.5 border border-gold px-1.5 py-2.5 transition-colors duration-300 group-hover:bg-gold/10 sm:px-3">
          <span className="font-heading text-sm font-semibold leading-tight text-primary sm:text-base">
            {category.name}
          </span>
          <span className="font-body text-xs text-muted">
            {category.productCount} Products
          </span>
        </span>
      </span>
    </Link>
  );
}
