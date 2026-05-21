import { NextResponse } from "next/server";
import type { ChatRequest } from "@/types/api";
import { allSeedSchemes } from "@/config/sampleSchemes";
import { buildSchemeContext } from "@/lib/langchain";
import { classifySchemeTopic, generateSchemeReply, restrictionMessage } from "@/services/chatGuardrail";
import { searchSchemesLocally } from "@/services/searchService";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ChatRequest;
    const classification = await classifySchemeTopic(body.message);
    if (!classification.onTopic) {
      return NextResponse.json({ reply: restrictionMessage, onTopic: false });
    }
    const matches = searchSchemesLocally(body.message, allSeedSchemes).slice(0, 6);
    const context = buildSchemeContext(body.message, matches).context;
    const reply = await generateSchemeReply(body.message, body.history ?? [], context, body.voice);
    return NextResponse.json({ reply, onTopic: true });
  } catch (error) {
    return NextResponse.json({ error: "Chat failed", details: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
