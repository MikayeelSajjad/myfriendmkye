"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

interface BalloonsScreenProps {
  heading: string;
  words: [string, string, string, string];
  primaryColor: string;
  secondaryColor: string;
  onContinue: () => void;
}

const ORB_STYLES = [
  {
    id: 0,
    label: "Cyan Spirit Orb",
    core: "#38bdf8",
    highlight: "#e0f2fe",
    shade: "#0369a1",
    xFloat: [0, -5, 0],
    yFloat: [0, -10, 0],
    duration: 3.3,
  },
  {
    id: 1,
    label: "Shadow Violet Orb",
    core: "#a855f7",
    highlight: "#f3e8ff",
    shade: "#6b21a8",
    xFloat: [0, 5, 0],
    yFloat: [0, -13, 0],
    duration: 3.8,
  },
  {
    id: 2,
    label: "Crimson Flame Orb",
    core: "#f43f5e",
    highlight: "#ffe4e6",
    shade: "#9f1239",
    xFloat: [0, -4, 0],
    yFloat: [0, -11, 0],
    duration: 3.5,
  },
  {
    id: 3,
    label: "Emerald Wind Orb",
    core: "#10b981",
    highlight: "#d1fae5",
    shade: "#065f46",
    xFloat: [0, 6, 0],
    yFloat: [0, -12, 0],
    duration: 4.0,
  },
];

