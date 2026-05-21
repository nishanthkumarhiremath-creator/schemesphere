import { allSeedSchemes } from "@/config/sampleSchemes";
import { SchemeGrid } from "@/components/schemes/SchemeGrid";

export function BookmarksList() {
  return <SchemeGrid schemes={allSeedSchemes.slice(2, 6).map((scheme) => ({ ...scheme, score: 80, reason: "Saved for later." }))} />;
}
