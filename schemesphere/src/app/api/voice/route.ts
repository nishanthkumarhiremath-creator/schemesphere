import { NextResponse } from "next/server";
import { synthesizeSpeech } from "@/lib/elevenlabs";
import { classifySchemeTopic, restrictionMessage } from "@/services/chatGuardrail";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { text?: string };
    const text = body.text ?? "";
    const classification = await classifySchemeTopic(text);
    const safeText = classification.onTopic ? text : restrictionMessage;
    const audio = await synthesizeSpeech(safeText);
    if (!audio) return NextResponse.json({ text: safeText, audio: null });
    return new Response(audio, { headers: { "Content-Type": "audio/mpeg" } });
  } catch (error) {
    return NextResponse.json({ error: "Voice synthesis failed", details: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