export default function BalloonsScreen({
  heading,
  words,
  primaryColor,
  secondaryColor,
  onContinue,
}: BalloonsScreenProps) {
  const [popped, setPopped] = useState<boolean[]>([false, false, false, false]);

  const poppedCount = popped.filter(Boolean).length;
  const allPopped = poppedCount === 4;

  const handlePop = (idx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (popped[idx]) return;

    setPopped((prev) => {
      const next = [...prev];
      next[idx] = true;
      return next;
    });

    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 34,
      spread: 64,
      startVelocity: 26,
      origin: { x, y },
      colors: [
        ORB_STYLES[idx].core,
        ORB_STYLES[idx].highlight,
        "#facc15",
        "#ffffff",
      ],
    });
  };

  return (
    <div className="relative flex flex-1 min-h-[100dvh] sm:min-h-[calc(100dvh-2rem)] flex-col items-center justify-between px-6 pt-20 pb-8 text-center">
      {/* Header + Progress Badge */}
      <div className="w-full space-y-2">
        <div className="flex justify-end">
          <span
            className="rounded-full border border-slate-700/80 bg-slate-900/80 px-3.5 py-1 text-xs font-bold shadow-md backdrop-blur-md"
            style={{ color: primaryColor }}
          >
            {poppedCount}/4 Unlocked ⚡
          </span>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-dancing text-3xl font-bold leading-snug sm:text-4xl"
          style={{
            color: primaryColor,
            textShadow: `0 0 20px ${primaryColor}40`,
          }}
        >
          {heading}
        </motion.h1>
        <p className="text-sm font-medium text-slate-400">
          {allPopped
            ? "Full power unlocked 🔥"
            : "Tap each 3D spirit orb to reveal a hidden word"}
        </p>
      </div>

      {/* 4 3D Anime Energy Orbs Grid */}
      <div className="perspective-1000 my-3 grid w-full max-w-[340px] grid-cols-2 gap-x-4 gap-y-5">
        {ORB_STYLES.map((b, idx) => {
          const isPopped = popped[idx];
          const word = words[idx] || "";

          return (
            <div
              key={b.id}
              className="preserve-3d relative flex h-44 flex-col items-center justify-center"
            >
              <AnimatePresence mode="wait">
                {!isPopped ? (
                  <motion.button
                    key="balloon"
                    type="button"
                    aria-label={`Burst ${b.label}`}
                    onClick={(e) => handlePop(idx, e)}
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 1.14 }}
                    exit={{
                      scale: [1, 1.4, 0],
                      rotateY: 120,
                      opacity: [1, 0.85, 0],
                      transition: { duration: 0.28 },
                    }}
                    className="preserve-3d group relative flex h-42 w-32 cursor-pointer flex-col items-center justify-center focus:outline-none"
                  >
                    <motion.div
                      animate={{
                        y: b.yFloat,
                        x: b.xFloat,
                        rotateY: [0, 10, -10, 0],
                      }}
                      transition={{
                        duration: b.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="preserve-3d pointer-events-none relative flex flex-col items-center"
                    >
                      {/* 3D Gyroscopic CSS Ring orbiting the orb */}
                      <motion.div
                        aria-hidden="true"
                        animate={{ rotateZ: 360 }}
                        transition={{ duration: 4.5 + idx * 0.5, repeat: Infinity, ease: "linear" }}
                        className="pointer-events-none absolute top-4 h-28 w-28 rounded-full border-2 border-dashed opacity-65"
                        style={{
                          borderColor: b.highlight,
                          transform: "rotateX(68deg) rotateY(-14deg)",
                          boxShadow: `0 0 14px ${b.core}70`,
                        }}
                      />

                      <svg
                        viewBox="0 0 110 155"
                        className="pointer-events-none h-40 w-28 transition-transform"
                        style={{
                          filter: `drop-shadow(0 0 16px ${b.core}75)`,
                        }}
                      >
                        <defs>
                          <radialGradient
                            id={`orbGrad-${b.id}`}
                            cx="34%"
                            cy="28%"
                            r="68%"
                          >
                            <stop offset="0%" stopColor={b.highlight} />
                            <stop offset="48%" stopColor={b.core} />
                            <stop offset="100%" stopColor={b.shade} />
                          </radialGradient>
                        </defs>

                        <path
                          d="M55 10 C82 10 96 31 96 57 C96 85 74 106 55 112 C36 106 14 85 14 57 C14 31 28 10 55 10 Z"
                          fill={`url(#orbGrad-${b.id})`}
                        />
                        <path
                          d="M55 42 L59 54 L71 58 L59 62 L55 74 L51 62 L39 58 L51 54 Z"
                          fill="#ffffff"
                          opacity="0.78"
                        />
                        <ellipse
                          cx="36"
                          cy="36"
                          rx="10"
                          ry="16"
                          transform="rotate(-22 36 36)"
                          fill="white"
                          opacity="0.58"
                        />
                        <polygon
                          points="50,111 60,111 55,118"
                          fill={b.shade}
                        />
                        <path
                          d="M55 118 Q44 128 57 136 Q67 143 52 152"
                          fill="none"
                          stroke={b.core}
                          strokeWidth="2.3"
                          strokeLinecap="round"
                          opacity="0.85"
                        />
                      </svg>
                    </motion.div>
                  </motion.button>
                ) : (
                  <motion.div
                    key="revealed-word"
                    initial={{ scale: 0.45, opacity: 0, rotateY: 180 }}
                    animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                    transition={{ type: "spring", stiffness: 250, damping: 16 }}
                    className="holo-sheen relative flex w-full max-w-full flex-col items-center justify-center overflow-hidden rounded-2xl border bg-slate-900/90 px-2.5 py-3.5 shadow-xl backdrop-blur-md"
                    style={{
                      borderColor: `${b.core}95`,
                      boxShadow: `0 6px 0 rgba(2,6,23,0.9), 0 0 24px -4px ${b.core}85`,
                    }}
                  >
                    <span
                      className="font-dancing max-w-full break-words text-lg font-bold sm:text-xl"
                      style={{ color: b.highlight }}
                    >
                      {word}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Combined sentence + Continue CTA */}
      <div className="w-full min-h-[110px] flex flex-col items-center justify-end">
        <AnimatePresence>
          {allPopped && (
            <motion.div
              initial={{ opacity: 0, y: 18, rotateX: -14 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.45 }}
              className="w-full space-y-4"
            >
              <div
                className="rounded-2xl border bg-slate-900/90 px-5 py-3 shadow-xl backdrop-blur-md"
                style={{
                  borderColor: `${primaryColor}55`,
                  boxShadow: `0 12px 26px -10px ${primaryColor}45`,
                }}
              >
                <p
                  className="font-dancing text-xl font-bold sm:text-2xl"
                  style={{ color: primaryColor }}
                >
                  &ldquo;{words.join(" ")}&rdquo; ⚡
                </p>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95, y: 3 }}
                onClick={onContinue}
                className="w-full max-w-[260px] rounded-full px-8 py-3.5 text-base font-bold text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.45)]"
                style={{
                  background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
                  boxShadow: `0 6px 0 rgba(15, 23, 42, 0.9), 0 12px 28px -6px ${primaryColor}80`,
                }}
              >
                Continue →
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
