import { NextResponse } from "next/server";
import { allSeedSchemes } from "@/config/sampleSchemes";

export async function GET() {
  return NextResponse.json({ schemes: allSeedSchemes, count: allSeedSchemes.length });
}
