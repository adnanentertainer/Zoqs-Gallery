"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Check, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { AuthMessage } from "@/components/auth";
import { Heading, Text } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";
import {
  BENEFITS_LAYOUTS,
  BRIDAL_LAYOUTS,
  CATEGORY_LAYOUTS,
  HERO_LAYOUTS,
  PRODUCT_LAYOUTS,
  PROMO_BANNER_LAYOUTS,
  REVIEWS_LAYOUTS,
  SOCIAL_GALLERY_LAYOUTS,
  type BenefitsLayoutId,
  type BridalLayoutId,
  type CategoryLayoutId,
  type HeroLayoutId,
  type LayoutTemplate,
  type LayoutVariantOption,
  type ProductLayoutId,
  type PromoBannerLayoutId,
  type ReviewsLayoutId,
  type SocialGalleryLayoutId,
} from "@/types/layoutTemplate";
import { updateAdminLayoutTemplateAction } from "@/app/admin/layout-template/actions";

interface LayoutTemplateFormProps {
  initialTemplate: LayoutTemplate;
}

const SECTION_KEYS = [
  "hero",
  "promoBanner",
  "categories",
  "products",
  "bridal",
  "benefits",
  "reviews",
  "socialGallery",
] as const satisfies readonly (keyof LayoutTemplate)[];

