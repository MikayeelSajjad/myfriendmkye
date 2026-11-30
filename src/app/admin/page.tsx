"use client";

import { useEffect, useState } from "react";
import AdminLogin from "@/components/admin/AdminLogin";
import AdminDashboard from "@/components/admin/AdminDashboard";

interface StatusResponse {
  authenticated: boolean;
  dbMode: "turso" | "local";
}

export default function AdminPage() {
  const [checking, setChecking] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [dbMode, setDbMode] = useState<"turso" | "local">("local");
  const [refreshToken, setRefreshToken] = useState(0);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/status", { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) throw new Error("Status check failed");
        return (await res.json()) as StatusResponse;
      })
      .then((data) => {
        if (!active) return;
        setAuthenticated(data.authenticated);
        setDbMode(data.dbMode);
      })
      .catch(() => {
        if (!active) return;
        setAuthenticated(false);
      })
      .finally(() => {
        if (active) setChecking(false);
      });

    return () => {
      active = false;
    };
  }, [refreshToken]);

  if (checking) {
    return (
      <div className="flex min-h-[100dvh] items-center justify-center bg-gradient-to-br from-rose-100 via-pink-50 to-fuchsia-100">
        <p className="font-dancing text-3xl text-pink-600">
          Opening Admin Studio…
        </p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <AdminLogin
        onSuccess={() => {
          setChecking(true);
          setRefreshToken((t) => t + 1);
        }}
      />
    );
  }

  return (
    <AdminDashboard
      dbMode={dbMode}
      onLogout={() => {
        setAuthenticated(false);
      }}
    />
  );
}
