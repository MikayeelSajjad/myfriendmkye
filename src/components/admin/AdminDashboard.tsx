"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  ExternalLink,
  Flame,
  LogOut,
  Palette,
  RotateCcw,
  Save,
  ScrollText,
  ShieldCheck,
  Swords,
  XCircle,
} from "lucide-react";
import type { SiteConfig } from "@/lib/types";
import GeneralThemeTab from "./tabs/GeneralThemeTab";
import BalloonsCakeTab from "./tabs/BalloonsCakeTab";
import BouquetTab from "./tabs/BouquetTab";
import PolaroidsTab from "./tabs/PolaroidsTab";
import LetterFinaleTab from "./tabs/LetterFinaleTab";
import SecurityDbTab from "./tabs/SecurityDbTab";

interface AdminDashboardProps {
  dbMode: "turso" | "local";
  onLogout: () => void;
}

type TabId =
  | "general"
  | "balloons"
  | "bouquet"
  | "polaroids"
  | "letter"
  | "security";

const TABS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "general", label: "General & Theme", icon: Palette },
  { id: "balloons", label: "Orbs & Cake", icon: Flame },
  { id: "bouquet", label: "Bro Crest & Notes", icon: Swords },
  { id: "polaroids", label: "Arc Highlights", icon: Camera },
  { id: "letter", label: "Scroll & Finale", icon: ScrollText },
  { id: "security", label: "Security & DB", icon: ShieldCheck },
];

