import { NextResponse } from "next/server";
import { allSeedSchemes } from "@/config/sampleSchemes";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const resolved = await params;
    const scheme = allSeedSchemes.find((item) => item.slug === resolved.slug);
    if (!scheme) return NextResponse.json({ error: "Scheme not found" }, { status: 404 });
    return NextResponse.json({ scheme });
  } catch (error) {
    return NextResponse.json({ error: "Failed to load scheme", details: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