export function LayoutTemplateForm({
  initialTemplate,
}: LayoutTemplateFormProps) {
  const [selected, setSelected] = useState(initialTemplate);
  const [saved, setSaved] = useState(initialTemplate);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isDirty =
    SECTION_KEYS.some((key) => selected[key] !== saved[key]) ||
    selected.heroShowImageOnMobile !== saved.heroShowImageOnMobile;

  function setSection<Key extends keyof LayoutTemplate>(
    key: Key,
    value: LayoutTemplate[Key],
  ) {
    setSelected((prev) => ({ ...prev, [key]: value }));
    setSuccess(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting || !isDirty) return;
    setIsSubmitting(true);
    setError(null);
    setSuccess(false);

    const result = await updateAdminLayoutTemplateAction(selected);

    setIsSubmitting(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    setSaved(selected);
    setSuccess(true);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-10">
      {error && <AuthMessage variant="error" message={error} />}
      {success && (
        <AuthMessage
          variant="success"
          message="Layout saved -- live on the storefront now."
        />
      )}

      <SectionPicker
        title="Hero Section"
        description="The first thing visitors see at the top of the homepage."
        name="hero-layout"
        options={HERO_LAYOUTS}
        selectedId={selected.hero}
        onSelect={(id) => setSection("hero", id)}
        renderPreview={(id) => <HeroPreview id={id} />}
      >
        <label className="flex items-start gap-2.5 rounded-xl border border-beige bg-white p-4 font-body text-sm text-primary">
          <input
            type="checkbox"
            checked={selected.heroShowImageOnMobile}
            onChange={(event) =>
              setSection("heroShowImageOnMobile", event.target.checked)
            }
            className="mt-0.5 h-4 w-4 accent-gold"
          />
          <span>
            Show hero photo on mobile
            <span className="mt-0.5 block font-body text-xs text-muted">
              Classic Split hides its photo below desktop width by default to
              save scroll height. Enable this to show the full photo there
              too, as an uncropped strip beneath the heading and buttons.
              Other layouts already show their photo on mobile regardless.
            </span>
          </span>
        </label>
      </SectionPicker>

      <SectionPicker
        title="Promo Banner Carousel"
        description="The scrolling promotional strip above the hero (e.g. a sale announcement)."
        name="promo-banner-layout"
        options={PROMO_BANNER_LAYOUTS}
        selectedId={selected.promoBanner}
        onSelect={(id) => setSection("promoBanner", id)}
        renderPreview={(id) => <PromoBannerPreview id={id} />}
      />

      <SectionPicker
        title="Shop By Category Section"
        description="How category tiles are arranged beneath the hero."
        name="category-layout"
        options={CATEGORY_LAYOUTS}
        selectedId={selected.categories}
        onSelect={(id) => setSection("categories", id)}
        renderPreview={(id) => <CategoryPreview id={id} />}
      />

      <SectionPicker
        title="Product Sections"
        description="Applies to every product row -- Wedding Picks, New Arrivals, Best Sellers."
        name="product-layout"
        options={PRODUCT_LAYOUTS}
        selectedId={selected.products}
        onSelect={(id) => setSection("products", id)}
        renderPreview={(id) => <ProductPreview id={id} />}
      />

      <SectionPicker
        title="Bridal Collection Banner"
        description="The dark banner promoting the bridal collection."
        name="bridal-layout"
        options={BRIDAL_LAYOUTS}
        selectedId={selected.bridal}
        onSelect={(id) => setSection("bridal", id)}
        renderPreview={(id) => <BridalPreview id={id} />}
      />

      <SectionPicker
        title="Benefits Strip"
        description="Delivery / COD / quality trust badges."
        name="benefits-layout"
        options={BENEFITS_LAYOUTS}
        selectedId={selected.benefits}
        onSelect={(id) => setSection("benefits", id)}
        renderPreview={(id) => <BenefitsPreview id={id} />}
      />

      <SectionPicker
        title="Customer Reviews"
        description="How testimonial cards are arranged."
        name="reviews-layout"
        options={REVIEWS_LAYOUTS}
        selectedId={selected.reviews}
        onSelect={(id) => setSection("reviews", id)}
        renderPreview={(id) => <ReviewsPreview id={id} />}
      />

      <SectionPicker
        title="Follow Our Style (Instagram)"
        description="How Instagram photo tiles are arranged."
        name="social-gallery-layout"
        options={SOCIAL_GALLERY_LAYOUTS}
        selectedId={selected.socialGallery}
        onSelect={(id) => setSection("socialGallery", id)}
        renderPreview={(id) => <SocialGalleryPreview id={id} />}
      />

      <div className="flex items-center gap-3 border-t border-beige pt-5">
        <Button
          type="submit"
          variant="gold"
          size="lg"
          className="w-fit"
          isLoading={isSubmitting}
          disabled={!isDirty}
        >
          {isDirty ? "Save & Apply Layout" : "Layout Saved"}
        </Button>
        {isDirty && (
          <span className="font-body text-xs text-muted">
            Not applied yet -- pick is just a preview until you save.
          </span>
        )}
      </div>
    </form>
  );
}

function SectionPicker<Id extends string>({
  title,
  description,
  name,
  options,
  selectedId,
  onSelect,
  renderPreview,
  children,
}: {
  title: string;
  description: string;
  name: string;
  options: LayoutVariantOption<Id>[];
  selectedId: Id;
  onSelect: (id: Id) => void;
  renderPreview: (id: Id) => ReactNode;
  /** Extra controls (e.g. a checkbox) shown below the variant grid, scoped
   * to this section only. */
  children?: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4">
      <div>
        <Heading variant="h3" as="h2">
          {title}
        </Heading>
        <Text variant="bodySm" className="mt-1 text-muted">
          {description}
        </Text>
      </div>
      <div
        role="radiogroup"
        aria-label={title}
        className={cn(
          "grid grid-cols-1 gap-5 sm:grid-cols-2",
          options.length === 3 && "lg:grid-cols-3",
          options.length >= 4 && "lg:grid-cols-4",
        )}
      >
        {options.map((layout) => (
          <VariantCard
            key={layout.id}
            layout={layout}
            isSelected={selectedId === layout.id}
            onSelect={() => onSelect(layout.id)}
            name={name}
            preview={renderPreview(layout.id)}
          />
        ))}
      </div>
      {children}
    </section>
  );
}

function VariantCard<Id extends string>({
  layout,
  isSelected,
  onSelect,
  name,
  preview,
}: {
  layout: LayoutVariantOption<Id>;
  isSelected: boolean;
  onSelect: () => void;
  name: string;
  preview: ReactNode;
}) {
  return (
    <label
      className={cn(
        "group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-200",
        isSelected
          ? "border-gold shadow-lg ring-2 ring-gold"
          : "border-beige hover:border-gold/50 hover:shadow-md",
      )}
    >
      <input
        type="radio"
        name={name}
        value={layout.id}
        checked={isSelected}
        onChange={onSelect}
        className="sr-only"
      />

      <div className="relative p-3 pb-0">
        {preview}
        <span
          className={cn(
            "absolute right-5 top-5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors",
            isSelected
              ? "border-gold bg-gold text-white"
              : "border-beige bg-white text-transparent",
          )}
          aria-hidden="true"
        >
          <Check className="h-3 w-3" strokeWidth={3} />
        </span>
      </div>

      <div className="flex flex-col gap-0.5 px-4 py-3">
        <span className="font-heading text-[15px] font-semibold text-primary">
          {layout.name}
        </span>
        <span className="font-body text-xs leading-relaxed text-muted">
          {layout.description}
        </span>
      </div>

      <div className="flex items-start gap-1.5 border-t border-beige px-4 py-2.5">
        <ImageIcon
          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span className="font-body text-[11px] leading-relaxed text-muted">
          {layout.spec}
        </span>
      </div>
    </label>
  );
}

/** Small illustrative sketches of each variant's shape -- not live data, just
 * abstract blocks so the admin can tell the layouts apart at a glance. Use
 * theme-aware utility classes (bg-beige/bg-gold/bg-primary) so the preview
 * always matches whatever color theme happens to be active. */
function HeroPreview({ id }: { id: HeroLayoutId }) {
  if (id === "cameo") {
    return (
      <div className="flex aspect-[16/11] w-full items-center gap-4 rounded-xl bg-primary p-3">
        <div className="ml-4 aspect-[4/5] h-4/5 rounded-[50%] border-2 border-gold p-1">
          <div className="h-full w-full rounded-[50%] bg-white/30" />
        </div>
        <div className="flex flex-1 flex-col gap-1.5">
          <div className="h-1.5 w-10 rounded-full bg-gold" />
          <div className="h-2 w-16 rounded-full bg-white/90" />
          <div className="mt-1 h-3.5 w-12 rounded-full bg-gold" />
        </div>
      </div>
    );
  }

  if (id === "collage") {
    return (
      <div className="flex aspect-[16/11] w-full items-center gap-3 rounded-xl bg-secondary p-3">
        <div className="flex flex-1 flex-col gap-1.5">
          <div className="h-1.5 w-10 rounded-full bg-gold" />
          <div className="h-2 w-16 rounded-full bg-primary/70" />
          <div className="mt-1 h-3.5 w-12 rounded-full bg-gold" />
        </div>
        <div className="grid h-4/5 w-1/2 grid-cols-[3fr_2fr] grid-rows-2 gap-1.5">
          <div className="row-span-2 rounded-md rounded-br-3xl rounded-tl-3xl bg-gold/40" />
          <div className="rounded-md rounded-tr-3xl bg-beige" />
          <div className="rounded-md rounded-br-3xl bg-gold/20" />
        </div>
      </div>
    );
  }

  if (id === "arch") {
    return (
      <div className="flex aspect-[16/11] w-full items-center gap-3 rounded-xl bg-secondary p-3">
        <div className="flex flex-1 flex-col gap-1.5">
          <div className="h-1.5 w-10 rounded-full bg-gold" />
          <div className="h-2 w-16 rounded-full bg-primary/70" />
          <div className="mt-1 h-3.5 w-12 rounded-full bg-gold" />
        </div>
        <div className="mr-6 aspect-[3/4] h-full rounded-b-md rounded-t-full border border-gold p-1">
          <div className="h-full w-full rounded-b-sm rounded-t-full bg-gold/30" />
        </div>
      </div>
    );
  }

  if (id === "triptych") {
    return (
      <div className="flex aspect-[16/11] w-full flex-col items-center justify-between gap-2 overflow-hidden rounded-xl bg-secondary p-3 pb-0">
        <div className="flex flex-col items-center gap-1.5">
          <div className="h-2 w-24 rounded-full bg-primary/70" />
          <div className="h-3 w-12 rounded-full bg-gold" />
        </div>
        <div className="flex h-3/5 items-end gap-2">
          <div className="h-3/4 w-10 rounded-t-full bg-beige ring-1 ring-gold/40" />
          <div className="h-full w-10 rounded-t-full bg-gold/40 ring-1 ring-gold" />
          <div className="h-3/4 w-10 rounded-t-full bg-beige ring-1 ring-gold/40" />
        </div>
      </div>
    );
  }

  if (id === "centered") {
    return (
      <div className="flex aspect-[16/11] w-full flex-col items-center justify-center gap-2 rounded-xl bg-secondary p-4">
        <div className="h-2 w-20 rounded-full bg-primary/70" />
        <div className="h-1.5 w-28 rounded-full bg-muted/50" />
        <div className="h-4 w-14 rounded-full bg-gold" />
        <div className="mt-2 h-10 w-full rounded-lg bg-beige" />
      </div>
    );
  }

  if (id === "editorial") {
    return (
      <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl bg-beige">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/20 to-transparent" />
        <div className="absolute bottom-3 left-3 flex flex-col gap-1.5">
          <div className="h-2 w-16 rounded-full bg-white/90" />
          <div className="h-2 w-12 rounded-full bg-white/70" />
          <div className="mt-1 h-3.5 w-10 rounded-full border border-white/80" />
        </div>
      </div>
    );
  }

  if (id === "minimal") {
    return (
      <div className="flex aspect-[16/11] w-full flex-col items-center justify-center gap-2 rounded-xl bg-secondary p-4">
        <div className="h-1 w-8 rounded-full bg-gold" />
        <div className="h-2.5 w-24 rounded-full bg-primary/70" />
        <div className="h-2.5 w-20 rounded-full bg-primary/70" />
        <div className="h-1.5 w-16 rounded-full bg-muted/40" />
        <div className="mt-1.5 h-4 w-14 rounded-full bg-gold" />
      </div>
    );
  }

  if (id === "panel") {
    return (
      <div className="flex aspect-[16/11] w-full overflow-hidden rounded-xl bg-secondary">
        <div className="flex flex-1 flex-col justify-center gap-1.5 p-3">
          <div className="h-1.5 w-10 rounded-full bg-gold" />
          <div className="h-2 w-16 rounded-full bg-primary/70" />
          <div className="h-1.5 w-14 rounded-full bg-muted/50" />
          <div className="mt-1 h-3.5 w-10 rounded-full bg-gold" />
        </div>
        <div className="h-full w-[45%] bg-beige" />
      </div>
    );
  }

  if (id === "badge") {
    return (
      <div className="relative flex aspect-[16/11] w-full items-end overflow-hidden rounded-xl bg-beige p-2.5">
        <div className="flex w-3/5 flex-col gap-1 rounded-lg bg-white p-2 shadow-md">
          <div className="h-1 w-8 rounded-full bg-gold" />
          <div className="h-1.5 w-16 rounded-full bg-primary/70" />
          <div className="mt-0.5 h-3 w-10 rounded-full bg-gold" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex aspect-[16/11] w-full items-center gap-3 rounded-xl bg-secondary p-3">
      <div className="flex flex-1 flex-col gap-1.5">
        <div className="h-1.5 w-10 rounded-full bg-gold" />
        <div className="h-2 w-16 rounded-full bg-primary/70" />
        <div className="h-1.5 w-14 rounded-full bg-muted/50" />
        <div className="mt-1 h-3.5 w-10 rounded-full bg-gold" />
      </div>
      <div className="aspect-[4/5] h-full rounded-lg bg-beige" />
    </div>
  );
}

function PromoBannerPreview({ id }: { id: PromoBannerLayoutId }) {
  if (id === "cameo") {
    return (
      <div className="flex aspect-[16/6] w-full items-center gap-3 rounded-xl border border-gold/40 bg-beige p-3">
        <div className="flex flex-1 flex-col gap-1.5">
          <div className="h-1.5 w-10 rounded-full bg-gold" />
          <div className="h-2 w-16 rounded-full bg-primary/70" />
          <div className="mt-1 h-3.5 w-12 rounded-full bg-gold" />
        </div>
        <div className="mr-6 aspect-[4/5] h-full rounded-[50%] border border-gold p-1">
          <div className="h-full w-full rounded-[50%] bg-gold/40" />
        </div>
      </div>
    );
  }

  if (id === "glass") {
    return (
      <div className="flex aspect-[16/6] w-full items-center rounded-xl bg-gradient-to-br from-gold/50 to-beige p-3">
        <div className="flex h-full w-1/2 flex-col justify-center gap-1.5 rounded-lg border border-white/50 bg-primary/75 pl-3">
          <div className="h-1.5 w-10 rounded-full bg-gold" />
          <div className="h-2 w-16 rounded-full bg-white/90" />
          <div className="mt-1 h-3.5 w-12 rounded-full bg-gold" />
        </div>
      </div>
    );
  }

  if (id === "arch") {
    return (
      <div className="flex aspect-[16/6] w-full items-end gap-3 overflow-hidden rounded-xl bg-primary px-3 pt-2">
        <div className="flex flex-1 flex-col gap-1.5 self-center">
          <div className="h-1.5 w-10 rounded-full bg-gold" />
          <div className="h-2 w-16 rounded-full bg-white/90" />
          <div className="mt-1 h-3.5 w-12 rounded-full bg-gold" />
        </div>
        <div className="mr-6 h-full w-14 rounded-t-full border border-b-0 border-white/40 p-1 pb-0">
          <div className="h-full w-full rounded-t-full bg-white/20" />
        </div>
      </div>
    );
  }

  if (id === "voucher") {
    return (
      <div className="flex aspect-[16/6] w-full rounded-xl bg-primary p-3">
        <div className="flex w-full overflow-hidden rounded-lg bg-secondary">
          <div className="w-1/3 bg-gold/50" />
          <div className="flex flex-1 flex-col justify-center gap-1 border-l-2 border-dashed border-gold/60 pl-3">
            <div className="h-1.5 w-10 rounded-full bg-gold" />
          <div className="h-2 w-16 rounded-full bg-primary/70" />
          <div className="mt-1 h-3.5 w-12 rounded-full bg-gold" />
          </div>
        </div>
      </div>
    );
  }

  if (id === "splitReverse") {
    return (
      <div className="flex aspect-[16/6] w-full items-center gap-3 rounded-xl bg-primary p-3">
        <div className="h-full aspect-square shrink-0 rounded-full bg-white/10" />
        <div className="flex flex-1 flex-col items-end gap-1.5 text-right">
          <div className="h-1.5 w-10 rounded-full bg-gold" />
          <div className="h-2 w-20 rounded-full bg-white/90" />
          <div className="mt-1 h-3.5 w-14 rounded-full bg-gold" />
        </div>
      </div>
    );
  }

  if (id === "fullBleed") {
    return (
      <div className="relative aspect-[16/6] w-full overflow-hidden rounded-xl bg-beige">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/40 to-transparent" />
        <div className="absolute inset-y-0 left-3 flex flex-col justify-center gap-1.5">
          <div className="h-1.5 w-10 rounded-full bg-gold" />
          <div className="h-2 w-20 rounded-full bg-white/90" />
          <div className="mt-1 h-3.5 w-14 rounded-full bg-gold" />
        </div>
      </div>
    );
  }

  if (id === "panel") {
    return (
      <div className="flex aspect-[16/6] w-full overflow-hidden rounded-xl bg-primary">
        <div className="h-full w-[42%] bg-white/10" />
        <div className="flex flex-1 flex-col justify-center gap-1.5 p-3">
          <div className="h-1.5 w-10 rounded-full bg-gold" />
          <div className="h-2 w-16 rounded-full bg-white/90" />
          <div className="mt-1 h-3.5 w-10 rounded-full bg-gold" />
        </div>
      </div>
    );
  }

  if (id === "badge") {
    return (
      <div className="relative flex aspect-[16/6] w-full items-end overflow-hidden rounded-xl bg-beige p-2.5">
        <div className="flex w-3/5 flex-col gap-1 rounded-lg bg-white p-2 shadow-md">
          <div className="h-1 w-8 rounded-full bg-gold" />
          <div className="h-1.5 w-16 rounded-full bg-primary/70" />
          <div className="mt-0.5 h-3 w-10 rounded-full bg-gold" />
        </div>
      </div>
    );
  }

  if (id === "centered") {
    return (
      <div className="flex aspect-[16/6] w-full flex-col items-center justify-center gap-1.5 rounded-xl bg-primary p-3">
        <div className="h-1.5 w-10 rounded-full bg-gold" />
        <div className="h-2 w-24 rounded-full bg-white/90" />
        <div className="mt-1 h-3.5 w-14 rounded-full bg-gold" />
      </div>
    );
  }

  if (id === "ticker") {
    return (
      <div className="flex aspect-[16/6] w-full items-center justify-between gap-2 rounded-xl bg-primary px-4">
        <div className="h-2 w-24 rounded-full bg-white/90" />
        <div className="h-3.5 w-12 shrink-0 rounded-full border border-gold" />
      </div>
    );
  }

  if (id === "stacked") {
    return (
      <div className="flex aspect-[16/6] w-full flex-col overflow-hidden rounded-xl bg-primary">
        <div className="h-1/2 w-full bg-white/10" />
        <div className="flex flex-1 flex-col items-center justify-center gap-1">
          <div className="h-1.5 w-16 rounded-full bg-white/90" />
          <div className="h-2.5 w-10 rounded-full bg-gold" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex aspect-[16/6] w-full items-center gap-3 rounded-xl bg-primary p-3">
      <div className="flex flex-1 flex-col gap-1.5">
        <div className="h-1.5 w-10 rounded-full bg-gold" />
        <div className="h-2 w-20 rounded-full bg-white/90" />
        <div className="mt-1 h-3.5 w-14 rounded-full bg-gold" />
      </div>
      <div className="h-full aspect-square shrink-0 rounded-full bg-white/10" />
    </div>
  );
}

function CategoryPreview({ id }: { id: CategoryLayoutId }) {
  if (id === "panels") {
    return (
      <div className="flex aspect-[16/8] w-full gap-1.5 rounded-xl bg-secondary p-3">
        <div className="flex-1 rounded-lg bg-beige" />
        <div className="flex-[2.5] rounded-lg bg-gold/40" />
        <div className="flex-1 rounded-lg bg-beige" />
        <div className="flex-1 rounded-lg bg-gold/20" />
        <div className="flex-1 rounded-lg bg-beige" />
      </div>
    );
  }

  if (id === "plaques") {
    return (
      <div className="flex aspect-[16/8] w-full gap-2.5 rounded-xl bg-secondary p-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="flex min-w-0 flex-1 flex-col items-center">
            <div className="w-full flex-1 rounded-md bg-beige" />
            <div className="-mt-2 h-4 w-4/5 border border-gold bg-white" />
          </div>
        ))}
      </div>
    );
  }

  if (id === "arches") {
    return (
      <div className="flex aspect-[16/8] w-full items-center justify-center gap-3 rounded-xl bg-secondary p-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-full min-w-0 max-w-10 flex-1 rounded-b-md rounded-t-full border border-gold/60 p-0.5"
          >
            <div className="h-full w-full rounded-b-sm rounded-t-full bg-beige" />
          </div>
        ))}
      </div>
    );
  }

  if (id === "bento") {
    return (
      <div className="grid aspect-[16/8] w-full grid-cols-4 grid-rows-2 gap-1.5 rounded-xl bg-secondary p-3">
        <div className="col-span-2 row-span-2 rounded-md bg-gold/40" />
        <div className="rounded-md bg-beige" />
        <div className="rounded-md bg-beige" />
        <div className="col-span-2 rounded-md bg-gold/20" />
      </div>
    );
  }

  if (id === "row") {
    return (
      <div className="flex aspect-[16/8] w-full gap-2 rounded-xl bg-secondary p-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="flex flex-1 flex-col gap-1">
            <div className="aspect-square w-full bg-beige" />
            <div className="h-1 w-full rounded-full bg-muted/40" />
          </div>
        ))}
      </div>
    );
  }

  if (id === "spotlight") {
    return (
      <div className="flex aspect-[16/8] w-full gap-2 rounded-xl bg-secondary p-3">
        <div className="h-full w-1/2 rounded-lg bg-gold/40" />
        <div className="grid h-full w-1/2 grid-cols-2 gap-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="rounded-md bg-beige" />
          ))}
        </div>
      </div>
    );
  }

  if (id === "circles") {
    return (
      <div className="flex aspect-[16/8] w-full items-start justify-around gap-2 rounded-xl bg-secondary p-3">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="flex flex-col items-center gap-1">
            <div className="h-8 w-8 rounded-full bg-gold/40 ring-2 ring-white" />
            <div className="h-1 w-6 rounded-full bg-muted/40" />
          </div>
        ))}
      </div>
    );
  }

  if (id === "list") {
    return (
      <div className="flex aspect-[16/8] w-full flex-col justify-center gap-2 rounded-xl border border-beige bg-white p-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="flex items-center gap-2">
            <div className="h-5 w-5 shrink-0 rounded-md bg-beige" />
            <div className="h-1 flex-1 rounded-full bg-muted/40" />
          </div>
        ))}
      </div>
    );
  }

  if (id === "tiles") {
    return (
      <div className="grid aspect-[16/8] w-full grid-cols-3 gap-2 rounded-xl bg-secondary p-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="relative flex items-end rounded-lg bg-gold/30 p-1"
          >
            <div className="h-1 w-6 rounded-full bg-white/90" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid aspect-[16/8] w-full grid-cols-4 gap-2 rounded-xl bg-secondary p-3">
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="rounded-xl bg-beige ring-1 ring-black/5" />
      ))}
    </div>
  );
}

