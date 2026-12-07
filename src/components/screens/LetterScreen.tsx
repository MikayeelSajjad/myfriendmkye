"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Tilt3DLayer, Tilt3DStage } from "@/components/Tilt3DStage";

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
  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fullText = `${greeting}\n\n${body}\n\n${signature}`;
  const isFinished = cardVisible && typedCount >= fullText.length;
  const speed = Math.max(8, Math.min(120, typingSpeed || 28));

  useEffect(() => {
    return () => {
      if (openTimerRef.current) clearTimeout(openTimerRef.current);
    };
  }, []);

  const handleOpenEnvelope = () => {
    if (opened) return;
    setOpened(true);
    openTimerRef.current = setTimeout(() => {
      setCardVisible(true);
    }, 560);
  };

  useEffect(() => {
    if (!cardVisible || typedCount >= fullText.length) return;

    const timer = setTimeout(() => {
      setTypedCount((c) => Math.min(fullText.length, c + 1));
    }, speed);

    return () => clearTimeout(timer);
  }, [cardVisible, typedCount, fullText.length, speed]);

  useEffect(() => {
    const el = scrollBoxRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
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
          className="font-dancing text-3xl font-bold leading-snug sm:text-4xl"
          style={{
            color: primaryColor,
            textShadow: `0 0 20px ${primaryColor}40`,
          }}
        >
          {heading || "A Scroll For You 📜"}
        </h1>
        {!cardVisible && (
          <p className="text-sm font-medium text-slate-400">
            {tapHint || "Tap the seal to unseal"}
          </p>
        )}
      </motion.div>

      {/* Center Stage: 3D Sealed Envelope -> 3D Holographic Scroll Card */}
      <div className="perspective-1000 my-3 flex w-full max-w-[360px] flex-1 items-center justify-center">
        {!cardVisible ? (
          <Tilt3DStage maxTilt={14} showGlare={false}>
            <Tilt3DLayer depth={24}>
              <motion.button
                key="envelope"
                type="button"
                onClick={handleOpenEnvelope}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                animate={!opened ? { y: [0, -6, 0] } : { scale: 1.06, rotateX: 12, opacity: 0 }}
                transition={
                  !opened
                    ? { duration: 3, repeat: Infinity, ease: "easeInOut" }
                    : { duration: 0.45, delay: 0.2 }
                }
                aria-label="Unseal birthday scroll"
                className="relative w-72 cursor-pointer focus:outline-none"
              >
                <svg viewBox="0 0 280 200" className="h-auto w-full drop-shadow-[0_18px_32px_rgba(0,0,0,0.85)]">
                  <defs>
                    <linearGradient id="darkEnvBody" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#1e293b" />
                      <stop offset="100%" stopColor="#0f172a" />
                    </linearGradient>
                    <linearGradient id="cyberTrim" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor={primaryColor} />
                      <stop offset="50%" stopColor="#facc15" />
                      <stop offset="100%" stopColor={secondaryColor} />
                    </linearGradient>
                  </defs>

                  <rect
                    x="16"
                    y="44"
                    width="248"
                    height="144"
                    rx="16"
                    fill="url(#darkEnvBody)"
                    stroke="url(#cyberTrim)"
                    strokeWidth="2.5"
                  />

                  <motion.rect
                    x="32"
                    y="54"
                    width="216"
                    height="110"
                    rx="10"
                    fill="#0b1120"
                    stroke={primaryColor}
                    strokeWidth="1.2"
                    animate={opened ? { y: -34 } : { y: 0 }}
                    transition={{ duration: 0.45 }}
                  />

                  <path
                    d="M16 58 L140 132 L264 58 L264 172 Q264 188 248 188 L32 188 Q16 188 16 172 Z"
                    fill="#111827"
                    stroke="url(#cyberTrim)"
                    strokeWidth="2"
                  />

                  <motion.path
                    d="M16 56 Q16 44 30 44 L250 44 Q264 44 264 56 L140 130 Z"
                    fill="#1e293b"
                    stroke="url(#cyberTrim)"
                    strokeWidth="2.2"
                    animate={opened ? { scaleY: -0.95 } : { scaleY: 1 }}
                    style={{ originX: "140px", originY: "44px" }}
                    transition={{ duration: 0.4 }}
                  />

                  <motion.g
                    animate={opened ? { opacity: 0, scale: 0.65 } : { opacity: 1, scale: 1 }}
                  >
                    <circle cx="140" cy="122" r="19" fill={primaryColor} />
                    <circle
                      cx="140"
                      cy="122"
                      r="14.5"
                      fill="none"
                      stroke="#facc15"
                      strokeWidth="1.5"
                      opacity="0.9"
                    />
                    <path
                      d="M143 111 L133 123 L141 123 L137 134 L148 120 L140 120 Z"
                      fill="#0f172a"
                    />
                  </motion.g>
                </svg>
              </motion.button>
            </Tilt3DLayer>
          </Tilt3DStage>
        ) : (
          <Tilt3DStage maxTilt={8} floatAnimation={false} glareColor={`${primaryColor}22`} className="w-full">
            <motion.div
              key="letter-card"
              initial={{ opacity: 0, y: 40, rotateX: 20, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              className="relative w-full rounded-3xl border-2 bg-slate-900/95 p-5 text-left shadow-2xl backdrop-blur-md"
              style={{
                borderColor: `${primaryColor}55`,
                boxShadow: `0 18px 40px -10px rgba(0,0,0,0.85), 0 0 28px -8px ${primaryColor}50`,
              }}
            >
              {/* Top-right neon crest badge */}
              <div
                className="absolute -top-3.5 -right-2.5 flex h-10 w-10 items-center justify-center rounded-full border-2 border-slate-900 shadow-lg"
                style={{
                  background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
                  transform: "translateZ(26px)",
                }}
              >
                <span className="text-base text-white">⚡</span>
              </div>

              {/* Scrollable handwritten body */}
              <div
                ref={scrollBoxRef}
                className="max-h-[52dvh] min-h-[240px] overflow-y-auto pt-1 pr-2 pb-4"
              >
                <p className="font-caveat whitespace-pre-wrap text-[19px] leading-relaxed text-slate-100 sm:text-[21px]">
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
                    className="rounded-full border border-slate-700 bg-slate-800/90 px-3 py-1 text-xs font-semibold text-cyan-300 transition hover:bg-slate-700"
                  >
                    Tap to skip
                  </button>
                </div>
              )}

              {/* Anime katana / fire badge (bottom-right) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -bottom-3 flex items-center gap-1 rounded-2xl border border-slate-700 bg-slate-900/95 px-2.5 py-1 shadow-md"
                style={{ transform: "translateZ(22px)" }}
              >
                <span className="text-base">⚔️</span>
                <span className="text-xs">🔥</span>
              </div>
            </motion.div>
          </Tilt3DStage>
        )}
      </div>

      {/* Bottom CTA (revealed when letter finishes typing) */}
      <div className="min-h-[56px] w-full flex items-center justify-center">
        {isFinished && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95, y: 3 }}
            onClick={onContinue}
            className="w-full max-w-[260px] rounded-full px-8 py-3.5 text-base font-bold text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.45)]"
            style={{
              background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
              boxShadow: `0 6px 0 rgba(15, 23, 42, 0.9), 0 12px 28px -6px ${primaryColor}80`,
            }}
          >
            One last drop →
          </motion.button>
        )}
      </div>
    </div>
  );
}
