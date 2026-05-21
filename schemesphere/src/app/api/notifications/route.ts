import { NextResponse } from "next/server";
import { allSeedSchemes } from "@/config/sampleSchemes";
import { buildMatchNotifications } from "@/services/notificationService";

export async function GET() {
  return NextResponse.json({ notifications: buildMatchNotifications({ occupation: "student", income: "2.5-5l" }, allSeedSchemes) });
}
