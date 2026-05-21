"use client";

import { useState } from "react";
import type { EligibilityProfile } from "@/types/user";
import { EligibilityForm } from "@/components/eligibility/EligibilityForm";
import { EligibilityResults } from "@/components/eligibility/EligibilityResults";

export default function FindPage() {
  const [profile, setProfile] = useState<EligibilityProfile | null>(null);
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Eligibility finder</h1>
        <p className="mt-2 text-slate-300">Answer a few questions and SchemeSphere will rank schemes you are likely eligible for.</p>
      </div>
      {profile ? <EligibilityResults profile={profile} /> : <EligibilityForm onComplete={setProfile} />}
    </div>
  );
}
