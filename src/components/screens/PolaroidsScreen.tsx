"use client";

import { useState } from "react";
import { motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, Zap } from "lucide-react";
import type { PolaroidCard } from "@/lib/types";

interface PolaroidsScreenProps {
  heading: string;
  subtitle: string;
  cards: PolaroidCard[];
  primaryColor: string;
  secondaryColor: string;
  onContinue: () => void;
}

const PLACEHOLDER_PALETTES = [
  { bg: "from-slate-800 via-cyan-950 to-slate-950", emoji: "⚡", accent: "#38bdf8" },
  { bg: "from-slate-900 via-violet-950 to-slate-950", emoji: "🔥", accent: "#a855f7" },
  { bg: "from-zinc-900 via-rose-950 to-slate-950", emoji: "🎮", accent: "#f43f5e" },
  { bg: "from-slate-900 via-emerald-950 to-slate-950", emoji: "👑", accent: "#10b981" },
];

export default function PolaroidsScreen({
  heading,
  subtitle,
  cards,
  primaryColor,
  secondaryColor,
  onContinue,
}: PolaroidsScreenProps) {
  const safeCards =
    cards.length > 0
      ? cards
      : [{ id: "fallback", imageUrl: "", caption: "Level Up Day! ⚡" }];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewedIndices, setViewedIndices] = useState<Set<number>>(() => new Set([0]));
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const total = safeCards.length;
  const allViewed = viewedIndices.size >= total;

  const goTo = (nextIdx: number) => {
    const wrapped = (nextIdx + total) % total;
    setCurrentIndex(wrapped);
    setViewedIndices((prev) => {
      if (prev.has(wrapped)) return prev;
      const next = new Set(prev);
      next.add(wrapped);
      return next;
    });
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -55 || info.velocity.x < -300) {
      goTo(currentIndex + 1);
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      goTo(currentIndex - 1);
    }
  };

  return (
    <div className="relative flex flex-1 min-h-[100dvh] sm:min-h-[calc(100dvh-2rem)] flex-col items-center justify-between px-6 pt-20 pb-8 text-center">
      {/* Header */}
      <div className="space-y-1">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-dancing text-3xl font-bold leading-snug sm:text-4xl"
          style={{
            color: primaryColor,
            textShadow: `0 0 20px ${primaryColor}40`,
          }}
        >
          {heading || "Arc Highlights 📸"}
        </motion.h1>
        <p className="text-sm font-medium text-slate-400">
          {subtitle || "(Swipe the 3D cards)"}
        </p>
      </div>

      {/* 3D Perspective Coverflow Collector Card Stack */}
      <div className="perspective-1000 relative my-3 flex h-[345px] w-full max-w-[310px] items-center justify-center">
        {safeCards.map((card, idx) => {
          const offset = (idx - currentIndex + total) % total;
          const isTop = offset === 0;
          if (offset > 2 && total > 3) return null;

          const tiltZ = offset === 0 ? -1.2 : offset === 1 ? 5.5 : -6;
          const rotateY = offset === 0 ? 0 : offset === 1 ? -14 : 12;
          const translateZ = -offset * 52;
          const translateX = offset === 0 ? 0 : offset === 1 ? 20 : -16;

          const palette = PLACEHOLDER_PALETTES[idx % PLACEHOLDER_PALETTES.length];
          const showPhoto = Boolean(card.imageUrl?.trim()) && !failedImages[card.id];

          return (
            <motion.div
              key={card.id}
              style={{
                zIndex: total - offset,
                originX: 0.5,
                originY: 0.6,
                transformStyle: "preserve-3d",
              }}
              animate={{
                scale: 1 - offset * 0.05,
                y: offset * 10,
                x: translateX,
                z: translateZ,
                rotateZ: tiltZ,
                rotateY,
                opacity: offset === 0 ? 1 : 0.84 - offset * 0.15,
              }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              drag={isTop ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.45}
              onDragEnd={isTop ? handleDragEnd : undefined}
              whileDrag={{ scale: 1.04, rotateY: 12, rotateZ: 2 }}
              className={`holo-sheen absolute w-[268px] overflow-hidden rounded-2xl border-2 border-slate-700/90 bg-slate-900 p-3.5 pb-5 shadow-2xl ${
                isTop ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"
              }`}
            >
              {/* Photo Frame */}
              <div
                className="relative aspect-square w-full overflow-hidden rounded-xl border bg-slate-950"
                style={{ borderColor: isTop ? `${primaryColor}65` : "rgba(71, 85, 105, 0.5)" }}
              >
                {showPhoto ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={card.imageUrl}
                    alt={card.caption}
                    draggable={false}
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [card.id]: true }))
                    }
                    className="h-full w-full object-cover select-none"
                  />
                ) : (
                  <div
                    className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${palette.bg} p-4`}
                  >
                    <motion.span
                      animate={isTop ? { scale: [1, 1.1, 1], rotateY: [0, 12, -12, 0] } : undefined}
                      transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                      className="text-5xl drop-shadow-[0_0_16px_rgba(56,189,248,0.5)]"
                    >
                      {palette.emoji}
                    </motion.span>
                    <div
                      className="mt-3 flex items-center gap-1 rounded-full border border-slate-700 bg-slate-900/85 px-3 py-1 text-[11px] font-bold"
                      style={{ color: palette.accent }}
                    >
                      <Zap className="h-3 w-3" />
                      <span>Arc #{idx + 1}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Handwritten Caption */}
              <p className="font-caveat mt-3 truncate text-2xl font-bold text-slate-100">
                {card.caption}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Controls + Continue */}
      <div className="relative z-20 w-full space-y-4">
        <div className="flex items-center justify-center gap-4">
          <motion.button
            type="button"
            whileTap={{ scale: 0.9, y: 2 }}
            onClick={() => goTo(currentIndex - 1)}
            aria-label="Previous photo"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/85 text-cyan-300 shadow-lg backdrop-blur-md transition hover:border-cyan-400/50 hover:bg-slate-800"
          >
            <ChevronLeft className="h-5 w-5" />
          </motion.button>

          <div className="flex items-center gap-1.5">
            {safeCards.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                aria-label={`View memory ${idx + 1}`}
                onClick={() => goTo(idx)}
                className="h-2 rounded-full transition-all"
                style={{
                  width: idx === currentIndex ? 20 : 8,
                  backgroundColor:
                    idx === currentIndex ? primaryColor : "rgba(148, 163, 184, 0.35)",
                }}
              />
            ))}
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.9, y: 2 }}
            onClick={() => goTo(currentIndex + 1)}
            aria-label="Next photo"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/85 text-cyan-300 shadow-lg backdrop-blur-md transition hover:border-cyan-400/50 hover:bg-slate-800"
          >
            <ChevronRight className="h-5 w-5" />
          </motion.button>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95, y: 3 }}
          onClick={onContinue}
          animate={
            allViewed
              ? { boxShadow: [`0 6px 0 rgba(15,23,42,0.9), 0 8px 22px -4px ${primaryColor}55`, `0 6px 0 rgba(15,23,42,0.9), 0 12px 32px -2px ${primaryColor}95`, `0 6px 0 rgba(15,23,42,0.9), 0 8px 22px -4px ${primaryColor}55`] }
              : {}
          }
          transition={allViewed ? { duration: 1.8, repeat: Infinity } : {}}
          className="w-full max-w-[260px] rounded-full px-8 py-3.5 text-base font-bold text-white transition [text-shadow:0_1px_2px_rgba(0,0,0,0.45)]"
          style={{
            background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
            boxShadow: `0 6px 0 rgba(15, 23, 42, 0.9), 0 10px 26px -6px ${primaryColor}70`,
            opacity: allViewed ? 1 : 0.92,
          }}
        >
          Continue →
        </motion.button>
      </div>
    </div>
  );
}
