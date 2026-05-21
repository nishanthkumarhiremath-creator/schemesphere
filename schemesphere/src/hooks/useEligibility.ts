"use client";

import { useEffect, useState } from "react";
import type { EligibilityProfile } from "@/types/user";

export function useEligibility() {
  const [profile, setProfileState] = useState<EligibilityProfile>({});
  useEffect(() => {
    setProfileState(JSON.parse(localStorage.getItem("schemesphere-profile") ?? "{}") as EligibilityProfile);
  }, []);
  function setProfile(next: EligibilityProfile) {
    setProfileState(next);
    localStorage.setItem("schemesphere-profile", JSON.stringify(next));
  }
  return { profile, setProfile };
}
