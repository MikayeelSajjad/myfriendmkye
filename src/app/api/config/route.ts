import { NextRequest, NextResponse, connection } from "next/server";
import { getConfig, saveConfig } from "@/lib/db";
import { verifySessionToken, SESSION_COOKIE_NAME } from "@/lib/auth";
import type { SiteConfig } from "@/lib/types";

function isRecord(val: unknown): val is Record<string, unknown> {
  return typeof val === "object" && val !== null && !Array.isArray(val);
}

function isString(val: unknown): val is string {
  return typeof val === "string";
}

function validateSiteConfig(body: unknown): { valid: true; data: SiteConfig } | { valid: false; error: string } {
  if (!isRecord(body)) {
    return { valid: false, error: "Request body must be a JSON object" };
  }

  const requiredSections: (keyof SiteConfig)[] = [
    "general",
    "balloons",
    "cake",
    "bouquet",
    "polaroids",
    "letter",
    "finale",
  ];

  for (const section of requiredSections) {
    if (!isRecord(body[section])) {
      return { valid: false, error: `Missing or invalid section: ${section}` };
    }
  }

  const general = body.general as Record<string, unknown>;
  if (
    !isString(general.recipientName) || !general.recipientName.trim() ||
    !isString(general.passcode) || !general.passcode.trim() ||
    !isString(general.siteTitle) || !general.siteTitle.trim() ||
    !isString(general.primaryColor) ||
    !isString(general.secondaryColor) ||
    !isString(general.bgMusicUrl) ||
    !isString(general.welcomeImageUrl) ||
    typeof general.showMusicToggle !== "boolean" ||
    typeof general.showLanguagePill !== "boolean" ||
    !isString(general.languageLabel)
  ) {
    return { valid: false, error: "Invalid fields in section: general" };
  }

  const balloons = body.balloons as Record<string, unknown>;
  if (
    !isString(balloons.heading) ||
    !Array.isArray(balloons.words) ||
    balloons.words.length !== 4 ||
    !balloons.words.every(isString)
  ) {
    return { valid: false, error: "balloons.heading must be a string and balloons.words must be 4 strings" };
  }

  const cake = body.cake as Record<string, unknown>;
  if (!isString(cake.heading) || !isString(cake.wishText)) {
    return { valid: false, error: "Invalid fields in section: cake" };
  }

  const bouquet = body.bouquet as Record<string, unknown>;
  if (
    !isString(bouquet.heading) ||
    !isString(bouquet.bouquetImageUrl) ||
    !Array.isArray(bouquet.loveNotes) ||
    !bouquet.loveNotes.every((n) => isRecord(n) && isString(n.id) && isString(n.text))
  ) {
    return { valid: false, error: "Invalid fields in section: bouquet" };
  }

  const polaroids = body.polaroids as Record<string, unknown>;
  if (
    !isString(polaroids.heading) ||
    !isString(polaroids.subtitle) ||
    !Array.isArray(polaroids.cards) ||
    !polaroids.cards.every(
      (c) => isRecord(c) && isString(c.id) && isString(c.imageUrl) && isString(c.caption)
    )
  ) {
    return { valid: false, error: "Invalid fields in section: polaroids" };
  }

  const letter = body.letter as Record<string, unknown>;
  if (
    !isString(letter.heading) ||
    !isString(letter.tapHint) ||
    !isString(letter.greeting) ||
    !isString(letter.body) ||
    !isString(letter.signature) ||
    typeof letter.typingSpeed !== "number" ||
    !Number.isFinite(letter.typingSpeed) ||
    letter.typingSpeed < 0
  ) {
    return { valid: false, error: "Invalid fields in section: letter" };
  }

  const finale = body.finale as Record<string, unknown>;
  if (
    !isString(finale.heading) ||
    !isString(finale.tapHint) ||
    !isString(finale.title) ||
    !isString(finale.message) ||
    !isString(finale.mediaUrl) ||
    !isString(finale.ctaLabel) ||
    !isString(finale.ctaUrl)
  ) {
    return { valid: false, error: "Invalid fields in section: finale" };
  }

  return { valid: true, data: body as unknown as SiteConfig };
}

// ─── GET /api/config — public (auto-seeds if empty) ───────────
export async function GET() {
  await connection();

  try {
    const config = await getConfig();
    return NextResponse.json(config);
  } catch (error) {
    console.error("GET /api/config error:", error);
    return NextResponse.json(
      { error: "Failed to load configuration" },
      { status: 500 }
    );
  }
}

// ─── PUT /api/config — protected (admin session required) ─────
export async function PUT(request: NextRequest) {
  try {
    const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
    if (!token || !verifySessionToken(token)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    const validation = validateSiteConfig(body);
    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    await saveConfig(validation.data);

    return NextResponse.json({
      success: true,
      message: "Configuration updated",
    });
  } catch (error) {
    console.error("PUT /api/config error:", error);
    return NextResponse.json(
      { error: "Failed to save configuration" },
      { status: 500 }
    );
  }
}
