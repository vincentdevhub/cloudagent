import { describeDatabaseConnection } from "@repo/db";
import { formatTimestamp } from "@repo/utils";
import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    ok: true,
    app: process.env.APP_NAME ?? "app-b",
    checkedAt: formatTimestamp(),
    database: describeDatabaseConnection(),
  });
}
