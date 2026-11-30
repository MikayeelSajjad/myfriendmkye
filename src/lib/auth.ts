import crypto from "crypto";
import { getAdminSetting, setAdminSetting } from "./db";

// ─── Password Hashing ─────────────────────────────────────────

const SCRYPT_KEYLEN = 64;
const SCRYPT_COST = 16384;
const SCRYPT_BLOCK_SIZE = 8;
const SCRYPT_PARALLELISM = 1;
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24;

/** Hash a password with scryptSync + random salt → "salt:hash" (hex). */
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(32).toString("hex");
  const derived = crypto.scryptSync(password, salt, SCRYPT_KEYLEN, {
    N: SCRYPT_COST,
    r: SCRYPT_BLOCK_SIZE,
    p: SCRYPT_PARALLELISM,
  });
  return `${salt}:${derived.toString("hex")}`;
}

/** Verify a password against a "salt:hash" string (timing-safe). */
export function verifyHash(password: string, stored: string): boolean {
  const [salt, hashHex] = stored.split(":");
  if (!salt || !hashHex) return false;

  const storedBuf = Buffer.from(hashHex, "hex");
  const derived = crypto.scryptSync(password, salt, SCRYPT_KEYLEN, {
    N: SCRYPT_COST,
    r: SCRYPT_BLOCK_SIZE,
    p: SCRYPT_PARALLELISM,
  });

  if (storedBuf.length !== derived.length) return false;
  return crypto.timingSafeEqual(storedBuf, derived);
}

// ─── Password Verification (DB-first, then env fallback) ──────

export async function verifyPassword(password: string): Promise<boolean> {
  // 1. Check for hashed password override in DB
  const stored = await getAdminSetting("password_hash");
  if (stored) {
    return verifyHash(password, stored);
  }

  // 2. Fall back to env var (or default) using constant-time digest comparison
  const envPassword = process.env.ADMIN_PASSWORD || "ITZMEMIKAYEEL1985";
  const a = crypto.createHash("sha256").update(password).digest();
  const b = crypto.createHash("sha256").update(envPassword).digest();
  return crypto.timingSafeEqual(a, b);
}

/** Change the admin password — verifies the current one first. */
export async function changePassword(
  currentPassword: string,
  newPassword: string
): Promise<boolean> {
  const valid = await verifyPassword(currentPassword);
  if (!valid) return false;

  const hashed = hashPassword(newPassword);
  await setAdminSetting("password_hash", hashed);
  return true;
}

// ─── Session Tokens ────────────────────────────────────────────

function getSessionSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("SESSION_SECRET must be set and at least 32 chars");
  }
  return secret;
}

/** Create a signed session token: payload.signature (HMAC-SHA256). */
export function createSessionToken(): string {
  const payload = JSON.stringify({
    role: "admin",
    iat: Date.now(),
  });
  const payloadB64 = Buffer.from(payload).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payloadB64)
    .digest("base64url");

  return `${payloadB64}.${sig}`;
}

/** Verify a session token's HMAC signature and expiry (timing-safe). */
export function verifySessionToken(token: string): boolean {
  const parts = token.split(".");
  if (parts.length !== 2) return false;

  const [payloadB64, sig] = parts;
  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payloadB64)
    .digest("base64url");

  const sigBuf = Buffer.from(sig, "base64url");
  const expectedBuf = Buffer.from(expectedSig, "base64url");

  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;

  try {
    const parsed = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    ) as { role?: string; iat?: number };

    if (parsed.role !== "admin" || typeof parsed.iat !== "number") {
      return false;
    }

    const ageMs = Date.now() - parsed.iat;
    return ageMs >= 0 && ageMs <= SESSION_MAX_AGE_SECONDS * 1000;
  } catch {
    return false;
  }
}

// ─── Cookie Helpers ────────────────────────────────────────────

export const SESSION_COOKIE_NAME = "admin_session";

export function sessionCookieOptions(maxAge: number = SESSION_MAX_AGE_SECONDS) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge,
  };
}
