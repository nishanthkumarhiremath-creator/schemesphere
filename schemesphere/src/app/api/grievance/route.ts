import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { schemeSlug?: string; issueType?: string; description?: string };
    return NextResponse.json({
      grievance: {
        ...body,
        status: "OPEN",
        referenceNumber: `SSG-${Date.now()}`,
        escalation: "Use the official scheme grievance desk first; use CPGRAMS for central schemes."
      }
    });
  } catch (error) {
    return NextResponse.json({ error: "Grievance creation failed", details: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
