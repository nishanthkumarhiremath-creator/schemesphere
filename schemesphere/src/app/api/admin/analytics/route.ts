import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    dailyActiveUsers: 1240,
    topSearches: ["engineering scholarship", "farmer subsidy", "women startup grant"],
    topStates: ["Karnataka", "Maharashtra", "Tamil Nadu"],
    languageBreakdown: { en: 48, hi: 22, kn: 8, ta: 7, te: 6, other: 9 }
  });
}
