"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { ExternalLink, RotateCcw } from "lucide-react";

interface FinaleScreenProps {
  heading: string;
  tapHint: string;
  title: string;
  message: string;
  mediaUrl: string;
  ctaLabel: string;
  ctaUrl: string;
  primaryColor: string;
  secondaryColor: string;
  onReplay: () => void;
}

function isVideoUrl(url: string): boolean {
  return /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url.trim());
}

function isSafeExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export default function FinaleScreen({
  heading,
  tapHint,
  title,
  message,
  mediaUrl,
  ctaLabel,
  ctaUrl,
  primaryColor,
  secondaryColor,
  onReplay,
}: FinaleScreenProps) {
  const [revealed, setRevealed] = useState(false);
  const [mediaError, setMediaError] = useState(false);

  const handleOpenGift = () => {
    if (revealed) return;
    setRevealed(true);

    const colors = [primaryColor, secondaryColor, "#facc15", "#f43f5e", "#ffffff"];

    confetti({
      particleCount: 105,
      spread: 92,
      origin: { y: 0.55 },
      colors,
    });

    setTimeout(() => {
      confetti({
        particleCount: 55,
        angle: 60,
        spread: 65,
        origin: { x: 0.1, y: 0.65 },
        colors,
      });
      confetti({
        particleCount: 55,
        angle: 120,
        spread: 65,
        origin: { x: 0.9, y: 0.65 },
        colors,
      });
    }, 280);
  };

  const hasMedia = Boolean(mediaUrl?.trim()) && !mediaError;
  const hasCta = Boolean(ctaLabel?.trim()) && isSafeExternalUrl(ctaUrl);

  return (
    <div className="relative flex flex-1 min-h-[100dvh] sm:min-h-[calc(100dvh-2rem)] flex-col items-center justify-between px-6 pt-20 pb-10 text-center">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-1"
      >
        <h1
          className="font-dancing text-3xl font-bold leading-snug sm:text-4xl"
          style={{
            color: primaryColor,
            textShadow: `0 0 20px ${primaryColor}40`,
          }}
        >
          {heading || "Final Drop… 🎁"}
        </h1>
        {!revealed && (
          <p className="text-sm font-medium text-slate-400">
            {tapHint || "Tap to unbox the drop"}
          </p>
        )}
      </motion.div>

      {/* Center: Dark Anime Mystery Loot Crate or Final Card */}
      <div className="my-4 flex w-full flex-1 items-center justify-center">
        {!revealed ? (
          <motion.button
            key="gift-box"
            type="button"
            onClick={handleOpenGift}
            aria-label="Tap to open your birthday drop"
            animate={{
              y: [0, -10, 0],
              rotate: [-1.5, 1.5, -1.5],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            exit={{ scale: 1.35, opacity: 0, transition: { duration: 0.3 } }}
            className="relative cursor-pointer focus:outline-none"
          >
            {/* Neon aura glow */}
            <div
              className="pointer-events-none absolute inset-4 rounded-full blur-2xl opacity-50"
              style={{ backgroundColor: primaryColor }}
            />

            {/* Notification badge "1" */}
            <motion.span
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
              className="absolute top-2 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 border-slate-900 bg-amber-400 text-xs font-extrabold text-slate-950 shadow-lg"
            >
              1
            </motion.span>

            <svg viewBox="0 0 220 220" className="relative h-56 w-56 drop-shadow-[0_14px_26px_rgba(0,0,0,0.85)]">
              <defs>
                <linearGradient id="crateBodyGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#1e293b" />
                  <stop offset="100%" stopColor="#090d1a" />
                </linearGradient>
                <linearGradient id="crateNeonGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor={primaryColor} />
                  <stop offset="100%" stopColor={secondaryColor} />
                </linearGradient>
              </defs>

              {/* Ground neon shadow */}
              <ellipse cx="110" cy="198" rx="70" ry="10" fill={primaryColor} opacity="0.28" />

              {/* Armored Loot Box Body */}
              <rect
                x="44"
                y="88"
                width="132"
                height="104"
                rx="16"
                fill="url(#crateBodyGrad)"
                stroke="url(#crateNeonGrad)"
                strokeWidth="3"
              />
              {/* Neon center energy strap */}
              <rect x="97" y="88" width="26" height="104" fill="url(#crateNeonGrad)" opacity="0.88" />
              {/* Diagonal tech accent lines */}
              <line x1="56" y1="112" x2="84" y2="112" stroke={primaryColor} strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
              <line x1="136" y1="168" x2="164" y2="168" stroke={secondaryColor} strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />

              {/* Armored Lid */}
              <rect
                x="34"
                y="62"
                width="152"
                height="34"
                rx="12"
                fill="#0f172a"
                stroke="url(#crateNeonGrad)"
                strokeWidth="3"
              />
              <rect x="97" y="62" width="26" height="34" fill="url(#crateNeonGrad)" />

              {/* Cyber Emblem Crest on Top */}
              <path
                d="M110 62 C88 32 58 44 68 62 C74 72 96 66 110 62 Z"
                fill="#facc15"
              />
              <path
                d="M110 62 C132 32 162 44 152 62 C146 72 124 66 110 62 Z"
                fill="#facc15"
              />
              <circle cx="110" cy="60" r="9" fill={primaryColor} stroke="#0f172a" strokeWidth="2" />

              {/* Energy Sparks */}
              <path d="M36 42 L40 50 L48 54 L40 58 L36 66 L32 58 L24 54 L32 50 Z" fill="#facc15" />
              <path d="M184 114 L187 120 L193 123 L187 126 L184 132 L181 126 L175 123 L181 120 Z" fill={primaryColor} />
            </svg>
          </motion.button>
        ) : (
          <motion.div
            key="final-card"
            initial={{ opacity: 0, scale: 0.88, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 20 }}
            className="w-full max-w-[350px] space-y-4 rounded-3xl border-2 bg-slate-900/90 p-6 shadow-2xl backdrop-blur-md"
            style={{
              borderColor: `${primaryColor}55`,
              boxShadow: `0 20px 44px -10px rgba(0,0,0,0.85), 0 0 26px -8px ${primaryColor}45`,
            }}
          >
            <h2
              className="font-dancing text-3xl font-bold sm:text-4xl"
              style={{
                color: primaryColor,
                textShadow: `0 0 18px ${primaryColor}40`,
              }}
            >
              {title}
            </h2>

            {hasMedia && (
              <div className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-950 shadow-md">
                {isVideoUrl(mediaUrl) ? (
                  <video
                    src={mediaUrl}
                    controls
                    playsInline
                    onError={() => setMediaError(true)}
                    className="max-h-56 w-full object-cover"
                  />
                ) : (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={mediaUrl}
                    alt={title}
                    onError={() => setMediaError(true)}
                    className="max-h-56 w-full object-cover"
                  />
                )}
              </div>
            )}

            <p className="whitespace-pre-line text-sm leading-relaxed font-medium text-slate-200 sm:text-base">
              {message}
            </p>

            {hasCta && (
              <a
                href={ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white shadow-md transition hover:opacity-95 [text-shadow:0_1px_2px_rgba(0,0,0,0.45)]"
                style={{
                  background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
                }}
              >
                <span>{ctaLabel}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </motion.div>
        )}
      </div>

      {/* Replay Button */}
      <div className="min-h-[52px] flex items-center justify-center">
        {revealed && (
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            whileTap={{ scale: 0.95 }}
            onClick={onReplay}
            className="flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/85 px-6 py-2.5 text-sm font-semibold text-cyan-300 shadow-md backdrop-blur-md transition hover:border-cyan-400/50 hover:bg-slate-800"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Replay Experience</span>
          </motion.button>
        )}
      </div>
    </div>
  );
}