function ProductPreview({ id }: { id: ProductLayoutId }) {
  if (id === "velvet") {
    return (
      <div className="flex aspect-[16/9] w-full rounded-xl bg-secondary p-3">
        <div className="flex w-full gap-2 overflow-hidden rounded-lg bg-primary p-2.5">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="flex w-[30%] shrink-0 flex-col gap-1 rounded-md bg-white p-1"
            >
              <div className="w-full flex-1 rounded-sm bg-beige" />
              <div className="h-1 w-3/4 rounded-full bg-muted/40" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === "centrepiece") {
    return (
      <div className="grid aspect-[16/9] w-full grid-cols-4 grid-rows-2 gap-2 rounded-xl bg-secondary p-3">
        <div className="col-span-2 col-start-2 row-span-2 row-start-1 rounded-lg border border-gold bg-gold/30" />
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="rounded-md bg-beige" />
        ))}
      </div>
    );
  }

  if (id === "lookbook") {
    return (
      <div className="grid aspect-[16/9] w-full grid-cols-4 gap-2 rounded-xl bg-secondary p-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="flex flex-col justify-end gap-1 rounded-lg bg-gradient-to-t from-primary/80 to-beige p-1.5"
          >
            <div className="h-1 w-3/4 rounded-full bg-white/90" />
            <div className="h-1 w-1/2 rounded-full bg-white/60" />
          </div>
        ))}
      </div>
    );
  }

  if (id === "jewelBox") {
    return (
      <div className="flex aspect-[16/9] w-full rounded-xl bg-secondary p-3">
        <div className="flex w-full gap-2 overflow-hidden rounded-lg border border-gold bg-white p-2">
          <div className="w-2/5 shrink-0 rounded-md bg-gold/40" />
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="flex w-1/4 shrink-0 flex-col justify-center gap-1"
            >
              <div className="aspect-[3/4] w-full rounded-md bg-beige" />
              <div className="h-1 w-3/4 rounded-full bg-muted/40" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === "carousel") {
    return (
      <div className="flex aspect-[16/9] w-full gap-2 overflow-hidden rounded-xl bg-secondary p-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className={cn(
              "flex shrink-0 flex-col gap-1",
              index === 3 ? "w-6 opacity-40" : "w-1/4",
            )}
          >
            <div className="aspect-square w-full rounded-lg bg-beige" />
            <div className="h-1 w-3/4 rounded-full bg-muted/40" />
          </div>
        ))}
      </div>
    );
  }

  if (id === "featured") {
    return (
      <div className="grid aspect-[16/9] w-full grid-cols-4 gap-2 rounded-xl bg-secondary p-3">
        <div className="col-span-2 flex flex-col gap-1">
          <div className="aspect-square w-full rounded-lg bg-gold/30" />
          <div className="h-1 w-3/4 rounded-full bg-muted/40" />
        </div>
        {Array.from({ length: 2 }).map((_, index) => (
          <div key={index} className="flex flex-col gap-1">
            <div className="aspect-square w-full rounded-lg bg-beige" />
            <div className="h-1 w-3/4 rounded-full bg-muted/40" />
          </div>
        ))}
      </div>
    );
  }

  if (id === "compact") {
    return (
      <div className="grid aspect-[16/9] w-full grid-cols-6 gap-1.5 rounded-xl bg-secondary p-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="flex flex-col gap-1">
            <div className="aspect-square w-full rounded-md bg-beige" />
            <div className="h-1 w-3/4 rounded-full bg-muted/40" />
          </div>
        ))}
      </div>
    );
  }

  if (id === "duo") {
    return (
      <div className="grid aspect-[16/9] w-full grid-cols-4 gap-2 rounded-xl bg-secondary p-3">
        {Array.from({ length: 2 }).map((_, index) => (
          <div key={index} className="col-span-2 flex flex-col gap-1">
            <div className="aspect-square w-full rounded-lg bg-gold/30" />
            <div className="h-1 w-3/4 rounded-full bg-muted/40" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid aspect-[16/9] w-full grid-cols-4 gap-2 rounded-xl bg-secondary p-3">
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="flex flex-col gap-1">
          <div className="aspect-square w-full rounded-lg bg-beige" />
          <div className="h-1 w-3/4 rounded-full bg-muted/40" />
        </div>
      ))}
    </div>
  );
}

