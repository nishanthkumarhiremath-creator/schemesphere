import { NextResponse } from "next/server";
import { analyseExtractedText } from "@/services/ocrService";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { text?: string };
    return NextResponse.json({ analysis: analyseExtractedText(body.text ?? "") });
  } catch (error) {
    return NextResponse.json({ error: "OCR analysis failed", details: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
