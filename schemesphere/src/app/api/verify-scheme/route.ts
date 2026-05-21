import { NextResponse } from "next/server";
import { analyseSchemeClaim } from "@/services/scamDetectorService";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { input?: string };
    return NextResponse.json({ analysis: analyseSchemeClaim(body.input ?? "") });
  } catch (error) {
    return NextResponse.json({ error: "Verification failed", details: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
