import { NextRequest, NextResponse } from "next/server";
import { resetConfig } from "@/lib/db";
import { verifySessionToken, SESSION_COOKIE_NAME } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
    if (!token || !verifySessionToken(token)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const config = await resetConfig();
    return NextResponse.json({
      success: true,
      message: "Config reset to defaults",
      config,
    });
  } catch (error) {
    console.error("POST /api/config/reset error:", error);
    return NextResponse.json(
      { error: "Failed to reset configuration" },
      { status: 500 }
    );
  }
}
