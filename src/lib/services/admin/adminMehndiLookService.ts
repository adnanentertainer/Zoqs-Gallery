import { revalidateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth/requireAdmin";
import { CACHE_TAGS } from "@/lib/cache/tags";
import { parseMehndiLookSettings } from "@/lib/mehndiLook";
import { getMehndiLookSettings } from "@/lib/services/mehndiLookService";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import type { MehndiLookSettings } from "@/types/mehndiLook";

export async function getAdminMehndiLookSettings(): Promise<MehndiLookSettings> {
  await requireAdmin();
  return getMehndiLookSettings();
}

export async function updateAdminMehndiLookSettings(
  input: MehndiLookSettings,
): Promise<{ error?: string }> {
  await requireAdmin();

  const result = parseMehndiLookSettings(input);
  if ("error" in result) return { error: result.error };

  const supabase = await getSupabaseServerClient();
  const { data, error } = await supabase
    .from("site_settings")
    .update({ value: result.settings })
    .eq("key", "mehndi_look")
    .select("key");

  if (error) {
    console.error(
      "[adminMehndiLookService.updateAdminMehndiLookSettings] failed:",
      error,
    );
    return { error: "Unable to save the Mehndi Look right now." };
  }
  // Admins can update settings rows but not create them, and updating a
  // missing row isn't an error — without this it would look saved.
  if (!data || data.length === 0) {
    return {
      error:
        "Not saved: the database is missing the mehndi_look setting. Run the 20261224000000_mehndi_look_setting.sql migration first.",
    };
  }

  revalidateTag(CACHE_TAGS.siteSettings, { expire: 0 });
  return {};
}
