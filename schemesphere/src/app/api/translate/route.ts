import { NextResponse } from "next/server";
import { translateText } from "@/lib/translate";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { text?: string; target?: string };
    const translated = await translateText(body.text ?? "", body.target ?? "en");
    return NextResponse.json({ translated });
  } catch (error) {
    return NextResponse.json({ error: "Translation failed", details: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
