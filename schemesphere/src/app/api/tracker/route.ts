import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ trackers: [{ scheme: "PM-KISAN Samman Nidhi", status: "DOCUMENTS_SUBMITTED" }] });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { schemeSlug?: string; status?: string; notes?: string };
    return NextResponse.json({ tracker: { ...body, updatedAt: new Date().toISOString() } });
  } catch (error) {
    return NextResponse.json({ error: "Tracker update failed", details: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
