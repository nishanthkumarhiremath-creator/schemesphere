import { NextResponse } from "next/server";

const bookmarks = new Set<string>();

export async function GET() {
  return NextResponse.json({ bookmarks: Array.from(bookmarks) });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { slug?: string };
    if (!body.slug) return NextResponse.json({ error: "slug is required" }, { status: 400 });
    if (bookmarks.has(body.slug)) bookmarks.delete(body.slug);
    else bookmarks.add(body.slug);
    return NextResponse.json({ bookmarks: Array.from(bookmarks) });
  } catch (error) {
    return NextResponse.json({ error: "Bookmark update failed", details: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
