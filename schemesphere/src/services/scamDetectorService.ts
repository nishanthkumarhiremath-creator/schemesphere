import { allSeedSchemes } from "@/config/sampleSchemes";

export type ScamVerdict = "Verified" | "Suspicious" | "Likely Scam";

export type ScamAnalysis = {
  verdict: ScamVerdict;
  explanation: string;
  matchedScheme?: string;
};

const redFlags = ["pay registration fee", "send money", "whatsapp only", "guaranteed approval", "lottery", "urgent payment", "upi"];

export function analyseSchemeClaim(input: string): ScamAnalysis {
  const lower = input.toLowerCase();
  const matched = allSeedSchemes.find((scheme) => lower.includes(scheme.name.toLowerCase()) || lower.includes(scheme.officialLink.toLowerCase()));
  if (matched && (lower.includes(".gov.in") || matched.verified)) {
    return { verdict: "Verified", explanation: "This matches a known verified scheme source in SchemeSphere.", matchedScheme: matched.name };
  }
  const redFlagCount = redFlags.filter((flag) => lower.includes(flag)).length;
  if (redFlagCount >= 2 || (lower.includes("http") && !lower.includes(".gov.in") && !lower.includes("scholarships.gov.in"))) {
    return { verdict: "Likely Scam", explanation: "The message contains payment pressure, unofficial links, or unrealistic approval claims." };
  }
  return { verdict: "Suspicious", explanation: "This could not be matched to a verified official source. Check the official portal before sharing documents or money." };
}
