"use client";

import Image from "next/image";
import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { updateAdminMehndiLookAction } from "@/app/admin/mehndi-look/actions";
import { AuthMessage } from "@/components/auth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { cn, formatPrice } from "@/lib/utils";
import {
  MEHNDI_LOOK_LIMITS,
  type MehndiLookGroup,
  type MehndiLookSettings,
} from "@/types/mehndiLook";

export interface LookProductOption {
  slug: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  image: string | null;
}

const MAX_MATCHES = 8;

function IconButton({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm text-muted transition-colors hover:bg-beige hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold disabled:pointer-events-none disabled:opacity-30"
    >
      {children}
    </button>
  );
}

function ProductThumb({ image }: { image: string | null }) {
  return (
    <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-sm bg-beige">
      {image && (
        <Image src={image} alt="" fill sizes="48px" className="object-cover" />
      )}
    </span>
  );
}

function stockLabel(stock: number): string {
  return stock > 0 ? `${stock} in stock` : "Sold out, hidden from customers";
}

export function MehndiLookForm({
  initialValues,
  products,
}: {
  initialValues: MehndiLookSettings;
  products: LookProductOption[];
}) {
  const [values, setValues] = useState(initialValues);
  const [searches, setSearches] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const bySlug = useMemo(
    () => new Map(products.map((product) => [product.slug, product])),
    [products],
  );
  const usedSlugs = new Set(
    values.groups.flatMap((group) => group.productSlugs),
  );

  // What shoppers will actually see: sold-out and removed items don't count.
  const liveGroups = values.groups.map((group) =>
    group.productSlugs
      .flatMap((slug) => bySlug.get(slug) ?? [])
      .filter((product) => product.stock > 0),
  );
  const isSellable =
    liveGroups.length > 0 && liveGroups.every((group) => group.length > 0);
  const sum = (numbers: number[]) => numbers.reduce((a, b) => a + b, 0);
  const lowest = sum(liveGroups.map((g) => Math.min(...g.map((p) => p.price))));
  const highest = sum(
    liveGroups.map((g) => Math.max(...g.map((p) => p.price))),
  );
  const setsAvailable = Math.min(
    ...liveGroups.map((g) => sum(g.map((p) => p.stock))),
  );

  function update(patch: Partial<MehndiLookSettings>) {
    setValues((previous) => ({ ...previous, ...patch }));
    setSuccess(false);
  }

  function updateGroup(id: string, patch: Partial<MehndiLookGroup>) {
    update({
      groups: values.groups.map((group) =>
        group.id === id ? { ...group, ...patch } : group,
      ),
    });
  }

  function moveItem(group: MehndiLookGroup, index: number, offset: number) {
    const productSlugs = [...group.productSlugs];
    const [slug] = productSlugs.splice(index, 1);
    productSlugs.splice(index + offset, 0, slug);
    updateGroup(group.id, { productSlugs });
  }

  function addItem(group: MehndiLookGroup, slug: string) {
    updateGroup(group.id, { productSlugs: [...group.productSlugs, slug] });
    setSearches((previous) => ({ ...previous, [group.id]: "" }));
  }

  function findMatches(search: string): LookProductOption[] {
    const words = search.toLowerCase().split(/\s+/).filter(Boolean);
    if (words.length === 0) return [];
    return products
      .filter((product) => {
        if (usedSlugs.has(product.slug)) return false;
        const text = `${product.name} ${product.sku}`.toLowerCase();
        return words.every((word) => text.includes(word));
      })
      .slice(0, MAX_MATCHES);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setError(null);
    setSuccess(false);
    try {
      const result = await updateAdminMehndiLookAction(values);
      if (result.error) setError(result.error);
      else setSuccess(true);
    } catch {
      setError(
        "Unable to save right now. Check your connection and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex max-w-3xl flex-col gap-6"
    >
      <div className="flex flex-col gap-4 rounded-sm border border-beige bg-white p-4 sm:p-6">
        <label className="flex items-center gap-2 font-body text-sm text-primary">
          <input
            type="checkbox"
            checked={values.enabled}
            onChange={(event) => update({ enabled: event.target.checked })}
            className="h-4 w-4 accent-gold"
          />
          Page is open for orders
        </label>
        <Input
          label="Page title"
          value={values.title}
          maxLength={MEHNDI_LOOK_LIMITS.title}
          onChange={(event) => update({ title: event.target.value })}
        />
        <Input
          label="Intro line"
          value={values.intro}
          maxLength={MEHNDI_LOOK_LIMITS.intro}
          onChange={(event) => update({ intro: event.target.value })}
        />
        <p className="font-body text-xs text-muted">
          &quot;Artificial jewellery&quot; is always added after the intro.
        </p>
      </div>

      {values.groups.map((group, groupIndex) => {
        const search = searches[group.id] ?? "";
        const matches = findMatches(search);
        const isFull =
          group.productSlugs.length >= MEHNDI_LOOK_LIMITS.productsPerGroup;
        const defaultSlug = liveGroups[groupIndex][0]?.slug;
        const name = group.label.trim() || `Group ${groupIndex + 1}`;

        return (
          <section
            key={group.id}
            aria-label={name}
            className="flex flex-col gap-4 rounded-sm border border-beige bg-white p-4 sm:p-6"
          >
            <div className="flex items-end gap-2">
              <div className="flex-1">
                <Input
                  label="Group name"
                  placeholder="e.g. Bangles"
                  value={group.label}
                  maxLength={MEHNDI_LOOK_LIMITS.label}
                  onChange={(event) =>
                    updateGroup(group.id, { label: event.target.value })
                  }
                />
              </div>
              <Button
                type="button"
                variant="ghost"
                size="md"
                disabled={values.groups.length === 1}
                aria-label={`Remove group ${name}`}
                onClick={() =>
                  update({
                    groups: values.groups.filter(({ id }) => id !== group.id),
                  })
                }
              >
                Remove
              </Button>
            </div>

            <ul className="flex flex-col divide-y divide-beige">
              {group.productSlugs.map((slug, index) => {
                const product = bySlug.get(slug);
                const itemName = product?.name ?? slug;
                return (
                  <li key={slug} className="flex items-center gap-3 py-2">
                    <ProductThumb image={product?.image ?? null} />
                    <div className="min-w-0 flex-1">
                      <p className="font-body text-sm text-primary">
                        {itemName}
                      </p>
                      <p
                        className={cn(
                          "font-body text-xs",
                          product && product.stock > 0
                            ? "text-muted"
                            : "text-error",
                        )}
                      >
                        {product
                          ? `${formatPrice(product.price)} · ${stockLabel(product.stock)}`
                          : "No longer in your store, hidden from customers"}
                        {slug === defaultSlug && (
                          <span className="font-semibold text-gold">
                            {" "}
                            · Shown first
                          </span>
                        )}
                      </p>
                    </div>
                    <div className="flex shrink-0">
                      <IconButton
                        label={`Move ${itemName} up`}
                        disabled={index === 0}
                        onClick={() => moveItem(group, index, -1)}
                      >
                        <ArrowUp className="h-4 w-4" aria-hidden="true" />
                      </IconButton>
                      <IconButton
                        label={`Move ${itemName} down`}
                        disabled={index === group.productSlugs.length - 1}
                        onClick={() => moveItem(group, index, 1)}
                      >
                        <ArrowDown className="h-4 w-4" aria-hidden="true" />
                      </IconButton>
                      <IconButton
                        label={`Remove ${itemName}`}
                        onClick={() =>
                          updateGroup(group.id, {
                            productSlugs: group.productSlugs.filter(
                              (candidate) => candidate !== slug,
                            ),
                          })
                        }
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </IconButton>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="flex flex-col gap-2">
              <Input
                label="Add an item"
                placeholder={
                  isFull
                    ? `This group is full (${MEHNDI_LOOK_LIMITS.productsPerGroup} items)`
                    : "Search by name or SKU"
                }
                disabled={isFull}
                value={search}
                onChange={(event) =>
                  setSearches((previous) => ({
                    ...previous,
                    [group.id]: event.target.value,
                  }))
                }
                onKeyDown={(event) => {
                  // Enter picks the top match instead of saving the page.
                  if (event.key !== "Enter") return;
                  event.preventDefault();
                  if (matches[0]) addItem(group, matches[0].slug);
                }}
              />
              {matches.length > 0 && !isFull && (
                <ul className="flex flex-col divide-y divide-beige rounded-sm border border-beige">
                  {matches.map((product) => (
                    <li key={product.slug}>
                      <button
                        type="button"
                        onClick={() => addItem(group, product.slug)}
                        className="flex w-full items-center gap-3 p-2 text-left transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold"
                      >
                        <ProductThumb image={product.image} />
                        <span className="min-w-0 flex-1">
                          <span className="block font-body text-sm text-primary">
                            {product.name}
                          </span>
                          <span className="block font-body text-xs text-muted">
                            {product.sku && `${product.sku} · `}
                            {formatPrice(product.price)} ·{" "}
                            {stockLabel(product.stock)}
                          </span>
                        </span>
                        <Plus
                          className="h-4 w-4 text-gold"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              {search.trim() && matches.length === 0 && (
                <p className="font-body text-xs text-muted">
                  No other items match &quot;{search.trim()}&quot;.
                </p>
              )}
            </div>
          </section>
        );
      })}

      <Button
        type="button"
        variant="outline"
        size="md"
        className="w-fit"
        disabled={values.groups.length >= MEHNDI_LOOK_LIMITS.groups}
        onClick={() =>
          update({
            groups: [
              ...values.groups,
              { id: crypto.randomUUID(), label: "", productSlugs: [] },
            ],
          })
        }
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        Add group
      </Button>

      <div className="flex flex-col gap-4 rounded-sm border border-beige bg-white p-4 sm:p-6">
        <p
          className={cn(
            "font-body text-sm",
            isSellable ? "text-primary" : "text-error",
          )}
        >
          {isSellable
            ? `Customers pay ${formatPrice(lowest)}${highest > lowest ? ` to ${formatPrice(highest)}` : ""} for ${liveGroups.length} ${liveGroups.length === 1 ? "piece" : "pieces"}. You have stock for up to ${setsAvailable} ${setsAvailable === 1 ? "set" : "sets"}.`
            : 'Customers will see "not available" until every group has an item in stock.'}
        </p>
        {error && <AuthMessage variant="error" message={error} />}
        {success && (
          <AuthMessage variant="success" message="Mehndi Look saved." />
        )}
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-fit"
          isLoading={isSubmitting}
        >
          Save Mehndi Look
        </Button>
      </div>
    </form>
  );
}
