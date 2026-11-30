import { createClient, type Client } from "@libsql/client";
import { defaultConfig } from "./defaultConfig";
import type { SiteConfig } from "./types";

// ─── Singleton DB client ───────────────────────────────────────
let _client: Client | null = null;

function getClient(): Client {
  if (_client) return _client;

  const url = process.env.TURSO_DATABASE_URL?.trim();

  if (url) {
    _client = createClient({
      url,
      authToken: process.env.TURSO_AUTH_TOKEN?.trim() ?? "",
    });
  } else {
    _client = createClient({ url: "file:local.db" });
  }

  return _client;
}

/** Which mode the database is running in */
export function getDbMode(): "turso" | "local" {
  return process.env.TURSO_DATABASE_URL?.trim() ? "turso" : "local";
}

// ─── Auto-create tables ────────────────────────────────────────
let _initPromise: Promise<void> | null = null;

async function ensureTables(): Promise<void> {
  if (_initPromise) return _initPromise;

  _initPromise = (async () => {
    const db = getClient();
    await db.batch([
      {
        sql: `CREATE TABLE IF NOT EXISTS site_config (
          id INTEGER PRIMARY KEY CHECK (id = 1),
          data TEXT NOT NULL,
          updated_at TEXT NOT NULL DEFAULT (datetime('now'))
        )`,
        args: [],
      },
      {
        sql: `CREATE TABLE IF NOT EXISTS admin_settings (
          key TEXT PRIMARY KEY,
          value TEXT NOT NULL
        )`,
        args: [],
      },
    ]);
  })().catch((err) => {
    _initPromise = null;
    throw err;
  });

  return _initPromise;
}

// ─── Config CRUD ───────────────────────────────────────────────

/** Get the current SiteConfig, auto-seeding with defaults if empty. */
export async function getConfig(): Promise<SiteConfig> {
  await ensureTables();
  const db = getClient();

  const result = await db.execute({
    sql: "SELECT data FROM site_config WHERE id = 1",
    args: [],
  });

  if (result.rows.length > 0) {
    return JSON.parse(result.rows[0].data as string) as SiteConfig;
  }

  const seeded = structuredClone(defaultConfig);
  await db.execute({
    sql: "INSERT INTO site_config (id, data, updated_at) VALUES (1, ?, datetime('now'))",
    args: [JSON.stringify(seeded)],
  });

  return seeded;
}

/** Save an updated SiteConfig. */
export async function saveConfig(config: SiteConfig): Promise<void> {
  await ensureTables();
  const db = getClient();

  await db.execute({
    sql: `INSERT INTO site_config (id, data, updated_at)
          VALUES (1, ?, datetime('now'))
          ON CONFLICT(id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at`,
    args: [JSON.stringify(config)],
  });
}

/** Reset the SiteConfig to defaults. */
export async function resetConfig(): Promise<SiteConfig> {
  await ensureTables();
  const db = getClient();
  const seeded = structuredClone(defaultConfig);

  await db.execute({
    sql: `INSERT INTO site_config (id, data, updated_at)
          VALUES (1, ?, datetime('now'))
          ON CONFLICT(id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at`,
    args: [JSON.stringify(seeded)],
  });

  return seeded;
}

// ─── Admin Settings helpers ────────────────────────────────────

export async function getAdminSetting(
  key: string
): Promise<string | null> {
  await ensureTables();
  const db = getClient();

  const result = await db.execute({
    sql: "SELECT value FROM admin_settings WHERE key = ?",
    args: [key],
  });

  if (result.rows.length > 0) {
    return result.rows[0].value as string;
  }
  return null;
}

export async function setAdminSetting(
  key: string,
  value: string
): Promise<void> {
  await ensureTables();
  const db = getClient();

  await db.execute({
    sql: `INSERT INTO admin_settings (key, value)
          VALUES (?, ?)
          ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
    args: [key, value],
  });
}
