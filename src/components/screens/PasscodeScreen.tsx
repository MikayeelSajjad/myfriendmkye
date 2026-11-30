"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Delete } from "lucide-react";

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

  // Support desktop keyboard input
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
    <div className="relative flex flex-1 min-h-[100dvh] sm:min-h-[calc(100dvh-2rem)] flex-col items-center justify-between px-6 py-8 text-center">
      {/* Top: 3D-style Glossy Pink Heart Padlock & Golden Key SVG */}
      <div className="mt-2 flex flex-col items-center">
        <motion.div
          animate={
            status === "error"
              ? { x: [0, -12, 12, -10, 10, -5, 5, 0] }
              : status === "unlocked"
                ? { scale: [1, 1.12, 1.05], y: [0, -6, 0] }
                : { y: [0, -5, 0] }
          }
          transition={
            status === "error"
              ? { duration: 0.45 }
              : status === "unlocked"
                ? { duration: 0.6, ease: "easeOut" }
                : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
          }
          className="relative flex h-36 w-44 items-center justify-center"
        >
          {/* Unlock sparkles */}
          <AnimatePresence>
            {status === "unlocked" && (
              <>
                {[
                  { x: -58, y: -38, delay: 0 },
                  { x: 60, y: -32, delay: 0.08 },
                  { x: -48, y: 36, delay: 0.14 },
                  { x: 54, y: 32, delay: 0.1 },
                  { x: 0, y: -56, delay: 0.05 },
                ].map((s, idx) => (
                  <motion.svg
                    key={idx}
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="#fbbf24"
                    className="absolute"
                    initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
                    animate={{ scale: [0, 1.25, 0], x: s.x, y: s.y, opacity: [1, 1, 0] }}
                    transition={{ duration: 0.75, delay: s.delay }}
                  >
                    <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
                  </motion.svg>
                ))}
              </>
            )}
          </AnimatePresence>

          <svg viewBox="0 0 200 175" className="h-full w-full drop-shadow-lg">
            <defs>
              <linearGradient id="heartLockGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={secondaryColor} />
                <stop offset="55%" stopColor={primaryColor} />
                <stop offset="100%" stopColor="#be185d" />
              </linearGradient>
              <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="50%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
              <linearGradient id="shackleGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#fde68a" />
                <stop offset="50%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#b45309" />
              </linearGradient>
            </defs>

            {/* Padlock Shackle (lifts and rotates slightly when unlocked) */}
            <motion.path
              d="M66 72 V48 C66 24 114 24 114 48 V72"
              fill="none"
              stroke="url(#shackleGrad)"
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

            {/* Heart Padlock Body */}
            <path
              d="M90 156 C90 156 32 122 32 82 C32 61 48 48 66 48 C77 48 85 54 90 62 C95 54 103 48 114 48 C132 48 148 61 148 82 C148 122 90 156 90 156 Z"
              fill="url(#heartLockGrad)"
            />

            {/* Glossy 3D highlight on heart */}
            <ellipse
              cx="60"
              cy="75"
              rx="13"
              ry="8"
              transform="rotate(-32 60 75)"
              fill="white"
              opacity="0.45"
            />
            <circle cx="52" cy="90" r="4" fill="white" opacity="0.35" />

            {/* Golden keyhole */}
            <circle cx="90" cy="94" r="9" fill="url(#goldGrad)" />
            <path d="M86 98 L94 98 L96 116 L84 116 Z" fill="url(#goldGrad)" />
            <circle cx="90" cy="94" r="5" fill="#701a3e" />
            <path d="M88 97 L92 97 L93.5 113 L86.5 113 Z" fill="#701a3e" />

            {/* Golden Key */}
            <motion.g
              animate={
                status === "unlocked"
                  ? { x: -24, y: -4, rotate: -18 }
                  : { x: 0, y: 0, rotate: 12 }
              }
              transition={{ type: "spring", stiffness: 200, damping: 14 }}
              style={{ originX: "152px", originY: "115px" }}
            >
              {/* Key shaft */}
              <rect
                x="118"
                y="110"
                width="44"
                height="8"
                rx="4"
                fill="url(#goldGrad)"
              />
              {/* Key teeth */}
              <rect x="122" y="117" width="6" height="9" rx="2" fill="url(#goldGrad)" />
              <rect x="132" y="117" width="6" height="7" rx="2" fill="url(#goldGrad)" />
              {/* Key bow (heart-ish ring) */}
              <circle
                cx="168"
                cy="114"
                r="15"
                fill="none"
                stroke="url(#goldGrad)"
                strokeWidth="7"
              />
              <circle cx="164" cy="107" r="2.5" fill="#fef9c3" />
            </motion.g>
          </svg>
        </motion.div>

        <h1
          className="mt-1 text-lg font-extrabold tracking-[0.2em] uppercase"
          style={{ color: primaryColor }}
        >
          ENTER PASSCODE
        </h1>
        <p className="mt-1.5 text-sm font-medium text-rose-500/85">
          Something special is waiting for you
        </p>
      </div>

      {/* Middle: 4 (or N) rounded bright-pink digit display boxes */}
      <motion.div
        animate={status === "error" ? { x: [0, -10, 10, -8, 8, -4, 4, 0] } : { x: 0 }}
        transition={{ duration: 0.4 }}
        className="my-4 flex items-center justify-center gap-3"
      >
        {Array.from({ length: codeLength }).map((_, idx) => {
          const char = digits[idx] || "";
          const isFilled = char !== "";
          return (
            <motion.div
              key={idx}
              animate={{
                scale: isFilled ? [1, 1.1, 1] : 1,
                borderColor:
                  status === "error"
                    ? "#ef4444"
                    : status === "unlocked"
                      ? "#10b981"
                      : isFilled
                        ? primaryColor
                        : `${secondaryColor}99`,
              }}
              transition={{ duration: 0.2 }}
              className="flex h-14 w-13 items-center justify-center rounded-2xl border-2 bg-white/80 text-2xl font-bold shadow-sm backdrop-blur-sm"
              style={{
                color: status === "error" ? "#ef4444" : primaryColor,
                boxShadow: isFilled
                  ? `0 6px 18px -4px ${primaryColor}45`
                  : "0 4px 12px -4px rgba(233, 30, 140, 0.14)",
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
          className="-mt-2 mb-1 text-xs font-semibold text-rose-600"
        >
          Oops! Try again 💕
        </motion.p>
      )}
      {status === "unlocked" && (
        <motion.p
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="-mt-2 mb-1 text-xs font-semibold text-emerald-600"
        >
          Unlocked! ✨
        </motion.p>
      )}

      {/* Bottom: Soft glassmorphic circular numeric keypad */}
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
                whileTap={{ scale: 0.9 }}
                onClick={handleBackspace}
                aria-label="Backspace"
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/80 bg-white/55 text-rose-600 shadow-sm backdrop-blur-md transition hover:bg-white/85"
              >
                <Delete className="h-5 w-5" />
              </motion.button>
            );
          }

          return (
            <motion.button
              key={key}
              type="button"
              whileTap={{ scale: 0.9, backgroundColor: "rgba(255,255,255,0.95)" }}
              onClick={() => handleDigit(key)}
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/85 bg-white/65 text-xl font-bold shadow-sm backdrop-blur-md transition hover:bg-white/90"
              style={{
                color: primaryColor,
                boxShadow: "0 6px 18px -6px rgba(233, 30, 140, 0.22)",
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
