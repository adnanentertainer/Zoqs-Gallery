import { Banknote, Gem, ShieldCheck, Truck } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/utils";
import type { BenefitsLayoutId } from "@/types/layoutTemplate";

interface Benefit {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
}

const benefits: Benefit[] = [
  {
    icon: Gem,
    title: "Premium Quality",
    description: "Carefully selected jewellery and accessories.",
  },
  {
    icon: Truck,
    title: "Nationwide Delivery",
    description: "Beautiful jewellery delivered to your doorstep.",
  },
  {
    icon: Banknote,
    title: "Cash on Delivery",
    description: "Shop with confidence across Pakistan.",
  },
  {
    icon: ShieldCheck,
    title: "Easy Shopping",
    description: "Simple and secure shopping experience.",
  },
];

interface BenefitsSectionProps {
  /** Which of the admin-selected layout variants to render -- see
   * src/types/layoutTemplate.ts. Defaults to the original "inline" look. */
  layout?: BenefitsLayoutId;
}

export function BenefitsSection({ layout = "inline" }: BenefitsSectionProps) {
  if (layout === "banner") return <BenefitsBanner />;
  if (layout === "marquee") return <BenefitsMarquee />;

  return (
    <Section background="cream">
      {layout === "cards" && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="flex flex-col items-center gap-3 rounded-2xl border border-beige bg-white p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/10">
                <Icon
                  className="h-6 w-6 text-gold"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="font-heading text-base font-semibold text-primary">
                  {title}
                </span>
                <span className="font-body text-sm text-muted">
                  {description}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {layout === "steps" && (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, description }, index) => (
            <div key={title} className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="font-heading text-3xl font-semibold text-gold/30">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="h-px flex-1 bg-beige" aria-hidden="true" />
                <Icon
                  className="h-5 w-5 shrink-0 text-gold"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>
              <span className="font-heading text-base font-semibold text-primary">
                {title}
              </span>
              <span className="font-body text-sm text-muted">
                {description}
              </span>
            </div>
          ))}
        </div>
      )}

      {layout === "ticker" && (
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {benefits.map(({ icon: Icon, title }) => (
            <div key={title} className="flex items-center gap-2">
              <Icon
                className="h-4 w-4 shrink-0 text-gold"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span className="font-body text-sm font-medium text-primary">
                {title}
              </span>
            </div>
          ))}
        </div>
      )}

      {layout === "inline" && (
        <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-beige">
          {benefits.map(({ icon: Icon, title, description }, index) => (
            <div
              key={title}
              className={`flex items-center gap-4 ${index > 0 ? "lg:pl-8" : ""}`}
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/10">
                <Icon
                  className="h-6 w-6 text-gold"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="font-heading text-base font-semibold text-primary">
                  {title}
                </span>
                <span className="font-body text-sm text-muted">
                  {description}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {layout === "circles" && (
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-10">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex max-w-[9rem] flex-col items-center gap-2 text-center">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gold/10">
                <Icon className="h-7 w-7 text-gold" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="font-heading text-sm font-semibold text-primary">
                {title}
              </span>
              <span className="font-body text-xs text-muted">{description}</span>
            </div>
          ))}
        </div>
      )}

      {layout === "minimalDivider" && (
        <div className="flex flex-wrap items-center justify-center divide-x divide-beige">
          {benefits.map(({ title }) => (
            <span
              key={title}
              className="px-5 py-1 font-body text-sm font-medium uppercase tracking-[0.08em] text-primary first:pl-0 last:pr-0"
            >
              {title}
            </span>
          ))}
        </div>
      )}

      {layout === "iconGrid" && (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="flex flex-col items-center gap-3 rounded-2xl bg-gold/10 p-6 text-center"
            >
              <Icon className="h-8 w-8 text-gold" strokeWidth={1.5} aria-hidden="true" />
              <div className="flex flex-col gap-0.5">
                <span className="font-heading text-base font-semibold text-primary">
                  {title}
                </span>
                <span className="font-body text-sm text-muted">
                  {description}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {layout === "velvet" && (
        <div className="overflow-hidden rounded-3xl bg-primary bg-[radial-gradient(circle_at_50%_0%,color-mix(in_oklab,var(--color-gold)_40%,transparent),transparent_65%)] shadow-xl">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ icon: Icon, title, description }, index) => (
              <div
                key={title}
                className={cn(
                  "flex flex-col items-center gap-3 border-gold/50 px-3 py-8 text-center sm:px-6 sm:py-10",
                  index % 2 === 1 && "border-l",
                  index >= 2 && "border-t lg:border-t-0",
                  index === 2 && "lg:border-l",
                )}
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold bg-white/10 text-white">
                  <Icon className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span className="font-heading text-base font-semibold text-white">
                  {title}
                </span>
                <span className="font-body text-sm text-white/80">
                  {description}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {layout === "tags" && (
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex flex-col items-center">
              <span aria-hidden="true" className="h-7 w-px bg-gold" />
              <div className="flex w-full flex-1 flex-col items-center gap-3 rounded-b-2xl bg-white px-3 pb-7 pt-4 text-center shadow-md [clip-path:polygon(22%_0,78%_0,100%_2.75rem,100%_100%,0_100%,0_2.75rem)] sm:px-5">
                <span
                  aria-hidden="true"
                  className="h-4 w-4 rounded-full border-[3px] border-gold bg-secondary"
                />
                <Icon
                  className="mt-3 h-8 w-8 text-gold"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
                <span className="font-heading text-base font-semibold text-primary">
                  {title}
                </span>
                <span className="font-body text-sm text-muted">
                  {description}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {layout === "medallions" && (
        <div className="relative grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
          <span
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-10 hidden h-px bg-gold/40 lg:block"
          />
          {benefits.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="relative flex flex-col items-center gap-4 text-center"
            >
              <span className="flex h-20 w-20 items-center justify-center rounded-full border border-gold bg-secondary p-1.5">
                <span className="flex h-full w-full items-center justify-center rounded-full bg-gold text-white shadow-md">
                  <Icon className="h-7 w-7" strokeWidth={1.5} aria-hidden="true" />
                </span>
              </span>
              <div className="flex max-w-[14rem] flex-col gap-1">
                <span className="font-heading text-base font-semibold text-primary">
                  {title}
                </span>
                <span className="font-body text-sm text-muted">
                  {description}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {layout === "framed" && (
        <div className="rounded-2xl border border-gold/60 bg-white p-1.5">
          {/* The 1px gaps over a gold-tinted backing draw the dividing
              lines, so they stay correct in both the 2- and 4-column grid. */}
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-gold/25 bg-gold/25 lg:grid-cols-4">
            {benefits.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex flex-col items-center gap-3 bg-white px-3 py-7 text-center sm:px-6 sm:py-9"
              >
                <Icon
                  className="h-8 w-8 text-gold"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
                <span className="font-heading text-base font-semibold text-primary">
                  {title}
                </span>
                <span className="font-body text-sm text-muted">
                  {description}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {layout === "stackedList" && (
        <div className="mx-auto flex max-w-2xl flex-col divide-y divide-beige">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex items-center gap-4 py-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/10">
                <Icon className="h-6 w-6 text-gold" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="font-heading text-base font-semibold text-primary">
                  {title}
                </span>
                <span className="font-body text-sm text-muted">
                  {description}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </Section>
  );
}

function BenefitsMarquee() {
  const item = (
    <div className="flex items-center gap-8">
      {benefits.map(({ icon: Icon, title }) => (
        <div key={title} className="mx-4 flex items-center gap-2">
          <Icon className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
          <span className="font-body text-sm font-medium text-primary">{title}</span>
        </div>
      ))}
    </div>
  );
  return (
    <section className="overflow-hidden bg-cream py-6">
      <div className="flex w-max animate-marquee">
        {item}
        {item}
        {item}
        {item}
      </div>
    </section>
  );
}

function BenefitsBanner() {
  return (
    <section className="bg-primary py-8 sm:py-10">
      <Container className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
        {benefits.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="flex flex-col items-center gap-2 text-center sm:flex-row sm:text-left"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
              <Icon className="h-5 w-5 text-gold" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-0.5">
              <span className="font-heading text-sm font-semibold text-white">
                {title}
              </span>
              <span className="font-body text-xs text-white/70">
                {description}
              </span>
            </div>
          </div>
        ))}
      </Container>
    </section>
  );
}
