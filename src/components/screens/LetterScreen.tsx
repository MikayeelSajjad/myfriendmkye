"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LetterScreenProps {
  heading: string;
  tapHint: string;
  greeting: string;
  body: string;
  signature: string;
  typingSpeed: number;
  primaryColor: string;
  secondaryColor: string;
  onContinue: () => void;
}

export default function LetterScreen({
  heading,
  tapHint,
  greeting,
  body,
  signature,
  typingSpeed,
  primaryColor,
  secondaryColor,
  onContinue,
}: LetterScreenProps) {
  const [opened, setOpened] = useState(false);
  const [cardVisible, setCardVisible] = useState(false);
  const [typedCount, setTypedCount] = useState(0);

  const scrollBoxRef = useRef<HTMLDivElement>(null);

  const fullText = `${greeting}\n\n${body}\n\n${signature}`;
  const isFinished = cardVisible && typedCount >= fullText.length;
  const speed = Math.max(8, Math.min(120, typingSpeed || 30));

  const handleOpenEnvelope = () => {
    if (opened) return;
    setOpened(true);
    setTimeout(() => {
      setCardVisible(true);
    }, 520);
  };

  // Typewriter timer
  useEffect(() => {
    if (!cardVisible || typedCount >= fullText.length) return;

    const timer = setTimeout(() => {
      setTypedCount((c) => Math.min(fullText.length, c + 1));
    }, speed);

    return () => clearTimeout(timer);
  }, [cardVisible, typedCount, fullText.length, speed]);

  // Gently auto-scroll stationery card as text types
  useEffect(() => {
    const el = scrollBoxRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [typedCount]);

  const visibleText = fullText.slice(0, typedCount);

  return (
    <div className="relative flex flex-1 min-h-[100dvh] sm:min-h-[calc(100dvh-2rem)] flex-col items-center justify-between px-5 pt-20 pb-8 text-center">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-1"
      >
        <h1
          className="font-dancing text-4xl leading-snug sm:text-5xl"
          style={{ color: primaryColor }}
        >
          {heading || "A Message From My Heart"}
        </h1>
        {!cardVisible && (
          <p className="text-sm font-medium text-rose-500/85">
            {tapHint || "Tap to open"}
          </p>
        )}
      </motion.div>

      {/* Center Stage: Envelope -> Stationery Letter Card */}
      <div className="my-3 flex w-full max-w-[360px] flex-1 items-center justify-center">
        <AnimatePresence mode="wait">
          {!cardVisible ? (
            <motion.button
              key="envelope"
              type="button"
              onClick={handleOpenEnvelope}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              animate={!opened ? { y: [0, -6, 0] } : { scale: 1.04, opacity: 0 }}
              transition={
                !opened
                  ? { duration: 3, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.45, delay: 0.2 }
              }
              aria-label="Open love letter envelope"
              className="relative w-72 cursor-pointer focus:outline-none"
            >
              <svg viewBox="0 0 280 200" className="h-auto w-full drop-shadow-xl">
                <defs>
                  <linearGradient id="envBody" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#fff8f1" />
                    <stop offset="100%" stopColor="#ffe4e6" />
                  </linearGradient>
                  <linearGradient id="goldTrim" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="50%" stopColor="#fde68a" />
                    <stop offset="100%" stopColor="#d97706" />
                  </linearGradient>
                </defs>

                {/* Envelope back */}
                <rect
                  x="16"
                  y="44"
                  width="248"
                  height="144"
                  rx="16"
                  fill="url(#envBody)"
                  stroke="url(#goldTrim)"
                  strokeWidth="2.5"
                />

                {/* Inner peeking letter */}
                <motion.rect
                  x="32"
                  y="54"
                  width="216"
                  height="110"
                  rx="10"
                  fill="#ffffff"
                  animate={opened ? { y: -28 } : { y: 0 }}
                  transition={{ duration: 0.45 }}
                />

                {/* Envelope front bottom folds */}
                <path
                  d="M16 58 L140 132 L264 58 L264 172 Q264 188 248 188 L32 188 Q16 188 16 172 Z"
                  fill="#fff1f2"
                  stroke="url(#goldTrim)"
                  strokeWidth="2"
                />

                {/* Envelope top flap */}
                <motion.path
                  d="M16 56 Q16 44 30 44 L250 44 Q264 44 264 56 L140 130 Z"
                  fill="#ffe4e6"
                  stroke="url(#goldTrim)"
                  strokeWidth="2.2"
                  animate={opened ? { scaleY: -0.9 } : { scaleY: 1 }}
                  style={{ originX: "140px", originY: "44px" }}
                  transition={{ duration: 0.4 }}
                />

                {/* Wax heart seal */}
                <motion.g
                  animate={opened ? { opacity: 0, scale: 0.7 } : { opacity: 1, scale: 1 }}
                >
                  <circle cx="140" cy="122" r="18" fill={primaryColor} />
                  <circle
                    cx="140"
                    cy="122"
                    r="14"
                    fill="none"
                    stroke="#fde68a"
                    strokeWidth="1.5"
                    opacity="0.8"
                  />
                  <path
                    d="M140 130 C140 130 130 123 130 117 C130 114 133 112 136 112 C138 112 139 113 140 115 C141 113 142 112 144 112 C147 112 150 114 150 117 C150 123 140 130 140 130 Z"
                    fill="#ffffff"
                  />
                </motion.g>
              </svg>
            </motion.button>
          ) : (
            <motion.div
              key="letter-card"
              initial={{ opacity: 0, y: 40, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              className="relative w-full rounded-3xl border-2 border-rose-100 bg-white/95 p-5 text-left shadow-xl"
            >
              {/* Top-right pink heart seal badge */}
              <div
                className="absolute -top-3.5 -right-2.5 flex h-10 w-10 items-center justify-center rounded-full border-2 border-white shadow-md"
                style={{
                  background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
                }}
              >
                <span className="text-base text-white">💗</span>
              </div>

              {/* Scrollable handwritten body */}
              <div
                ref={scrollBoxRef}
                className="max-h-[46dvh] min-h-[240px] overflow-y-auto pr-2 pb-6"
              >
                <p className="font-caveat whitespace-pre-wrap text-[22px] leading-relaxed text-rose-900">
                  {visibleText}
                  {!isFinished && (
                    <motion.span
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 0.7, repeat: Infinity }}
                      className="ml-0.5 inline-block h-5 w-0.5 align-middle"
                      style={{ backgroundColor: primaryColor }}
                    />
                  )}
                </p>
              </div>

              {/* Tap to skip while typing */}
              {!isFinished && (
                <div className="mt-2 flex justify-start">
                  <button
                    type="button"
                    onClick={() => setTypedCount(fullText.length)}
                    className="rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-500 transition hover:bg-rose-100"
                  >
                    Tap to skip
                  </button>
                </div>
              )}

              {/* Cute bunny/heart sticker (bottom-right) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -bottom-3 flex items-center gap-1 rounded-2xl border border-rose-100 bg-pink-50/95 px-2.5 py-1 shadow-sm"
              >
                <span className="text-lg">🐰</span>
                <span className="text-xs">💕</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom CTA (revealed when letter finishes typing) */}
      <div className="min-h-[56px] w-full flex items-center justify-center">
        <AnimatePresence>
          {isFinished && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              onClick={onContinue}
              className="w-full max-w-[260px] rounded-full px-8 py-3.5 text-base font-bold text-white shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
                boxShadow: `0 10px 24px -6px ${primaryColor}70`,
              }}
            >
              One last surprise 🎁
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
