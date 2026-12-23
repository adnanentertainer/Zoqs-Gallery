import { parseMehndiLookSettings } from "@/lib/mehndiLook";
import { getSiteSetting } from "@/lib/services/settingsService";
import {
  DEFAULT_MEHNDI_LOOK_SETTINGS,
  type MehndiLookSettings,
} from "@/types/mehndiLook";

/** Always returns usable settings: the built-in look stands in until an admin
 * saves their own (or if the stored value is ever unreadable). */
export async function getMehndiLookSettings(): Promise<MehndiLookSettings> {
  const stored = await getSiteSetting("mehndi_look");
  if (stored === undefined) return DEFAULT_MEHNDI_LOOK_SETTINGS;
  const result = parseMehndiLookSettings(stored);
  return "settings" in result ? result.settings : DEFAULT_MEHNDI_LOOK_SETTINGS;
}
