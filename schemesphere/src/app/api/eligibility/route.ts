import { NextResponse } from "next/server";
import { allSeedSchemes } from "@/config/sampleSchemes";
import type { EligibilityProfile } from "@/types/user";
import { findEligibleSchemes } from "@/services/eligibilityService";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { profile?: EligibilityProfile };
    const profile = body.profile ?? {};
    return NextResponse.json({ profile, results: findEligibleSchemes(profile, allSeedSchemes) });
  } catch (error) {
    return NextResponse.json({ error: "Eligibility matching failed", details: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
