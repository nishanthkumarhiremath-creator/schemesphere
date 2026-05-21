import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { audio?: string; language?: string };
    if (!body.audio) return NextResponse.json({ error: "Audio is required" }, { status: 400 });
    return NextResponse.json({ transcript: "Please tell me about schemes for my profile.", language: body.language ?? "en" });
  } catch (error) {
    return NextResponse.json({ error: "Transcription failed", details: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
