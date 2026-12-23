import type { Metadata } from "next";
import Link from "next/link";
import { AdminPageHeader } from "@/components/admin";
import {
  MehndiLookForm,
  type LookProductOption,
} from "@/components/admin/MehndiLookForm";
import { buttonVariants } from "@/components/ui/Button";
import { getAdminMehndiLookSettings } from "@/lib/services/admin/adminMehndiLookService";
import { getProducts } from "@/lib/services/productService";

export const metadata: Metadata = {
  title: "Mehndi Look | Admin | ZOQ's Gallery",
  robots: { index: false, follow: false },
};

export default async function AdminMehndiLookPage() {
  // Settings first: it's what checks for an admin.
  const settings = await getAdminMehndiLookSettings();
  const products = await getProducts();
  const options: LookProductOption[] = products
    .map((product) => ({
      slug: product.slug,
      name: product.name,
      sku: product.sku ?? "",
      price: product.price,
      stock: product.stock,
      image: product.images[0] ?? null,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader
        title="Mehndi Look"
        description="Choose the items customers can order together on the Mehndi Look page."
        action={
          <Link
            href="/mehndi-look"
            target="_blank"
            className={buttonVariants("outline", "md")}
          >
            View page
          </Link>
        }
      />
      <MehndiLookForm initialValues={settings} products={options} />
    </div>
  );
}
