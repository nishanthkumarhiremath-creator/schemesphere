import type { EligibilityProfile } from "@/types/user";
import { allSeedSchemes } from "@/config/sampleSchemes";
import { findEligibleSchemes } from "@/services/eligibilityService";
import { SchemeGrid } from "@/components/schemes/SchemeGrid";

export function EligibilityResults({ profile }: { profile: EligibilityProfile }) {
  const results = findEligibleSchemes(profile, allSeedSchemes);
  return (
    <div className="space-y-5">
      <div className="rounded-lg border border-teal-300/20 bg-teal-300/10 p-4 text-teal-50">
        {results.length} matching schemes found. Ranking considers eligibility match, value, deadline urgency, and application simplicity.
      </div>
      <SchemeGrid schemes={results} />
    </div>
  );
}