function BridalPreview({ id }: { id: BridalLayoutId }) {
  if (id === "medallion") {
    return (
      <div className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-2 rounded-xl bg-secondary p-3">
        <div className="aspect-square h-1/2 rounded-full border-2 border-gold p-1">
          <div className="h-full w-full rounded-full bg-gold/40" />
        </div>
        <div className="h-2 w-20 rounded-full bg-primary/70" />
        <div className="h-3 w-12 rounded-full bg-gold" />
      </div>
    );
  }

  if (id === "cinema") {
    return (
      <div className="flex aspect-[16/9] w-full flex-col items-center overflow-hidden rounded-xl bg-secondary pb-3">
        <div className="w-full flex-1 bg-gold/40" />
        <div className="-mt-4 flex w-3/5 flex-col items-center gap-1.5 rounded-md border-t-2 border-gold bg-white p-2.5 shadow-md">
          <div className="h-2 w-16 rounded-full bg-primary/70" />
          <div className="h-3 w-12 rounded-full bg-gold" />
        </div>
      </div>
    );
  }

  if (id === "arch") {
    return (
      <div className="flex aspect-[16/9] w-full items-center gap-3 rounded-xl bg-primary p-3">
        <div className="flex flex-1 flex-col gap-1.5">
          <div className="h-1.5 w-10 rounded-full bg-gold" />
          <div className="h-2 w-16 rounded-full bg-white/90" />
          <div className="mt-1 h-3.5 w-12 rounded-full bg-gold" />
        </div>
        <div className="mr-6 aspect-[3/4] h-full rounded-b-md rounded-t-full border border-gold p-1">
          <div className="h-full w-full rounded-b-sm rounded-t-full bg-white/20" />
        </div>
      </div>
    );
  }

  if (id === "invitation") {
    return (
      <div className="flex aspect-[16/9] w-full items-center justify-center rounded-xl bg-primary p-3">
        <div className="h-full w-3/5 bg-secondary p-1.5">
          <div className="flex h-full w-full flex-col items-center justify-center gap-1 border border-gold">
            <div className="h-1.5 w-10 rounded-full bg-gold" />
          <div className="h-2 w-16 rounded-full bg-primary/70" />
          <div className="mt-1 h-3.5 w-12 rounded-full bg-gold" />
          </div>
        </div>
      </div>
    );
  }

  if (id === "editorial") {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-primary">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/60 to-transparent" />
        <div className="absolute inset-y-0 left-3 flex flex-col justify-center gap-1.5">
          <div className="h-1.5 w-10 rounded-full bg-gold" />
          <div className="h-2 w-20 rounded-full bg-white/90" />
          <div className="mt-1 h-3.5 w-14 rounded-full bg-gold" />
        </div>
      </div>
    );
  }

  if (id === "quote") {
    return (
      <div className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-1.5 rounded-xl bg-primary p-4">
        <div className="h-1 w-8 rounded-full bg-gold" />
        <div className="h-2 w-28 rounded-full bg-white/90" />
        <div className="h-2 w-20 rounded-full bg-white/90" />
        <div className="mt-1 h-3.5 w-14 rounded-full bg-gold" />
      </div>
    );
  }

  if (id === "side") {
    return (
      <div className="flex aspect-[16/9] w-full overflow-hidden rounded-xl bg-primary">
        <div className="flex flex-1 flex-col justify-center gap-1.5 p-3">
          <div className="h-1.5 w-10 rounded-full bg-gold" />
          <div className="h-2 w-16 rounded-full bg-white/90" />
          <div className="mt-1 h-3.5 w-14 rounded-full bg-gold" />
        </div>
        <div className="h-full w-[45%] bg-white/10" />
      </div>
    );
  }

  if (id === "banner") {
    return (
      <div className="flex aspect-[16/9] w-full items-center justify-between gap-2 rounded-xl bg-primary p-3">
        <div className="flex flex-col gap-1.5">
          <div className="h-1.5 w-8 rounded-full bg-gold" />
          <div className="h-2 w-20 rounded-full bg-white/90" />
        </div>
        <div className="h-3.5 w-12 shrink-0 rounded-full bg-gold" />
      </div>
    );
  }

  return (
    <div className="flex aspect-[16/9] w-full items-center gap-3 rounded-xl bg-primary p-3">
      <div className="aspect-[4/5] h-full rounded-lg bg-white/10" />
      <div className="flex flex-1 flex-col gap-1.5">
        <div className="h-1.5 w-10 rounded-full bg-gold" />
        <div className="h-2 w-16 rounded-full bg-white/90" />
        <div className="mt-1 h-3.5 w-14 rounded-full bg-gold" />
      </div>
    </div>
  );
}

