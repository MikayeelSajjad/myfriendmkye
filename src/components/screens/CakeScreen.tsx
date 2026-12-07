"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, MicOff, Sparkles } from "lucide-react";
import { Tilt3DLayer, Tilt3DStage } from "@/components/Tilt3DStage";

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
      setMicError("Microphone isn't supported here — tap the flame instead!");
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
      setMicError("Mic permission declined — no worries, just tap the flame!");
      cleanupMic();
    }
  };

  return (
    <div className="relative flex flex-1 min-h-[100dvh] sm:min-h-[calc(100dvh-2rem)] flex-col items-center justify-between px-6 pt-20 pb-8 text-center">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-1.5"
      >
        {heading && (
          <span className="inline-block rounded-full border border-cyan-400/35 bg-slate-900/80 px-3.5 py-0.5 text-xs font-bold tracking-wider text-cyan-300 uppercase shadow-md backdrop-blur-sm">
            {heading}
          </span>
        )}
        <h1
          className="font-dancing text-3xl font-bold leading-snug sm:text-4xl"
          style={{
            color: primaryColor,
            textShadow: `0 0 20px ${primaryColor}40`,
          }}
        >
          Blow the flame, {recipientName}
        </h1>
        <p className="text-sm font-medium text-slate-400">
          {blown
            ? "Wish launched into orbit ✨"
            : "Blow into your mic or tap the 3D candle flame"}
        </p>
      </motion.div>

      {/* 3D Interactive Cake Pedestal */}
      <div className="relative my-2 flex items-center justify-center">
        <Tilt3DStage maxTilt={13} showGlare={false} className="relative">
          {/* 3D Glowing Pedestal Floor Disc */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3 left-1/2 h-40 w-64 -translate-x-1/2 rounded-full border-2 opacity-50"
            style={{
              borderColor: primaryColor,
              transform: "rotateX(75deg) translateZ(-24px)",
              boxShadow: `0 0 36px ${primaryColor}55, inset 0 0 24px ${secondaryColor}45`,
            }}
          />

          <Tilt3DLayer depth={28}>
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
                    animate={{ scale: [1, 1.18, 1], opacity: [0.55, 0.9, 0.55] }}
                    transition={{ duration: 1.4, repeat: Infinity }}
                    className="pointer-events-none absolute top-0 left-1/2 h-28 w-28 -translate-x-1/2 rounded-full bg-amber-400/50 blur-2xl"
                  />
                )}
              </AnimatePresence>

              <svg viewBox="0 0 280 280" className="h-auto w-full drop-shadow-[0_18px_28px_rgba(0,0,0,0.8)]">
                {/* Rising wispy smoke when blown */}
                {blown && (
                  <g>
                    {[0, 1, 2].map((i) => (
                      <motion.path
                        key={i}
                        d="M140 72 Q132 56 144 42 Q154 28 138 12"
                        fill="none"
                        stroke="#94a3b8"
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
                      <motion.path
                        d="M140 32 C150 50 152 64 140 74 C128 64 130 50 140 32 Z"
                        fill="#fb923c"
                        animate={{
                          scaleX: [1, 0.9, 1.08, 0.96, 1],
                          scaleY: [1, 1.12, 0.94, 1.06, 1],
                          rotate: [-2, 3, -3, 2, -2],
                        }}
                        transition={{ duration: 0.75, repeat: Infinity, ease: "easeInOut" }}
                        style={{ originX: "140px", originY: "74px" }}
                      />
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

                <line
                  x1="140"
                  y1="72"
                  x2="140"
                  y2="82"
                  stroke="#cbd5e1"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* Striped Cyber Candle */}
                <rect x="131" y="80" width="18" height="46" rx="5" fill="#1e293b" stroke={primaryColor} strokeWidth="1.5" />
                <path d="M131 92 L149 86 L149 93 L131 99 Z" fill={primaryColor} opacity="0.85" />
                <path d="M131 108 L149 102 L149 109 L131 115 Z" fill={secondaryColor} opacity="0.85" />

                {/* Top Cake Tier with 3D bevel highlight */}
                <rect x="74" y="124" width="132" height="52" rx="14" fill="#1e293b" stroke="#475569" strokeWidth="2" />
                <path
                  d="M74 138 Q86 156 98 138 Q110 156 122 138 Q134 156 146 138 Q158 156 170 138 Q182 156 194 138 Q200 146 206 138 L206 130 Q206 120 194 120 L86 120 Q74 120 74 130 Z"
                  fill={primaryColor}
                />

                {/* Bottom Cake Tier */}
                <rect x="46" y="170" width="188" height="62" rx="16" fill="#0f172a" stroke="#334155" strokeWidth="2" />
                <path
                  d="M46 184 Q62 200 78 184 Q94 200 110 184 Q126 200 142 184 Q158 200 174 184 Q190 200 206 184 Q220 200 234 184 L234 174 Q234 166 222 166 L58 166 Q46 166 46 174 Z"
                  fill={secondaryColor}
                />

                <circle cx="94" cy="210" r="4" fill="#facc15" />
                <circle cx="140" cy="214" r="4" fill={primaryColor} />
                <circle cx="186" cy="208" r="4" fill="#34d399" />
                <circle cx="116" cy="158" r="3" fill="#facc15" />
                <circle cx="164" cy="158" r="3" fill="#e2e8f0" />

                {/* Dark Metallic Cake Stand */}
                <ellipse cx="140" cy="236" rx="112" ry="14" fill="#1e293b" stroke={primaryColor} strokeWidth="1.8" />
                <rect x="122" y="242" width="36" height="14" rx="4" fill="#0f172a" />
                <ellipse cx="140" cy="258" rx="54" ry="8" fill="#1e293b" />
              </svg>
            </button>
          </Tilt3DLayer>
        </Tilt3DStage>
      </div>

      {/* Bottom Controls */}
      <div className="w-full space-y-3">
        <div className="flex flex-col items-center gap-3">
          <motion.button
            type="button"
            whileTap={{ scale: 0.95, y: 3 }}
            onClick={triggerBlowOut}
            disabled={blown}
            className="w-full max-w-[260px] rounded-full px-8 py-3.5 text-base font-bold text-white transition disabled:opacity-50 [text-shadow:0_1px_2px_rgba(0,0,0,0.45)]"
            style={{
              background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
              boxShadow: `0 6px 0 rgba(15, 23, 42, 0.9), 0 12px 28px -6px ${primaryColor}80`,
            }}
          >
            Tap to Blow 💨
          </motion.button>

          <button
            type="button"
            onClick={toggleMicrophone}
            disabled={blown}
            className="flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-5 py-2 text-xs font-semibold text-slate-300 shadow-md backdrop-blur-md transition hover:border-cyan-400/50 hover:bg-slate-800/90 disabled:opacity-40"
          >
            {micActive ? (
              <>
                <Mic className="h-3.5 w-3.5 animate-pulse text-emerald-400" />
                <span>Listening… Blow now! ({micLevel}%)</span>
              </>
            ) : (
              <>
                <MicOff className="h-3.5 w-3.5 text-cyan-400 opacity-85" />
                <span>Or enable microphone to blow</span>
              </>
            )}
          </button>
        </div>

        {micError && (
          <p className="text-xs font-medium text-rose-400">{micError}</p>
        )}
      </div>

      {/* Midnight Anime Wish Overlay after candle is blown */}
      <AnimatePresence>
        {blown && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            onClick={onContinue}
            className="fixed inset-0 z-40 flex cursor-pointer flex-col items-center justify-center bg-[#03050d]/85 px-8 text-center backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, rotateX: 16, y: 12 }}
              animate={{ scale: 1, opacity: 1, rotateX: 0, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="max-w-xs space-y-4"
            >
              <Sparkles className="mx-auto h-9 w-9 text-amber-300 animate-pulse" />
              <p
                className="font-dancing text-3xl font-bold leading-snug text-white sm:text-4xl"
                style={{ textShadow: `0 0 24px ${primaryColor}80` }}
              >
                {wishText}
              </p>
              <p className="text-xs font-semibold tracking-widest text-cyan-300/80 uppercase">
                Tap anywhere to continue
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
