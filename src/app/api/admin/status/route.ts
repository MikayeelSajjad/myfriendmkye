import { NextRequest, NextResponse, connection } from "next/server";
import { verifySessionToken, SESSION_COOKIE_NAME } from "@/lib/auth";
import { getDbMode } from "@/lib/db";

export async function GET(request: NextRequest) {
  await connection();

  try {
    const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
    const authenticated = !!token && verifySessionToken(token);
    const dbMode = getDbMode();

    return NextResponse.json({ authenticated, dbMode });
  } catch (error) {
    console.error("GET /api/admin/status error:", error);
    return NextResponse.json(
      { authenticated: false, dbMode: getDbMode() },
      { status: 500 }
    );
  }
}
