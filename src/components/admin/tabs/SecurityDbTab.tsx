"use client";

import { useRef, useState } from "react";
import {
  CheckCircle2,
  Database,
  Download,
  Eye,
  EyeOff,
  HardDrive,
  KeyRound,
  Upload,
} from "lucide-react";
import type { SiteConfig } from "@/lib/types";
import { FieldGroup } from "../FormControls";

interface SecurityDbTabProps {
  dbMode: "turso" | "local";
  config: SiteConfig;
  onImportConfig: (imported: SiteConfig) => void;
  onNotify: (type: "success" | "error", msg: string) => void;
}

export default function SecurityDbTab({
  dbMode,
  config,
  onImportConfig,
  onNotify,
}: SecurityDbTabProps) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);
  const [changing, setChanging] = useState(false);

  const importInputRef = useRef<HTMLInputElement>(null);

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentPassword || !newPassword || !confirmPassword) {
      onNotify("error", "Please fill in all password fields.");
      return;
    }

    if (newPassword.length < 6) {
      onNotify("error", "New password must be at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      onNotify("error", "New passwords do not match.");
      return;
    }

    setChanging(true);
    try {
      const res = await fetch("/api/admin/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        onNotify("error", data.error || "Failed to update password.");
        return;
      }

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      onNotify("success", "Admin password updated and hashed in database.");
    } catch {
      onNotify("error", "Network error while changing password.");
    } finally {
      setChanging(false);
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `birthday-surprise-config-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    onNotify("success", "Config exported as JSON.");
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Record<string, unknown>;

      const requiredSections = [
        "general",
        "balloons",
        "cake",
        "bouquet",
        "polaroids",
        "letter",
        "finale",
      ];

      const missing = requiredSections.find(
        (key) => !parsed || typeof parsed[key] !== "object" || parsed[key] === null
      );

      if (missing) {
        onNotify("error", `Invalid config JSON: missing "${missing}" section.`);
        return;
      }

      onImportConfig(parsed as unknown as SiteConfig);
      onNotify(
        "success",
        'Backup loaded into editor — click "Save Changes" to persist!'
      );
    } catch {
      onNotify("error", "Could not parse JSON file.");
    } finally {
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-8">
      {/* Live Database Connection Status */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-rose-900">
          Database Connection
        </h2>
        <div
          className={`flex items-center justify-between gap-3 rounded-2xl border p-4 ${
            dbMode === "turso"
              ? "border-emerald-200 bg-emerald-50/70 text-emerald-900"
              : "border-amber-200 bg-amber-50/70 text-amber-900"
          }`}
        >
          <div className="flex items-center gap-3">
            {dbMode === "turso" ? (
              <Database className="h-5 w-5 text-emerald-600" />
            ) : (
              <HardDrive className="h-5 w-5 text-amber-600" />
            )}
            <div>
              <p className="text-sm font-bold">
                {dbMode === "turso"
                  ? "Connected to Turso Cloud"
                  : "Local SQLite Fallback (file:local.db)"}
              </p>
              <p className="text-xs opacity-80">
                {dbMode === "turso"
                  ? "Remote LibSQL database active via TURSO_DATABASE_URL"
                  : "Set TURSO_DATABASE_URL & TURSO_AUTH_TOKEN for cloud persistence"}
              </p>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
              dbMode === "turso"
                ? "bg-emerald-100 text-emerald-700"
                : "bg-amber-100 text-amber-800"
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {dbMode === "turso" ? "Turso" : "Local"}
          </span>
        </div>
      </section>

      {/* Change Admin Password */}
      <section className="space-y-4 border-t border-rose-100 pt-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-rose-900">
              Change Admin Password
            </h2>
            <p className="text-xs text-rose-500/80">
              Hashed with scrypt + random salt and saved in admin_settings.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowPasswords((s) => !s)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-50"
          >
            {showPasswords ? (
              <>
                <EyeOff className="h-3.5 w-3.5" />
                <span>Hide</span>
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" />
                <span>Show</span>
              </>
            )}
          </button>
        </div>

        <form onSubmit={handlePasswordSubmit} className="space-y-3">
          <FieldGroup label="Current Password">
            <input
              type={showPasswords ? "text" : "password"}
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password"
              className="w-full rounded-xl border border-rose-200 bg-white px-3.5 py-2.5 text-sm text-rose-950 placeholder:text-rose-300 focus:border-pink-400 focus:ring-2 focus:ring-pink-200 focus:outline-none"
            />
          </FieldGroup>

          <div className="grid gap-3 sm:grid-cols-2">
            <FieldGroup label="New Password (min 6 chars)">
              <input
                type={showPasswords ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="New password"
                className="w-full rounded-xl border border-rose-200 bg-white px-3.5 py-2.5 text-sm text-rose-950 placeholder:text-rose-300 focus:border-pink-400 focus:ring-2 focus:ring-pink-200 focus:outline-none"
              />
            </FieldGroup>

            <FieldGroup label="Confirm New Password">
              <input
                type={showPasswords ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className="w-full rounded-xl border border-rose-200 bg-white px-3.5 py-2.5 text-sm text-rose-950 placeholder:text-rose-300 focus:border-pink-400 focus:ring-2 focus:ring-pink-200 focus:outline-none"
              />
            </FieldGroup>
          </div>

          <button
            type="submit"
            disabled={changing}
            className="inline-flex items-center gap-2 rounded-xl bg-pink-500 px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-pink-600 disabled:opacity-50"
          >
            <KeyRound className="h-3.5 w-3.5" />
            <span>{changing ? "Updating…" : "Update Admin Password"}</span>
          </button>
        </form>
      </section>

      {/* JSON Backup & Restore */}
      <section className="space-y-3 border-t border-rose-100 pt-6">
        <div>
          <h2 className="text-base font-bold text-rose-900">
            JSON Backup & Restore
          </h2>
          <p className="text-xs text-rose-500/80">
            Download your complete configuration or restore from a saved JSON backup.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-xs font-bold text-rose-700 shadow-2xs transition hover:bg-rose-50"
          >
            <Download className="h-4 w-4 text-pink-500" />
            <span>Export Config JSON</span>
          </button>

          <input
            ref={importInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportJson}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => importInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-xl border border-pink-200 bg-pink-50 px-4 py-2.5 text-xs font-bold text-pink-700 shadow-2xs transition hover:bg-pink-100"
          >
            <Upload className="h-4 w-4" />
            <span>Import Config JSON</span>
          </button>
        </div>
      </section>
    </div>
  );
}
