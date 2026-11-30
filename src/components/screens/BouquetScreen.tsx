"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { LoveNote } from "@/lib/types";

interface BouquetScreenProps {
  heading: string;
  bouquetImageUrl: string;
  loveNotes: LoveNote[];
  primaryColor: string;
  secondaryColor: string;
  onContinue: () => void;
}

export default function BouquetScreen({
  heading,
  bouquetImageUrl,
  loveNotes,
  primaryColor,
  secondaryColor,
  onContinue,
}: BouquetScreenProps) {
  const [imgError, setImgError] = useState(false);
  const showCustomImage = Boolean(bouquetImageUrl?.trim()) && !imgError;

  // Split notes cleanly into top-row pills and side-flanking pills so they never overlap on mobile
  const topNotes = loveNotes.slice(0, 2);
  const middleNotes = loveNotes.slice(2, 4);
  const bottomNotes = loveNotes.slice(4);

  return (
    <div className="relative flex flex-1 min-h-[100dvh] sm:min-h-[calc(100dvh-2rem)] flex-col items-center justify-between overflow-hidden px-5 pt-20 pb-8 text-center">
      {/* Stylized heart-leaf trees framing the bottom corners */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 140"
        className="pointer-events-none absolute -bottom-2 -left-4 h-36 w-28 opacity-75"
      >
        <path d="M26 140 Q30 98 42 74" stroke="#a16207" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M36 96 Q52 84 62 76" stroke="#a16207" strokeWidth="4" fill="none" strokeLinecap="round" />
        {/* Heart leaves */}
        <path d="M38 66 C38 66 22 54 22 44 C22 37 28 33 34 36 C36 37 37 39 38 41 C39 39 40 37 42 36 C48 33 54 37 54 44 C54 54 38 66 38 66 Z" fill="#fda4af" />
        <path d="M64 78 C64 78 52 68 52 60 C52 55 56 52 61 54 C62 55 63 56 64 58 C65 56 66 55 67 54 C72 52 76 55 76 60 C76 68 64 78 64 78 Z" fill="#f9a8d4" />
        <path d="M18 82 C18 82 6 72 6 64 C6 59 10 56 15 58 C16 59 17 60 18 62 C19 60 20 59 21 58 C26 56 30 59 30 64 C30 72 18 82 18 82 Z" fill="#86efac" opacity="0.85" />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 120 140"
        className="pointer-events-none absolute -right-4 -bottom-2 h-36 w-28 -scale-x-100 opacity-75"
      >
        <path d="M26 140 Q30 98 42 74" stroke="#a16207" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M36 96 Q52 84 62 76" stroke="#a16207" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M38 66 C38 66 22 54 22 44 C22 37 28 33 34 36 C36 37 37 39 38 41 C39 39 40 37 42 36 C48 33 54 37 54 44 C54 54 38 66 38 66 Z" fill="#fda4af" />
        <path d="M64 78 C64 78 52 68 52 60 C52 55 56 52 61 54 C62 55 63 56 64 58 C65 56 66 55 67 54 C72 52 76 55 76 60 C76 68 64 78 64 78 Z" fill="#f9a8d4" />
        <path d="M18 82 C18 82 6 72 6 64 C6 59 10 56 15 58 C16 59 17 60 18 62 C19 60 20 59 21 58 C26 56 30 59 30 64 C30 72 18 82 18 82 Z" fill="#86efac" opacity="0.85" />
      </svg>

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-dancing z-10 text-4xl leading-snug sm:text-5xl"
        style={{ color: primaryColor }}
      >
        {heading || "Your Rose Bouquet 🌹"}
      </motion.h1>

      {/* Top Love Note Pills */}
      <div className="z-10 mt-2 flex w-full flex-wrap items-center justify-center gap-2">
        {topNotes.map((note, idx) => (
          <motion.div
            key={note.id}
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: [0, -4, 0], scale: 1 }}
            transition={{
              opacity: { delay: 0.2 + idx * 0.16, duration: 0.4 },
              scale: { delay: 0.2 + idx * 0.16, duration: 0.4 },
              y: { delay: 0.6 + idx * 0.3, duration: 3.2, repeat: Infinity, ease: "easeInOut" },
            }}
            className="max-w-[47%] rounded-full border border-white/95 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-rose-700 shadow-sm backdrop-blur-md"
          >
            {note.text}
          </motion.div>
        ))}
      </div>

      {/* Center Rose Bouquet + Middle Flanking Pills */}
      <div className="relative z-10 my-2 flex w-full flex-col items-center">
        {middleNotes.length > 0 && (
          <div className="mb-1 flex w-full items-center justify-between gap-2">
            {middleNotes.map((note, idx) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, x: idx === 0 ? -16 : 16, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, y: [0, idx === 0 ? -5 : 5, 0], scale: 1 }}
                transition={{
                  opacity: { delay: 0.5 + idx * 0.16, duration: 0.4 },
                  x: { delay: 0.5 + idx * 0.16, duration: 0.4 },
                  y: { delay: 0.9 + idx * 0.25, duration: 3.6, repeat: Infinity, ease: "easeInOut" },
                }}
                className="max-w-[48%] rounded-full border border-white/95 bg-white/85 px-3 py-1.5 text-xs font-semibold text-rose-700 shadow-sm backdrop-blur-md"
              >
                {note.text}
              </motion.div>
            ))}
          </div>
        )}

        {/* Rose Bouquet Illustration or Custom Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="flex items-center justify-center"
        >
          {showCustomImage ? (
            <div className="overflow-hidden rounded-3xl border-4 border-white/90 bg-white/70 p-1.5 shadow-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={bouquetImageUrl}
                alt="Your rose bouquet"
                onError={() => setImgError(true)}
                className="h-52 w-52 rounded-2xl object-cover"
              />
            </div>
          ) : (
            <motion.div
              animate={{ rotate: [-1.5, 1.5, -1.5] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-56 sm:w-60"
            >
              <svg viewBox="0 0 240 240" className="h-auto w-full drop-shadow-lg">
                {/* Kraft / blush wrapping cone */}
                <polygon points="56,108 184,108 128,224 112,224" fill="#fde68a" opacity="0.88" />
                <polygon points="64,108 176,108 126,216 114,216" fill="#fff1f2" />
                <path d="M56 108 Q120 128 184 108 L170 124 Q120 140 70 124 Z" fill="#fbcfe8" />

                {/* Green leaves behind roses */}
                <ellipse cx="64" cy="96" rx="22" ry="11" transform="rotate(-35 64 96)" fill="#4ade80" />
                <ellipse cx="176" cy="96" rx="22" ry="11" transform="rotate(35 176 96)" fill="#4ade80" />
                <ellipse cx="90" cy="64" rx="18" ry="10" transform="rotate(-60 90 64)" fill="#22c55e" />
                <ellipse cx="150" cy="64" rx="18" ry="10" transform="rotate(60 150 64)" fill="#22c55e" />
                <ellipse cx="120" cy="48" rx="14" ry="20" fill="#4ade80" />

                {/* Baby's breath tiny white dots */}
                {[
                  [56, 76], [72, 52], [104, 42], [136, 42], [168, 54], [184, 78],
                ].map(([cx, cy], idx) => (
                  <circle key={idx} cx={cx} cy={cy} r="3.5" fill="#ffffff" />
                ))}

                {/* Cluster of 5 Lush Red Roses */}
                {[
                  { cx: 120, cy: 74, r: 24, c1: "#f43f5e", c2: "#be123c" },
                  { cx: 88, cy: 92, r: 21, c1: "#fb7185", c2: "#e11d48" },
                  { cx: 152, cy: 92, r: 21, c1: "#fb7185", c2: "#e11d48" },
                  { cx: 102, cy: 112, r: 19, c1: "#f43f5e", c2: "#9f1239" },
                  { cx: 138, cy: 112, r: 19, c1: "#f43f5e", c2: "#9f1239" },
                ].map((rose, i) => (
                  <g key={i}>
                    <circle cx={rose.cx} cy={rose.cy} r={rose.r} fill={rose.c2} />
                    <circle cx={rose.cx - 2} cy={rose.cy - 2} r={rose.r * 0.78} fill={rose.c1} />
                    {/* Swirl petals */}
                    <path
                      d={`M${rose.cx - 8} ${rose.cy} C${rose.cx - 8} ${rose.cy - 10}, ${rose.cx + 10} ${rose.cy - 10}, ${rose.cx + 8} ${rose.cy + 2} C${rose.cx + 6} ${rose.cy + 10}, ${rose.cx - 5} ${rose.cy + 8}, ${rose.cx - 2} ${rose.cy}`}
                      fill="none"
                      stroke="#ffe4e6"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      opacity="0.75"
                    />
                  </g>
                ))}

                {/* Satin Ribbon Bow */}
                <path d="M120 172 Q94 156 88 176 Q102 186 120 176 Z" fill={primaryColor} />
                <path d="M120 172 Q146 156 152 176 Q138 186 120 176 Z" fill={primaryColor} />
                <path d="M116 176 L104 206 L114 202 L120 178 Z" fill={secondaryColor} />
                <path d="M124 176 L136 206 L126 202 L120 178 Z" fill={secondaryColor} />
                <circle cx="120" cy="174" r="6" fill="#be185d" />
              </svg>
            </motion.div>
          )}
        </motion.div>

        {/* Bottom Love Note Pills */}
        {bottomNotes.length > 0 && (
          <div className="mt-1 flex w-full flex-wrap items-center justify-center gap-2">
            {bottomNotes.map((note, idx) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, y: 12, scale: 0.9 }}
                animate={{ opacity: 1, y: [0, -4, 0], scale: 1 }}
                transition={{
                  opacity: { delay: 0.8 + idx * 0.14, duration: 0.4 },
                  scale: { delay: 0.8 + idx * 0.14, duration: 0.4 },
                  y: { delay: 1.2 + idx * 0.2, duration: 3.4, repeat: Infinity, ease: "easeInOut" },
                }}
                className="max-w-[47%] rounded-full border border-white/95 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-rose-700 shadow-sm backdrop-blur-md"
              >
                {note.text}
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.95 }}
        onClick={onContinue}
        className="z-10 w-full max-w-[260px] rounded-full px-8 py-3.5 text-base font-bold text-white shadow-lg"
        style={{
          background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
          boxShadow: `0 10px 24px -6px ${primaryColor}70`,
        }}
      >
        Continue →
      </motion.button>
    </div>
  );
}