function BenefitsPreview({ id }: { id: BenefitsLayoutId }) {
  if (id === "velvet") {
    return (
      <div className="flex aspect-[16/7] w-full rounded-xl bg-secondary p-3">
        <div className="grid w-full grid-cols-4 divide-x divide-gold/60 rounded-lg bg-primary">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center gap-1.5"
            >
              <div className="h-5 w-5 rounded-full border border-gold bg-white/20" />
              <div className="h-1 w-8 rounded-full bg-white/70" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === "tags") {
    return (
      <div className="flex aspect-[16/7] w-full gap-2.5 rounded-xl bg-beige p-3 pt-0">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="flex min-w-0 flex-1 flex-col items-center">
            <div className="h-3 w-px bg-gold" />
            <div className="flex w-full flex-1 flex-col items-center gap-1.5 rounded-b-md bg-white pt-1.5 [clip-path:polygon(25%_0,75%_0,100%_25%,100%_100%,0_100%,0_25%)]">
              <div className="h-2 w-2 rounded-full border-2 border-gold" />
              <div className="mt-1 h-4 w-4 rounded-full bg-gold/40" />
              <div className="h-1 w-1/2 rounded-full bg-muted/40" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (id === "medallions") {
    return (
      <div className="relative flex aspect-[16/7] w-full items-center justify-around rounded-xl bg-secondary p-3">
        <div className="absolute inset-x-8 top-1/2 h-px bg-gold/50" />
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="relative h-9 w-9 rounded-full border border-gold bg-secondary p-1"
          >
            <div className="h-full w-full rounded-full bg-gold" />
          </div>
        ))}
      </div>
    );
  }

  if (id === "framed") {
    return (
      <div className="flex aspect-[16/7] w-full rounded-xl bg-secondary p-3">
        <div className="grid w-full grid-cols-4 divide-x divide-gold/40 rounded-lg border border-gold bg-white">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center gap-1.5"
            >
              <div className="h-4 w-4 rounded-full bg-gold/40" />
              <div className="h-1 w-8 rounded-full bg-muted/40" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === "cards") {
    return (
      <div className="grid aspect-[16/7] w-full grid-cols-4 gap-2 rounded-xl bg-secondary p-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center gap-1 rounded-lg border border-beige bg-white"
          >
            <div className="h-4 w-4 rounded-full bg-gold/30" />
            <div className="h-1 w-8 rounded-full bg-muted/40" />
          </div>
        ))}
      </div>
    );
  }

  if (id === "steps") {
    return (
      <div className="grid aspect-[16/7] w-full grid-cols-4 gap-2 rounded-xl bg-secondary p-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="flex flex-col gap-1">
            <span className="font-heading text-sm font-semibold text-gold/40">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="h-1 w-8 rounded-full bg-muted/40" />
          </div>
        ))}
      </div>
    );
  }

  if (id === "ticker") {
    return (
      <div className="flex aspect-[16/7] w-full flex-wrap items-center justify-center gap-3 rounded-xl bg-secondary p-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="flex items-center gap-1">
            <div className="h-2.5 w-2.5 rounded-full bg-gold/40" />
            <div className="h-1 w-8 rounded-full bg-muted/40" />
          </div>
        ))}
      </div>
    );
  }

  if (id === "banner") {
    return (
      <div className="grid aspect-[16/7] w-full grid-cols-4 gap-2 rounded-xl bg-primary p-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="flex flex-col items-center gap-1">
            <div className="h-5 w-5 rounded-full bg-white/10" />
            <div className="h-1 w-8 rounded-full bg-white/40" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex aspect-[16/7] w-full items-center justify-between gap-2 rounded-xl bg-secondary p-3">
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="flex items-center gap-1.5">
          <div className="h-5 w-5 shrink-0 rounded-full bg-gold/30" />
          <div className="h-1 w-8 rounded-full bg-muted/40" />
        </div>
      ))}
    </div>
  );
}

