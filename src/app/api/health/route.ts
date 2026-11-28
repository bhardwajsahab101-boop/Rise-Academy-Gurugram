import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    app: "Rise Academy Website",
    version: "0.1.0",
    dataSource: "local-mock",
    timestamp: new Date().toISOString(),
  });
}
