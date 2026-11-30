"use client";

import { useState } from "react";
import { motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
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
  { bg: "from-pink-100 via-rose-100 to-amber-50", emoji: "🎂", accent: "#f472b6" },
  { bg: "from-sky-100 via-indigo-50 to-pink-100", emoji: "🎉", accent: "#60a5fa" },
  { bg: "from-amber-50 via-rose-100 to-purple-100", emoji: "🌸", accent: "#fb7185" },
  { bg: "from-purple-100 via-pink-100 to-rose-50", emoji: "💕", accent: "#c084fc" },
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
      : [{ id: "fallback", imageUrl: "", caption: "Happy Birthday! 🎂" }];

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
          className="font-dancing text-4xl leading-snug sm:text-5xl"
          style={{ color: primaryColor }}
        >
          {heading || "Some Sweet Moments"}
        </motion.h1>
        <p className="text-sm font-medium text-rose-500/85">
          {subtitle || "(Swipe the cards)"}
        </p>
      </div>

      {/* Swipeable Polaroid Stack */}
      <div className="relative my-3 flex h-[340px] w-full max-w-[300px] items-center justify-center">
        {safeCards.map((card, idx) => {
          const offset = (idx - currentIndex + total) % total;
          const isTop = offset === 0;
          // Show top 3 cards cleanly in the stack
          if (offset > 2 && total > 3) return null;

          const tilt = offset === 0 ? -1.5 : offset === 1 ? 4.5 : -5.5;
          const palette = PLACEHOLDER_PALETTES[idx % PLACEHOLDER_PALETTES.length];
          const showPhoto = Boolean(card.imageUrl?.trim()) && !failedImages[card.id];

          return (
            <motion.div
              key={card.id}
              style={{
                zIndex: total - offset,
                originX: 0.5,
                originY: 0.6,
              }}
              animate={{
                scale: 1 - offset * 0.045,
                y: offset * 10,
                x: offset === 0 ? 0 : offset * 4,
                rotate: tilt,
                opacity: offset === 0 ? 1 : 0.88 - offset * 0.12,
              }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              drag={isTop ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.45}
              onDragEnd={isTop ? handleDragEnd : undefined}
              whileDrag={{ scale: 1.03, rotate: 2 }}
              className={`absolute w-[268px] rounded-2xl border border-rose-100 bg-white p-3.5 pb-5 shadow-xl ${
                isTop ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"
              }`}
            >
              {/* Photo Frame */}
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-rose-50">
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
                    <span className="text-5xl drop-shadow-sm">{palette.emoji}</span>
                    <div className="mt-3 flex items-center gap-1 rounded-full bg-white/75 px-3 py-1 text-[11px] font-semibold text-rose-500">
                      <Heart className="h-3 w-3 fill-rose-400 text-rose-400" />
                      <span>Memory #{idx + 1}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Handwritten Polaroid Caption */}
              <p className="font-caveat mt-3 truncate text-2xl font-semibold text-rose-700">
                {card.caption}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Controls + Continue */}
      <div className="w-full space-y-4">
        {/* Prev / Dots / Next */}
        <div className="flex items-center justify-center gap-4">
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => goTo(currentIndex - 1)}
            aria-label="Previous photo"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/85 bg-white/75 text-rose-600 shadow-sm backdrop-blur-md transition hover:bg-white"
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
                    idx === currentIndex ? primaryColor : "rgba(244, 114, 182, 0.35)",
                }}
              />
            ))}
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => goTo(currentIndex + 1)}
            aria-label="Next photo"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/85 bg-white/75 text-rose-600 shadow-sm backdrop-blur-md transition hover:bg-white"
          >
            <ChevronRight className="h-5 w-5" />
          </motion.button>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          onClick={onContinue}
          animate={
            allViewed
              ? { boxShadow: [`0 8px 22px -4px ${primaryColor}55`, `0 12px 30px -2px ${primaryColor}90`, `0 8px 22px -4px ${primaryColor}55`] }
              : {}
          }
          transition={allViewed ? { duration: 1.8, repeat: Infinity } : {}}
          className="w-full max-w-[260px] rounded-full px-8 py-3.5 text-base font-bold text-white shadow-lg transition"
          style={{
            background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
            opacity: allViewed ? 1 : 0.9,
          }}
        >
          {allViewed ? "Continue →" : `Continue (${viewedIndices.size}/${total}) →`}
        </motion.button>
      </div>
    </div>
  );
}
