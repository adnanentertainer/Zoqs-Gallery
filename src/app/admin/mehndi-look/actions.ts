"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/requireAdmin";
import { updateAdminMehndiLookSettings } from "@/lib/services/admin/adminMehndiLookService";
import type { MehndiLookSettings } from "@/types/mehndiLook";

export async function updateAdminMehndiLookAction(
  input: MehndiLookSettings,
): Promise<{ error?: string }> {
  await requireAdmin();
  const result = await updateAdminMehndiLookSettings(input);
  if (!result.error) {
    revalidatePath("/mehndi-look");
    revalidatePath("/sitemap.xml");
    revalidatePath("/admin/mehndi-look");
  }
  return result;
}
