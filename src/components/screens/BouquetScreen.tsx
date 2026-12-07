"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { LoveNote } from "@/lib/types";
import { Tilt3DLayer, Tilt3DStage } from "@/components/Tilt3DStage";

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

  const topNotes = loveNotes.slice(0, 2);
  const middleNotes = loveNotes.slice(2, 4);
  const bottomNotes = loveNotes.slice(4);

  return (
    <div className="relative flex flex-1 min-h-[100dvh] sm:min-h-[calc(100dvh-2rem)] flex-col items-center justify-between overflow-hidden px-5 pt-20 pb-8 text-center">
      {/* Stylized dark cyber-crystal branches framing the bottom corners */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 140"
        className="pointer-events-none absolute -bottom-2 -left-4 h-36 w-28 opacity-65"
      >
        <path d="M26 140 Q30 98 42 74" stroke="#334155" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M36 96 Q52 84 62 76" stroke="#475569" strokeWidth="4" fill="none" strokeLinecap="round" />
        <polygon points="38,34 50,50 38,66 26,50" fill={primaryColor} opacity="0.75" />
        <polygon points="64,52 74,64 64,76 54,64" fill={secondaryColor} opacity="0.75" />
        <polygon points="18,56 27,67 18,78 9,67" fill="#34d399" opacity="0.65" />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 120 140"
        className="pointer-events-none absolute -right-4 -bottom-2 h-36 w-28 -scale-x-100 opacity-65"
      >
        <path d="M26 140 Q30 98 42 74" stroke="#334155" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M36 96 Q52 84 62 76" stroke="#475569" strokeWidth="4" fill="none" strokeLinecap="round" />
        <polygon points="38,34 50,50 38,66 26,50" fill={primaryColor} opacity="0.75" />
        <polygon points="64,52 74,64 64,76 54,64" fill={secondaryColor} opacity="0.75" />
        <polygon points="18,56 27,67 18,78 9,67" fill="#34d399" opacity="0.65" />
      </svg>

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-dancing z-10 text-3xl font-bold leading-snug sm:text-4xl"
        style={{
          color: primaryColor,
          textShadow: `0 0 20px ${primaryColor}40`,
        }}
      >
        {heading || "Bro Code & Aura ⚡"}
      </motion.h1>

      {/* Top Floating Badge Pills */}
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
            className="max-w-[49%] whitespace-nowrap rounded-full border border-cyan-400/40 bg-slate-900/85 px-2.5 py-1.5 text-[11px] font-semibold text-slate-100 shadow-lg backdrop-blur-md sm:text-xs"
            style={{ boxShadow: `0 4px 14px -4px ${primaryColor}35` }}
          >
            {note.text}
          </motion.div>
        ))}
      </div>

      {/* Center 3D Anime Katanas & Crest + Middle Flanking Pills */}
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
                className="max-w-[49%] whitespace-nowrap rounded-full border border-violet-400/40 bg-slate-900/85 px-2.5 py-1.5 text-[11px] font-semibold text-slate-100 shadow-lg backdrop-blur-md sm:text-xs"
                style={{ boxShadow: `0 4px 14px -4px ${secondaryColor}35` }}
              >
                {note.text}
              </motion.div>
            ))}
          </div>
        )}

        {/* 3D Interactive Crossed Katanas & Spirit Crest */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="relative flex items-center justify-center"
        >
          <Tilt3DStage maxTilt={16} showGlare={false} className="relative">
            {/* 3D Gyroscopic Orbital Rings */}
            <motion.div
              aria-hidden="true"
              animate={{ rotateZ: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute inset-3 rounded-full border-2 border-dashed opacity-55"
              style={{
                borderColor: primaryColor,
                transform: "rotateX(65deg) rotateY(18deg) translateZ(-14px)",
              }}
            />
            <motion.div
              aria-hidden="true"
              animate={{ rotateZ: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute inset-4 rounded-full border opacity-50"
              style={{
                borderColor: secondaryColor,
                transform: "rotateX(-60deg) rotateY(-22deg) translateZ(-8px)",
              }}
            />

            <Tilt3DLayer depth={30}>
              {showCustomImage ? (
                <div
                  className="holo-sheen relative overflow-hidden rounded-3xl border-2 bg-slate-900/85 p-1.5 shadow-2xl"
                  style={{ borderColor: `${primaryColor}75` }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={bouquetImageUrl}
                    alt="Bro emblem"
                    onError={() => setImgError(true)}
                    className="h-52 w-52 rounded-2xl object-cover"
                  />
                </div>
              ) : (
                <div className="w-56 sm:w-60">
                  <svg viewBox="0 0 240 240" className="h-auto w-full drop-shadow-[0_14px_28px_rgba(0,0,0,0.85)]">
                    <defs>
                      <linearGradient id="bladeGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#f8fafc" />
                        <stop offset="55%" stopColor="#94a3b8" />
                        <stop offset="100%" stopColor="#334155" />
                      </linearGradient>
                      <linearGradient id="crestGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor={primaryColor} />
                        <stop offset="100%" stopColor={secondaryColor} />
                      </linearGradient>
                    </defs>

                    <motion.circle
                      cx="120"
                      cy="120"
                      r="82"
                      fill="none"
                      stroke="url(#crestGrad)"
                      strokeWidth="2"
                      strokeDasharray="12 6"
                      opacity="0.6"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                      style={{ originX: "120px", originY: "120px" }}
                    />

                    {/* Katana 1 */}
                    <g transform="rotate(42 120 120)">
                      <path d="M116 20 L124 26 L124 156 L116 156 Z" fill="url(#bladeGrad)" />
                      <line x1="122" y1="28" x2="122" y2="154" stroke={primaryColor} strokeWidth="1.5" opacity="0.85" />
                      <rect x="106" y="155" width="28" height="6" rx="2" fill="#facc15" />
                      <rect x="115" y="161" width="10" height="46" rx="2" fill="#0f172a" stroke={primaryColor} strokeWidth="1.2" />
                      <path d="M115 170 L125 176 M115 182 L125 188 M115 194 L125 200" stroke={primaryColor} strokeWidth="1.5" />
                    </g>

                    {/* Katana 2 */}
                    <g transform="rotate(-42 120 120)">
                      <path d="M116 20 L124 26 L124 156 L116 156 Z" fill="url(#bladeGrad)" />
                      <line x1="118" y1="28" x2="118" y2="154" stroke={secondaryColor} strokeWidth="1.5" opacity="0.85" />
                      <rect x="106" y="155" width="28" height="6" rx="2" fill="#facc15" />
                      <rect x="115" y="161" width="10" height="46" rx="2" fill="#0f172a" stroke={secondaryColor} strokeWidth="1.2" />
                      <path d="M115 170 L125 176 M115 182 L125 188 M115 194 L125 200" stroke={secondaryColor} strokeWidth="1.5" />
                    </g>

                    {/* Center Armored Hexagonal Shield Crest */}
                    <path
                      d="M120 66 L160 84 L154 134 L120 162 L86 134 L80 84 Z"
                      fill="#0b1120"
                      stroke="url(#crestGrad)"
                      strokeWidth="3.5"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M120 76 L150 90 L146 128 L120 150 L94 128 L90 90 Z"
                      fill="#111827"
                      stroke={primaryColor}
                      strokeWidth="1"
                      opacity="0.45"
                    />

                    {/* Glowing Lightning Emblem in Shield */}
                    <path
                      d="M126 88 L106 116 L120 116 L114 140 L136 110 L122 110 Z"
                      fill="url(#crestGrad)"
                    />

                    <circle cx="62" cy="70" r="3" fill={primaryColor} />
                    <circle cx="178" cy="70" r="3" fill={secondaryColor} />
                    <circle cx="120" cy="36" r="3.5" fill="#facc15" />
                  </svg>
                </div>
              )}
            </Tilt3DLayer>
          </Tilt3DStage>
        </motion.div>

        {/* Bottom Badge Pills */}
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
                className="max-w-[49%] whitespace-nowrap rounded-full border border-cyan-400/40 bg-slate-900/85 px-2.5 py-1.5 text-[11px] font-semibold text-slate-100 shadow-lg backdrop-blur-md sm:text-xs"
                style={{ boxShadow: `0 4px 14px -4px ${primaryColor}35` }}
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
        whileTap={{ scale: 0.95, y: 3 }}
        onClick={onContinue}
        className="z-10 w-full max-w-[260px] rounded-full px-8 py-3.5 text-base font-bold text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.45)]"
        style={{
          background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
          boxShadow: `0 6px 0 rgba(15, 23, 42, 0.9), 0 12px 28px -6px ${primaryColor}80`,
        }}
      >
        Continue →
      </motion.button>
    </div>
  );
}
