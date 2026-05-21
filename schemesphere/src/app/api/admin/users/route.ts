import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    users: [
      { name: "Admin One", email: "admin1@schemesphere.local", role: "ADMIN" },
      { name: "Data Manager", email: "data@schemesphere.local", role: "DATA_MANAGER" }
    ]
  });
}
