"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, MicOff, Sparkles } from "lucide-react";

interface CakeScreenProps {
  heading: string;
  recipientName: string;
  wishText: string;
  primaryColor: string;
  secondaryColor: string;
  onContinue: () => void;
}

export default function CakeScreen({
  heading,
  recipientName,
  wishText,
  primaryColor,
  secondaryColor,
  onContinue,
}: CakeScreenProps) {
  const [blown, setBlown] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [micLevel, setMicLevel] = useState(0);

  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);
  const autoAdvanceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cleanupMic = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setMicActive(false);
    setMicLevel(0);
  }, []);

  const triggerBlowOut = useCallback(() => {
    setBlown((already) => {
      if (already) return true;
      cleanupMic();
      autoAdvanceRef.current = setTimeout(() => {
        onContinue();
      }, 2800);
      return true;
    });
  }, [cleanupMic, onContinue]);

  useEffect(() => {
    return () => {
      cleanupMic();
      if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current);
    };
  }, [cleanupMic]);

  const toggleMicrophone = async () => {
    if (blown) return;

    if (micActive) {
      cleanupMic();
      return;
    }

    setMicError(null);

    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      setMicError("Microphone isn't supported here — tap the candle instead!");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      setMicActive(true);

      let consecutiveLoudFrames = 0;

      const tick = () => {
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) {
          sum += data[i];
        }
        const avg = sum / data.length;
        setMicLevel(Math.min(100, Math.round((avg / 90) * 100)));

        // Detect sustained blow spike
        if (avg > 48) {
          consecutiveLoudFrames += 1;
          if (consecutiveLoudFrames >= 4) {
            triggerBlowOut();
            return;
          }
        } else {
          consecutiveLoudFrames = Math.max(0, consecutiveLoudFrames - 1);
        }

        rafRef.current = requestAnimationFrame(tick);
      };

      rafRef.current = requestAnimationFrame(tick);
    } catch {
      setMicError("Mic permission declined — no worries, just tap the candle!");
      cleanupMic();
    }
  };

  return (
    <div className="relative flex flex-1 min-h-[100dvh] sm:min-h-[calc(100dvh-2rem)] flex-col items-center justify-between px-6 pt-20 pb-10 text-center">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-1.5"
      >
        {heading && (
          <span className="inline-block rounded-full border border-white/80 bg-white/70 px-3.5 py-0.5 text-xs font-semibold text-rose-500 shadow-xs backdrop-blur-sm">
            {heading}
          </span>
        )}
        <h1
          className="font-dancing text-4xl leading-snug sm:text-5xl"
          style={{ color: primaryColor }}
        >
          Blow the candle, {recipientName}
        </h1>
        <p className="text-sm font-medium text-rose-500/85">
          {blown
            ? "Wish sent up to the stars ✨"
            : "Blow into your mic or tap the candle flame"}
        </p>
      </motion.div>

      {/* Cake Illustration */}
      <div className="relative my-4 flex items-center justify-center">
        <button
          type="button"
          onClick={triggerBlowOut}
          disabled={blown}
          aria-label="Tap to blow out the birthday candle"
          className="group relative w-72 cursor-pointer focus:outline-none disabled:cursor-default"
        >
          {/* Ambient candle glow */}
          <AnimatePresence>
            {!blown && (
              <motion.div
                exit={{ opacity: 0, scale: 0.4 }}
                animate={{ scale: [1, 1.12, 1], opacity: [0.45, 0.7, 0.45] }}
                transition={{ duration: 1.4, repeat: Infinity }}
                className="pointer-events-none absolute top-0 left-1/2 h-28 w-28 -translate-x-1/2 rounded-full bg-amber-300/40 blur-2xl"
              />
            )}
          </AnimatePresence>

          <svg viewBox="0 0 280 280" className="h-auto w-full drop-shadow-lg">
            {/* Rising wispy smoke when blown */}
            {blown && (
              <g>
                {[0, 1, 2].map((i) => (
                  <motion.path
                    key={i}
                    d="M140 72 Q132 56 144 42 Q154 28 138 12"
                    fill="none"
                    stroke="#cbd5e1"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    initial={{ opacity: 0.85, y: 6, scaleY: 0.4 }}
                    animate={{ opacity: 0, y: -32 - i * 10, scaleY: 1.15 }}
                    transition={{ duration: 1.6, delay: i * 0.2, ease: "easeOut" }}
                    style={{ originX: "140px", originY: "72px" }}
                  />
                ))}
              </g>
            )}

            {/* Animated Candle Flame */}
            <AnimatePresence>
              {!blown && (
                <motion.g
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  style={{ originX: "140px", originY: "74px" }}
                >
                  {/* Outer flame */}
                  <motion.path
                    d="M140 34 C149 50 151 64 140 74 C129 64 131 50 140 34 Z"
                    fill="#fb923c"
                    animate={{
                      scaleX: [1, 0.9, 1.08, 0.96, 1],
                      scaleY: [1, 1.12, 0.94, 1.06, 1],
                      rotate: [-2, 3, -3, 2, -2],
                    }}
                    transition={{ duration: 0.75, repeat: Infinity, ease: "easeInOut" }}
                    style={{ originX: "140px", originY: "74px" }}
                  />
                  {/* Inner bright flame */}
                  <motion.path
                    d="M140 46 C145 55 146 65 140 72 C134 65 135 55 140 46 Z"
                    fill="#fef08a"
                    animate={{ scale: [1, 1.08, 0.95, 1] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    style={{ originX: "140px", originY: "72px" }}
                  />
                </motion.g>
              )}
            </AnimatePresence>

            {/* Candle Wick */}
            <line
              x1="140"
              y1="72"
              x2="140"
              y2="82"
              stroke="#475569"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Striped Pastel Candle */}
            <rect x="131" y="80" width="18" height="46" rx="5" fill="#fde68a" />
            <path d="M131 92 L149 86 L149 93 L131 99 Z" fill="#f472b6" opacity="0.7" />
            <path d="M131 108 L149 102 L149 109 L131 115 Z" fill="#f472b6" opacity="0.7" />

            {/* Top Cake Tier */}
            <rect x="74" y="124" width="132" height="52" rx="14" fill="#fbcfe8" />
            {/* White Frosting Drips (top tier) */}
            <path
              d="M74 138 Q86 156 98 138 Q110 156 122 138 Q134 156 146 138 Q158 156 170 138 Q182 156 194 138 Q200 146 206 138 L206 130 Q206 120 194 120 L86 120 Q74 120 74 130 Z"
              fill="#ffffff"
            />

            {/* Bottom Cake Tier */}
            <rect x="46" y="170" width="188" height="62" rx="16" fill="#f472b6" />
            {/* Frosting wave (bottom tier) */}
            <path
              d="M46 184 Q62 200 78 184 Q94 200 110 184 Q126 200 142 184 Q158 200 174 184 Q190 200 206 184 Q220 200 234 184 L234 174 Q234 166 222 166 L58 166 Q46 166 46 174 Z"
              fill="#fff1f2"
            />

            {/* Decorative Sprinkles & Strawberries */}
            <circle cx="94" cy="210" r="4" fill="#fde047" />
            <circle cx="140" cy="214" r="4" fill="#a5f3fc" />
            <circle cx="186" cy="208" r="4" fill="#fef08a" />
            <circle cx="116" cy="158" r="3" fill="#fb7185" />
            <circle cx="164" cy="158" r="3" fill="#a78bfa" />

            {/* Cake Stand / Plate */}
            <ellipse cx="140" cy="236" rx="112" ry="14" fill="#ffffff" />
            <rect x="122" y="242" width="36" height="14" rx="4" fill="#fce7f3" />
            <ellipse cx="140" cy="258" rx="54" ry="8" fill="#fbcfe8" />
          </svg>
        </button>
      </div>

      {/* Bottom Controls */}
      <div className="w-full space-y-3">
        <div className="flex flex-col items-center gap-3">
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={triggerBlowOut}
            disabled={blown}
            className="w-full max-w-[260px] rounded-full px-8 py-3.5 text-base font-bold text-white shadow-lg transition disabled:opacity-50"
            style={{
              background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
              boxShadow: `0 10px 24px -6px ${primaryColor}70`,
            }}
          >
            Tap to Blow 💨
          </motion.button>

          <button
            type="button"
            onClick={toggleMicrophone}
            disabled={blown}
            className="flex items-center gap-2 rounded-full border border-white/85 bg-white/70 px-5 py-2 text-xs font-semibold text-rose-600 shadow-xs backdrop-blur-md transition hover:bg-white/90 disabled:opacity-40"
          >
            {micActive ? (
              <>
                <Mic className="h-3.5 w-3.5 animate-pulse text-emerald-500" />
                <span>Listening… Blow now! ({micLevel}%)</span>
              </>
            ) : (
              <>
                <MicOff className="h-3.5 w-3.5 opacity-75" />
                <span>Or enable microphone to blow</span>
              </>
            )}
          </button>
        </div>

        {micError && (
          <p className="text-xs font-medium text-rose-500">{micError}</p>
        )}
      </div>

      {/* Dreamy "Make a wish" overlay after candle is blown */}
      <AnimatePresence>
        {blown && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            onClick={onContinue}
            className="fixed inset-0 z-40 flex cursor-pointer flex-col items-center justify-center bg-rose-950/70 px-8 text-center backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="max-w-xs space-y-4"
            >
              <Sparkles className="mx-auto h-9 w-9 text-amber-300 animate-pulse" />
              <p className="font-dancing text-4xl leading-snug text-white drop-shadow-md">
                {wishText}
              </p>
              <p className="text-xs font-medium tracking-wider text-pink-200/80 uppercase">
                Tap anywhere to continue
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