export default function AdminDashboard({
  dbMode,
  onLogout,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<TabId>("general");
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [savedJson, setSavedJson] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);

  const [toast, setToast] = useState<{
    id: number;
    type: "success" | "error";
    message: string;
  } | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const notify = useCallback((type: "success" | "error", message: string) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), type, message });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/config", { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) throw new Error("Failed to load config");
        return (await res.json()) as SiteConfig;
      })
      .then((data) => {
        if (!active) return;
        setConfig(data);
        setSavedJson(JSON.stringify(data));
        setLoadError(null);
      })
      .catch((err) => {
        if (!active) return;
        setLoadError(
          err instanceof Error ? err.message : "Failed to load config"
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reloadToken]);

  const hasUnsavedChanges =
    config !== null && JSON.stringify(config) !== savedJson;

  const handleSave = async () => {
    if (!config) return;
    setSaving(true);
    try {
      const res = await fetch("/api/config", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config),
      });

      const data = (await res.json()) as { error?: string };
      if (res.status === 401) {
        notify("error", "Session expired. Please sign in again.");
        onLogout();
        return;
      }
      if (!res.ok) {
        notify("error", data.error || "Could not save changes.");
        return;
      }

      setSavedJson(JSON.stringify(config));
      notify("success", "Changes saved! Live site updated.");
    } catch {
      notify("error", "Network error while saving changes.");
    } finally {
      setSaving(false);
    }
  };

  const handleResetConfirm = async () => {
    setResetting(true);
    try {
      const res = await fetch("/api/config/reset", { method: "POST" });
      const data = (await res.json()) as {
        error?: string;
        config?: SiteConfig;
      };

      if (res.status === 401) {
        notify("error", "Session expired. Please sign in again.");
        onLogout();
        return;
      }
      if (!res.ok) {
        notify("error", data.error || "Failed to reset configuration.");
        return;
      }

      if (data.config) {
        setConfig(data.config);
        setSavedJson(JSON.stringify(data.config));
      } else {
        setLoading(true);
        setReloadToken((t) => t + 1);
      }

      setShowResetModal(false);
      notify("success", "Configuration reset to defaults.");
    } catch {
      notify("error", "Network error while resetting configuration.");
    } finally {
      setResetting(false);
    }
  };

  const handleLogoutClick = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } finally {
      onLogout();
    }
  };

  return (
    <div className="min-h-[100dvh] bg-gradient-to-br from-[#04060d] via-[#090e1c] to-[#070914] pb-14 text-slate-100">
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/85 backdrop-blur-lg">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-violet-600 text-base text-white shadow-md shadow-cyan-500/25">
              ⚡
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-dancing text-xl font-bold tracking-wide text-cyan-400 uppercase">
                  Anime Birthday Admin
                </h1>
                {hasUnsavedChanges && (
                  <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-300 border border-amber-500/30">
                    Unsaved changes
                  </span>
                )}
              </div>
              <p className="text-[11px] font-medium text-slate-400">
                DB: {dbMode === "turso" ? "Turso Cloud" : "Local SQLite"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleSave}
              disabled={saving || !config}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white shadow-sm transition disabled:opacity-50 ${
                hasUnsavedChanges
                  ? "bg-gradient-to-r from-cyan-500 to-violet-600 shadow-cyan-500/30 hover:opacity-95"
                  : "bg-cyan-600 hover:bg-cyan-500"
              }`}
            >
              <Save className="h-3.5 w-3.5" />
              <span>{saving ? "Saving…" : "Save Changes"}</span>
            </button>

            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-bold text-slate-200 transition hover:border-cyan-400/50 hover:bg-slate-800"
            >
              <ExternalLink className="h-3.5 w-3.5 text-cyan-400" />
              <span>Preview Live Site</span>
            </a>

            <button
              type="button"
              onClick={() => setShowResetModal(true)}
              disabled={!config}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:bg-slate-800 disabled:opacity-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Reset to Defaults</span>
              <span className="sm:hidden">Reset</span>
            </button>

            <button
              type="button"
              onClick={handleLogoutClick}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:border-rose-500/50 hover:text-rose-300"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Tab Bar */}
        <nav
          aria-label="Admin sections"
          className="mx-auto flex max-w-5xl gap-1.5 overflow-x-auto px-4 pb-2.5 sm:px-6"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  active
                    ? "bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-md shadow-cyan-500/20"
                    : "bg-slate-900/80 text-slate-300 border border-slate-800 hover:border-slate-700 hover:bg-slate-800"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content */}
      <main className="mx-auto mt-6 max-w-5xl px-4 sm:px-6">
        {loading && (
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-10 text-center text-sm font-medium text-slate-400 shadow-lg">
            Loading configuration…
          </div>
        )}

        {!loading && loadError && (
          <div className="space-y-3 rounded-3xl border border-rose-500/40 bg-slate-900/90 p-8 text-center shadow-lg">
            <p className="text-sm font-semibold text-rose-400">{loadError}</p>
            <button
              type="button"
              onClick={() => {
                setLoading(true);
                setReloadToken((t) => t + 1);
              }}
              className="rounded-xl bg-cyan-500 px-5 py-2 text-xs font-bold text-slate-950"
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !loadError && config && (
          <div className="rounded-3xl border border-slate-800 bg-slate-900/85 p-5 shadow-2xl shadow-black/50 backdrop-blur-md sm:p-7">
            {activeTab === "general" && (
              <GeneralThemeTab config={config} onChange={setConfig} />
            )}
            {activeTab === "balloons" && (
              <BalloonsCakeTab config={config} onChange={setConfig} />
            )}
            {activeTab === "bouquet" && (
              <BouquetTab config={config} onChange={setConfig} />
            )}
            {activeTab === "polaroids" && (
              <PolaroidsTab config={config} onChange={setConfig} />
            )}
            {activeTab === "letter" && (
              <LetterFinaleTab config={config} onChange={setConfig} />
            )}
            {activeTab === "security" && (
              <SecurityDbTab
                dbMode={dbMode}
                config={config}
                onImportConfig={setConfig}
                onNotify={notify}
              />
            )}
          </div>
        )}
      </main>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            className={`fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-xs font-bold shadow-xl backdrop-blur-md ${
              toast.type === "success"
                ? "border-emerald-500/40 bg-emerald-950/90 text-emerald-200"
                : "border-rose-500/40 bg-rose-950/90 text-rose-200"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            ) : (
              <XCircle className="h-4 w-4 text-rose-400" />
            )}
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reset Confirmation Modal */}
      <AnimatePresence>
        {showResetModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="w-full max-w-sm space-y-4 rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-2xl"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-400">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-100">
                    Reset to Defaults?
                  </h3>
                  <p className="text-xs text-slate-400">
                    This overwrites your saved customizations with the dark anime starter template.
                  </p>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowResetModal(false)}
                  disabled={resetting}
                  className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-bold text-slate-200 hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleResetConfirm}
                  disabled={resetting}
                  className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-rose-500 disabled:opacity-50"
                >
                  {resetting ? "Resetting…" : "Yes, Reset"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
