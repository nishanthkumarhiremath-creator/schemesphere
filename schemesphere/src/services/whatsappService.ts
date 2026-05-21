import { allSeedSchemes } from "@/config/sampleSchemes";
import { searchSchemesLocally } from "./searchService";

export function handleWhatsAppCommand(message: string): string {
  const trimmed = message.trim();
  const [command, ...rest] = trimmed.split(" ");
  const query = rest.join(" ");
  if (command === "/find" || command === "/detail") {
    const result = searchSchemesLocally(query, allSeedSchemes)[0];
    return result ? `${result.name}: ${result.summary}\nApply: ${result.officialLink}` : "No close scheme match found. Try another scheme name or need.";
  }
  if (command === "/eligible") return "Send age, state, occupation, income range, caste, and education. SchemeSphere will match schemes from verified sources.";
  if (command === "/bookmark") return "Bookmarking from WhatsApp is ready after linking your SchemeSphere account.";
  return "Use /find keyword, /eligible profile, /detail scheme name, or /bookmark scheme name.";
}