function ReviewsPreview({ id }: { id: ReviewsLayoutId }) {
  if (id === "notes") {
    return (
      <div className="grid aspect-[16/9] w-full grid-cols-3 gap-2 rounded-xl border border-beige bg-white p-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="bg-secondary p-1 shadow-sm">
            <div className="flex h-full flex-col items-center justify-center gap-1.5 border border-gold/70">
              <div className="h-2 w-2 rounded-full bg-gold" />
              <div className="h-1 w-3/4 rounded-full bg-muted/40" />
              <div className="h-1 w-1/2 rounded-full bg-muted/40" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (id === "summary") {
    return (
      <div className="flex aspect-[16/9] w-full gap-2 rounded-xl border border-beige bg-white p-3">
        <div className="flex w-1/3 flex-col items-center justify-center gap-1.5 rounded-lg bg-primary">
          <div className="h-5 w-8 rounded-sm bg-white/90" />
          <div className="h-1.5 w-10 rounded-full bg-gold" />
        </div>
        <div className="grid flex-1 grid-cols-2 gap-1.5">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="rounded-md border border-beige bg-secondary" />
          ))}
        </div>
      </div>
    );
  }

  if (id === "velvet") {
    return (
      <div className="flex aspect-[16/9] w-full rounded-xl bg-secondary p-3">
        <div className="grid w-full grid-cols-3 gap-2 rounded-lg bg-primary p-2.5">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="flex flex-col gap-1.5 rounded-md border border-white/20 bg-white/10 p-2"
            >
              <div className="h-1.5 w-3/4 rounded-full bg-gold" />
              <div className="h-1 w-full rounded-full bg-white/60" />
              <div className="h-1 w-1/2 rounded-full bg-white/60" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === "bubbles") {
    return (
      <div className="grid aspect-[16/9] w-full grid-cols-3 gap-2 rounded-xl border border-beige bg-white p-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="flex flex-col gap-2">
            <div className="flex-1 rounded-xl bg-beige p-2">
              <div className="h-1 w-full rounded-full bg-muted/40" />
              <div className="mt-1 h-1 w-1/2 rounded-full bg-muted/40" />
            </div>
            <div className="flex items-center gap-1.5">
              <div className="h-4 w-4 rounded-full bg-gold" />
              <div className="h-1 w-6 rounded-full bg-muted/40" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (id === "carousel") {
    return (
      <div className="flex aspect-[16/9] w-full gap-2 overflow-hidden rounded-xl bg-secondary p-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className={cn(
              "shrink-0 rounded-lg border border-beige bg-white p-2",
              index === 2 ? "w-6 opacity-40" : "w-1/3",
            )}
          >
            <div className="h-1 w-3/4 rounded-full bg-muted/40" />
            <div className="mt-1 h-1 w-full rounded-full bg-muted/30" />
            <div className="mt-1 h-1 w-1/2 rounded-full bg-muted/30" />
          </div>
        ))}
      </div>
    );
  }

  if (id === "spotlight") {
    return (
      <div className="flex aspect-[16/9] w-full gap-2 rounded-xl bg-secondary p-3">
        <div className="flex-[2] rounded-lg border border-beige bg-white p-2.5">
          <div className="h-1.5 w-3/4 rounded-full bg-muted/40" />
          <div className="mt-1.5 h-1.5 w-full rounded-full bg-muted/30" />
          <div className="mt-1 h-1.5 w-full rounded-full bg-muted/30" />
          <div className="mt-1 h-1.5 w-1/2 rounded-full bg-muted/30" />
        </div>
        <div className="flex flex-1 flex-col gap-2">
          {Array.from({ length: 2 }).map((_, index) => (
            <div
              key={index}
              className="flex-1 rounded-lg border border-beige bg-white p-1.5"
            >
              <div className="h-1 w-3/4 rounded-full bg-muted/40" />
              <div className="mt-1 h-1 w-full rounded-full bg-muted/30" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === "masonry") {
    return (
      <div className="flex aspect-[16/9] w-full gap-2 rounded-xl bg-secondary p-3">
        <div className="flex flex-1 flex-col gap-2">
          <div className="h-1/3 rounded-lg border border-beige bg-white" />
          <div className="h-2/3 rounded-lg border border-beige bg-white" />
        </div>
        <div className="flex flex-1 flex-col gap-2">
          <div className="h-2/3 rounded-lg border border-beige bg-white" />
          <div className="h-1/3 rounded-lg border border-beige bg-white" />
        </div>
        <div className="flex flex-1 flex-col gap-2">
          <div className="h-1/2 rounded-lg border border-beige bg-white" />
          <div className="h-1/2 rounded-lg border border-beige bg-white" />
        </div>
      </div>
    );
  }

  if (id === "list") {
    return (
      <div className="flex aspect-[16/9] w-full flex-col justify-center gap-2.5 rounded-xl border border-beige bg-white p-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="flex flex-col gap-1 border-b border-beige pb-2 last:border-b-0">
            <div className="h-1 w-3/4 rounded-full bg-muted/40" />
            <div className="h-1 w-1/3 rounded-full bg-muted/30" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid aspect-[16/9] w-full grid-cols-3 gap-2 rounded-xl bg-secondary p-3">
      {Array.from({ length: 3 }).map((_, index) => (
        <div key={index} className="rounded-lg border border-beige bg-white p-2">
          <div className="h-1 w-3/4 rounded-full bg-muted/40" />
          <div className="mt-1 h-1 w-full rounded-full bg-muted/30" />
          <div className="mt-1 h-1 w-1/2 rounded-full bg-muted/30" />
        </div>
      ))}
    </div>
  );
}

function SocialGalleryPreview({ id }: { id: SocialGalleryLayoutId }) {
  if (id === "petals") {
    return (
      <div className="flex aspect-[16/6] w-full items-center justify-center gap-2 rounded-xl bg-secondary p-3">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className={cn(
              "aspect-square min-w-0 max-w-12 flex-1 bg-gold/30",
              index % 2 === 0
                ? "rounded-br-2xl rounded-tl-2xl"
                : "rounded-bl-2xl rounded-tr-2xl",
            )}
          />
        ))}
      </div>
    );
  }

  if (id === "goldFrames") {
    return (
      <div className="flex aspect-[16/6] w-full items-center justify-center gap-2.5 rounded-xl bg-secondary p-3">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="aspect-[4/5] min-w-0 max-w-11 flex-1 border-2 border-gold bg-white p-1"
          >
            <div className="h-full w-full bg-gold/30" />
          </div>
        ))}
      </div>
    );
  }

  if (id === "polaroid") {
    return (
      <div className="flex aspect-[16/6] w-full items-center justify-around rounded-xl bg-secondary p-3">
        {["-rotate-6", "rotate-3", "-rotate-2", "rotate-6"].map((tilt) => (
          <div key={tilt} className={cn("bg-white p-1 pb-3 shadow-md", tilt)}>
            <div className="h-9 w-9 bg-gold/30" />
          </div>
        ))}
      </div>
    );
  }

  if (id === "arches") {
    return (
      <div className="flex aspect-[16/6] w-full justify-center gap-2 rounded-xl bg-secondary p-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className={cn(
              "h-4/5 w-8 rounded-b-md rounded-t-full bg-gold/30 ring-1 ring-gold/40",
              index % 2 === 1 && "translate-y-2",
            )}
          />
        ))}
      </div>
    );
  }

  if (id === "carousel") {
    return (
      <div className="flex aspect-[16/6] w-full gap-2 overflow-hidden rounded-xl bg-secondary p-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className={cn(
              "aspect-square shrink-0 rounded-lg bg-beige",
              index === 5 && "opacity-40",
            )}
          />
        ))}
      </div>
    );
  }

  if (id === "mosaic") {
    return (
      <div className="grid aspect-[16/8] w-full grid-cols-4 grid-rows-2 gap-2 rounded-xl bg-secondary p-3">
        <div className="col-span-2 row-span-2 rounded-lg bg-gold/30" />
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="rounded-lg bg-beige" />
        ))}
      </div>
    );
  }

  if (id === "banner") {
    return (
      <div className="flex aspect-[16/8] w-full flex-col gap-2 rounded-xl bg-secondary p-3">
        <div className="flex-1 rounded-lg bg-gold/30" />
        <div className="grid grid-cols-6 gap-1.5">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="aspect-square rounded-md bg-beige" />
          ))}
        </div>
      </div>
    );
  }

  if (id === "circles") {
    return (
      <div className="flex aspect-[16/6] w-full items-center justify-around gap-2 rounded-xl bg-secondary p-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-8 w-8 shrink-0 rounded-full bg-gold/40 ring-2 ring-white"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid aspect-[16/6] w-full grid-cols-6 gap-2 rounded-xl bg-secondary p-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="rounded-lg bg-beige" />
      ))}
    </div>
  );
}
