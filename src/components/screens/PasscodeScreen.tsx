"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Delete } from "lucide-react";
import { Tilt3DLayer, Tilt3DStage } from "@/components/Tilt3DStage";

interface PasscodeScreenProps {
  passcode: string;
  primaryColor: string;
  secondaryColor: string;
  onUnlock: () => void;
  onFirstInteraction: () => void;
}

const KEYPAD_ROWS = [
  ["1", "2", "3"],
  ["4", "5", "6"],
  ["7", "8", "9"],
  ["", "0", "back"],
] as const;

export default function PasscodeScreen({
  passcode,
  primaryColor,
  secondaryColor,
  onUnlock,
  onFirstInteraction,
}: PasscodeScreenProps) {
  const targetCode = passcode || "2007";
  const codeLength = targetCode.length;

  const [digits, setDigits] = useState<string>("");
  const [status, setStatus] = useState<"idle" | "error" | "unlocked">("idle");

  const handleDigit = useCallback(
    (num: string) => {
      if (status !== "idle") return;
      onFirstInteraction();

      setDigits((prev) => {
        if (prev.length >= codeLength) return prev;
        const next = prev + num;

        if (next.length === codeLength) {
          if (next === targetCode) {
            setStatus("unlocked");
            setTimeout(() => {
              onUnlock();
            }, 950);
          } else {
            setStatus("error");
            setTimeout(() => {
              setDigits("");
              setStatus("idle");
            }, 650);
          }
        }
        return next;
      });
    },
    [codeLength, onFirstInteraction, onUnlock, status, targetCode]
  );

  const handleBackspace = useCallback(() => {
    if (status !== "idle") return;
    onFirstInteraction();
    setDigits((prev) => prev.slice(0, -1));
  }, [onFirstInteraction, status]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (/^[0-9]$/.test(e.key)) {
        handleDigit(e.key);
      } else if (e.key === "Backspace") {
        handleBackspace();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleDigit, handleBackspace]);

  return (
    <div className="relative flex flex-1 min-h-[100dvh] sm:min-h-[calc(100dvh-2rem)] flex-col items-center justify-between px-6 py-7 text-center">
      {/* Top: 3D Interactive Cyber Vault Padlock & Kunai Key */}
      <div className="mt-1 flex flex-col items-center">
        <Tilt3DStage
          maxTilt={16}
          glareColor={`${primaryColor}40`}
          showGlare={false}
          className="relative"
        >
          {/* 3D Holographic Floor Pedestal Ring */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 left-1/2 h-24 w-44 -translate-x-1/2 rounded-full border-2 opacity-45"
            style={{
              borderColor: status === "unlocked" ? "#10b981" : primaryColor,
              transform: "rotateX(75deg) translateZ(-20px)",
              boxShadow: `0 0 28px ${primaryColor}55, inset 0 0 18px ${secondaryColor}40`,
            }}
          />

          <Tilt3DLayer depth={28}>
            <motion.div
              animate={
                status === "error"
                  ? { x: [0, -12, 12, -10, 10, -5, 5, 0] }
                  : status === "unlocked"
                    ? { scale: [1, 1.15, 1.06], y: [0, -8, 0] }
                    : { y: [0, -4, 0] }
              }
              transition={
                status === "error"
                  ? { duration: 0.45 }
                  : status === "unlocked"
                    ? { duration: 0.6, ease: "easeOut" }
                    : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
              }
              className="relative flex h-36 w-48 items-center justify-center"
            >
              {/* Unlock energy burst */}
              <AnimatePresence>
                {status === "unlocked" && (
                  <>
                    {[
                      { x: -64, y: -40, delay: 0 },
                      { x: 66, y: -34, delay: 0.08 },
                      { x: -52, y: 38, delay: 0.14 },
                      { x: 58, y: 34, delay: 0.1 },
                      { x: 0, y: -60, delay: 0.05 },
                    ].map((s, idx) => (
                      <motion.svg
                        key={idx}
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill={idx % 2 === 0 ? primaryColor : "#facc15"}
                        className="absolute"
                        initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
                        animate={{ scale: [0, 1.4, 0], x: s.x, y: s.y, opacity: [1, 1, 0] }}
                        transition={{ duration: 0.75, delay: s.delay }}
                      >
                        <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
                      </motion.svg>
                    ))}
                  </>
                )}
              </AnimatePresence>

              <svg viewBox="0 0 210 175" className="h-full w-full drop-shadow-[0_14px_26px_rgba(0,0,0,0.8)]">
                <defs>
                  <linearGradient id="vaultArmorGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#1e293b" />
                    <stop offset="55%" stopColor="#0f172a" />
                    <stop offset="100%" stopColor="#020617" />
                  </linearGradient>
                  <linearGradient id="neonEdgeGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={primaryColor} />
                    <stop offset="100%" stopColor={secondaryColor} />
                  </linearGradient>
                  <linearGradient id="cyberShackleGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#94a3b8" />
                    <stop offset="50%" stopColor="#e2e8f0" />
                    <stop offset="100%" stopColor="#475569" />
                  </linearGradient>
                </defs>

                {/* Rotating 3D-feel rune ring */}
                <motion.circle
                  cx="92"
                  cy="102"
                  r="54"
                  fill="none"
                  stroke={primaryColor}
                  strokeWidth="1.5"
                  strokeDasharray="6 5"
                  opacity="0.45"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                  style={{ originX: "92px", originY: "102px" }}
                />

                {/* Armored Shackle */}
                <motion.path
                  d="M66 72 V44 C66 20 118 20 118 44 V72"
                  fill="none"
                  stroke="url(#cyberShackleGrad)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  animate={
                    status === "unlocked"
                      ? { y: -14, rotate: -14 }
                      : { y: 0, rotate: 0 }
                  }
                  style={{ originX: "66px", originY: "72px" }}
                  transition={{ type: "spring", stiffness: 260, damping: 16 }}
                />

                {/* Hexagonal / Shield Cyber Vault Body */}
                <path
                  d="M42 70 L92 58 L142 70 L146 122 L92 156 L38 122 Z"
                  fill="url(#vaultArmorGrad)"
                  stroke="url(#neonEdgeGrad)"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />

                <path
                  d="M52 78 L92 68 L132 78 L135 117 L92 144 L49 117 Z"
                  fill="none"
                  stroke={primaryColor}
                  strokeWidth="1"
                  opacity="0.35"
                />

                {/* Glowing Anime Core Crest */}
                <circle
                  cx="92"
                  cy="103"
                  r="18"
                  fill="#020617"
                  stroke={status === "unlocked" ? "#10b981" : primaryColor}
                  strokeWidth="2.5"
                />
                <path
                  d="M95 90 L84 105 L93 105 L89 118 L101 101 L92 101 Z"
                  fill={status === "unlocked" ? "#34d399" : primaryColor}
                />

                {/* Kunai / Energy Key */}
                <motion.g
                  animate={
                    status === "unlocked"
                      ? { x: -24, y: -4, rotate: -18 }
                      : { x: 0, y: 0, rotate: 10 }
                  }
                  transition={{ type: "spring", stiffness: 200, damping: 14 }}
                  style={{ originX: "155px", originY: "112px" }}
                >
                  <polygon
                    points="116,112 134,104 152,112 134,120"
                    fill="url(#neonEdgeGrad)"
                  />
                  <rect
                    x="150"
                    y="108.5"
                    width="20"
                    height="7"
                    rx="2"
                    fill="#94a3b8"
                  />
                  <circle
                    cx="178"
                    cy="112"
                    r="11"
                    fill="none"
                    stroke={primaryColor}
                    strokeWidth="4.5"
                  />
                </motion.g>
              </svg>
            </motion.div>
          </Tilt3DLayer>
        </Tilt3DStage>

        <h1
          className="font-dancing mt-2 text-xl font-bold tracking-[0.22em] uppercase"
          style={{
            color: primaryColor,
            textShadow: `0 0 16px ${primaryColor}45`,
          }}
        >
          ENTER PASSCODE
        </h1>
        <p className="mt-1 text-sm font-medium text-slate-400">
          Unlock the secret birthday mission
        </p>
      </div>

      {/* Middle: 3D Tactile Digit Display Boxes */}
      <motion.div
        animate={status === "error" ? { x: [0, -10, 10, -8, 8, -4, 4, 0] } : { x: 0 }}
        transition={{ duration: 0.4 }}
        className="my-3 flex items-center justify-center gap-3"
      >
        {Array.from({ length: codeLength }).map((_, idx) => {
          const char = digits[idx] || "";
          const isFilled = char !== "";
          return (
            <motion.div
              key={idx}
              animate={{
                scale: isFilled ? [1, 1.12, 1] : 1,
                rotateX: isFilled ? [0, -14, 0] : 0,
                borderColor:
                  status === "error"
                    ? "#ef4444"
                    : status === "unlocked"
                      ? "#10b981"
                      : isFilled
                        ? primaryColor
                        : "rgba(100, 116, 139, 0.55)",
              }}
              transition={{ duration: 0.22 }}
              className="flex h-14 w-13 items-center justify-center rounded-2xl border-2 bg-slate-900/90 text-2xl font-bold shadow-lg backdrop-blur-md"
              style={{
                color: status === "error" ? "#f87171" : primaryColor,
                boxShadow: isFilled
                  ? `0 6px 22px -4px ${primaryColor}70, inset 0 1px 0 rgba(255,255,255,0.16)`
                  : "0 6px 0 rgba(2, 6, 23, 0.8), inset 0 1px 0 rgba(255,255,255,0.08)",
              }}
            >
              {isFilled ? char : "•"}
            </motion.div>
          );
        })}
      </motion.div>

      {status === "error" && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="-mt-2 mb-1 text-xs font-semibold text-rose-400"
        >
          Access Denied — Try again ⚡
        </motion.p>
      )}
      {status === "unlocked" && (
        <motion.p
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="-mt-2 mb-1 text-xs font-semibold text-emerald-400"
        >
          Vault Unlocked! ⚡
        </motion.p>
      )}

      {/* Bottom: 3D Tactile Push-Button Numeric Keypad */}
      <div className="mb-2 grid w-full max-w-[270px] grid-cols-3 gap-3.5">
        {KEYPAD_ROWS.flat().map((key, idx) => {
          if (key === "") {
            return <div key={`empty-${idx}`} aria-hidden="true" />;
          }

          if (key === "back") {
            return (
              <motion.button
                key="back"
                type="button"
                whileTap={{ scale: 0.92, y: 3 }}
                onClick={handleBackspace}
                aria-label="Backspace"
                className="mx-auto flex h-15 w-15 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/85 text-slate-300 backdrop-blur-md transition hover:border-cyan-400/50 hover:bg-slate-800 hover:text-cyan-300"
                style={{
                  boxShadow: "0 5px 0 rgba(2,6,23,0.9), 0 10px 18px -6px rgba(0,0,0,0.7)",
                }}
              >
                <Delete className="h-5 w-5" />
              </motion.button>
            );
          }

          return (
            <motion.button
              key={key}
              type="button"
              whileTap={{ scale: 0.92, y: 3 }}
              onClick={() => handleDigit(key)}
              className="mx-auto flex h-15 w-15 items-center justify-center rounded-full border border-slate-700/85 bg-gradient-to-b from-slate-800/95 to-slate-950/95 text-xl font-bold backdrop-blur-md transition hover:border-cyan-400/60"
              style={{
                color: primaryColor,
                boxShadow: `0 5px 0 rgba(2,6,23,0.95), 0 10px 20px -6px ${primaryColor}30, inset 0 1px 0 rgba(255,255,255,0.12)`,
              }}
            >
              {key}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
