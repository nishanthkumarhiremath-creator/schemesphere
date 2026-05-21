import { NextResponse } from "next/server";
import { handleWhatsAppCommand } from "@/services/whatsappService";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const token = url.searchParams.get("hub.verify_token");
  const challenge = url.searchParams.get("hub.challenge");
  if (token && token === process.env.WHATSAPP_VERIFY_TOKEN) return new Response(challenge ?? "");
  return NextResponse.json({ error: "Invalid verification token" }, { status: 403 });
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as { message?: string };
    return NextResponse.json({ reply: handleWhatsAppCommand(payload.message ?? "") });
  } catch (error) {
    return NextResponse.json({ error: "WhatsApp webhook failed", details: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
