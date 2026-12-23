import type { Metadata } from "next";
import { MehndiLook } from "@/components/look/MehndiLook";
import { DeliveryInfo, EmptyState } from "@/components/product";
import { PageHeader } from "@/components/shared/PageHeader";
import { WhatsAppFloatingButton } from "@/components/shared/WhatsAppFloatingButton";
import { Container } from "@/components/ui/Container";
import { getShippingSettings } from "@/lib/checkout/getShippingSettings";
import { resolveDisplayOffer } from "@/lib/checkout/sale";
import { buildMehndiLook } from "@/lib/mehndiLook";
import { getBlessedFridayOffer } from "@/lib/services/blessedFridayOfferService";
import { getMehndiLookSettings } from "@/lib/services/mehndiLookService";
import { getProductsBySlugs } from "@/lib/services/productService";
import { getSaleOffer } from "@/lib/services/saleOfferService";
import { buildOpenGraph } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const look = await getMehndiLookSettings();
  const title = `${look.title} | ZOQ's Gallery`;
  const description =
    `${look.intro} Artificial jewellery, ordered together in one go, with Cash on Delivery across Pakistan.`.trim();

  return {
    title,
    description,
    alternates: { canonical: "/mehndi-look" },
    openGraph: buildOpenGraph({ path: "/mehndi-look", title, description }),
    ...(!look.enabled && { robots: { index: false, follow: true } }),
  };
}

export default async function MehndiLookPage() {
  const look = await getMehndiLookSettings();
  const [products, blessedFridayOffer, saleOffer, shippingSettings] =
    await Promise.all([
      getProductsBySlugs(look.groups.flatMap((group) => group.productSlugs)),
      getBlessedFridayOffer(),
      getSaleOffer(),
      getShippingSettings(),
    ]);
  const slots = buildMehndiLook(look.groups, products);
  const canOrder =
    look.enabled && slots.every((slot) => slot.products.length > 0);
  const canSwap = canOrder && slots.some((slot) => slot.products.length > 1);
  const displayOffer = resolveDisplayOffer(saleOffer, blessedFridayOffer);

  return (
    <>
      <PageHeader
        breadcrumb={[{ label: "Home", href: "/" }, { label: look.title }]}
        title={look.title}
        subtitle={[
          look.intro,
          canSwap && "Tap a small photo to swap a piece.",
          "Artificial jewellery.",
        ]
          .filter(Boolean)
          .join(" ")}
      />

      <Container className="flex flex-col gap-10 pb-28 lg:pb-16">
        {canOrder ? (
          <>
            <MehndiLook
              title={look.title}
              slots={slots}
              displayOffer={displayOffer}
              shippingSettings={shippingSettings}
            />
            <DeliveryInfo
              displayOffer={displayOffer}
              shippingSettings={shippingSettings}
            />
          </>
        ) : (
          <EmptyState
            title="This look isn't available right now"
            description="Browse the rest of our jewellery, or ask us on WhatsApp."
            actionLabel="Browse All Products"
            actionHref="/shop"
          />
        )}
      </Container>

      <WhatsAppFloatingButton
        message={`Hi! I'd like to ask about "${look.title}" on your website.`}
        ariaLabel={`Ask about ${look.title} on WhatsApp`}
      />
    </>
  );
}
