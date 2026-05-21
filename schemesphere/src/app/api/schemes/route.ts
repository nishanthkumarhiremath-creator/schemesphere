import { NextResponse } from "next/server";
import { allSeedSchemes } from "@/config/sampleSchemes";

export async function GET() {
  try {
    return NextResponse.json({ schemes: allSeedSchemes });
  } catch (error) {
    return NextResponse.json({ error: "Failed to load schemes", details: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
