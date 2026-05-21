import { NextResponse } from "next/server";
import { DataSyncService } from "@/services/dataSyncService";

export async function POST(request: Request) {
  try {
    const secret = request.headers.get("x-cron-secret");
    if (process.env.CRON_SECRET && secret !== process.env.CRON_SECRET) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const body = (await request.json().catch(() => ({}))) as { source?: string };
    const service = new DataSyncService();
    const result = body.source ? await service.syncSource(body.source) : await service.syncAll();
    return NextResponse.json({ result });
  } catch (error) {
    return NextResponse.json({ error: "Sync failed", details: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
