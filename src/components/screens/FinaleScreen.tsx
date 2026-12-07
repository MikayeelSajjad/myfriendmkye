"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { ExternalLink, RotateCcw } from "lucide-react";
import { Tilt3DLayer, Tilt3DStage } from "@/components/Tilt3DStage";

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
      particleCount: 110,
      spread: 95,
      origin: { y: 0.55 },
      colors,
    });

    setTimeout(() => {
      confetti({
        particleCount: 60,
        angle: 60,
        spread: 68,
        origin: { x: 0.1, y: 0.65 },
        colors,
      });
      confetti({
        particleCount: 60,
        angle: 120,
        spread: 68,
        origin: { x: 0.9, y: 0.65 },
        colors,
      });
    }, 280);
  };

  const hasMedia = Boolean(mediaUrl?.trim()) && !mediaError;
  const hasCta = Boolean(ctaLabel?.trim()) && isSafeExternalUrl(ctaUrl);

  return (
    <div className="relative flex flex-1 min-h-[100dvh] sm:min-h-[calc(100dvh-2rem)] flex-col items-center justify-between px-6 pt-20 pb-8 text-center">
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
            {tapHint || "Tap to unbox the 3D drop"}
          </p>
        )}
      </motion.div>

      {/* Center: True 3D CSS Cube Mystery Crate or 3D Holographic Reveal Card */}
      <div className="perspective-1000 my-4 flex w-full flex-1 items-center justify-center">
        {!revealed ? (
          <div className="relative flex items-center justify-center">
            {/* Notification badge "1" outside preserve-3d so it always renders cleanly in front */}
            <motion.span
              animate={{ scale: [1, 1.15, 1], y: [0, -5, 0] }}
              transition={{ duration: 1.6, repeat: Infinity }}
              className="pointer-events-none absolute -top-2 -right-2 z-30 flex h-8 w-8 items-center justify-center rounded-full border-2 border-slate-900 bg-amber-400 text-xs font-extrabold text-slate-950 shadow-lg"
            >
              1
            </motion.span>

            <Tilt3DStage maxTilt={16} showGlare={false}>
              <Tilt3DLayer depth={28} className="relative">
                <motion.button
                  key="gift-box"
                  type="button"
                  onClick={handleOpenGift}
                  aria-label="Tap to open your birthday drop"
                  animate={{
                    y: [0, -10, 0],
                    rotateY: [-14, 14, -14],
                    rotateX: [14, 20, 14],
                  }}
                  transition={{
                    duration: 3.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  className="preserve-3d relative flex h-44 w-44 cursor-pointer items-center justify-center focus:outline-none"
                >
                  {/* Neon aura floor glow */}
                  <div
                    className="pointer-events-none absolute -bottom-6 h-32 w-32 rounded-full blur-2xl opacity-65"
                    style={{
                      backgroundColor: primaryColor,
                      transform: "rotateX(75deg) translateZ(-40px)",
                    }}
                  />

                {/* True 3D CSS Cube (128px x 128px x 128px) */}
                <div className="preserve-3d relative h-32 w-32">
                  {/* Front face */}
                  <div
                    className="preserve-3d absolute inset-0 flex items-center justify-center rounded-xl border-2 bg-gradient-to-br from-slate-800 to-slate-950"
                    style={{
                      transform: "translateZ(64px)",
                      borderColor: primaryColor,
                      boxShadow: `inset 0 0 24px ${primaryColor}35`,
                    }}
                  >
                    <div
                      className="h-full w-6"
                      style={{
                        background: `linear-gradient(180deg, ${primaryColor}, ${secondaryColor})`,
                      }}
                    />
                    <span className="absolute text-2xl drop-shadow-[0_0_10px_rgba(250,204,21,0.9)]">
                      ⚡
                    </span>
                  </div>

                  {/* Back face */}
                  <div
                    className="absolute inset-0 rounded-xl border-2 bg-slate-950"
                    style={{
                      transform: "rotateY(180deg) translateZ(64px)",
                      borderColor: secondaryColor,
                    }}
                  />

                  {/* Right face */}
                  <div
                    className="absolute inset-0 flex items-center justify-center rounded-xl border-2 bg-gradient-to-br from-slate-900 to-slate-950"
                    style={{
                      transform: "rotateY(90deg) translateZ(64px)",
                      borderColor: secondaryColor,
                      boxShadow: `inset 0 0 20px ${secondaryColor}30`,
                    }}
                  >
                    <div
                      className="h-full w-6"
                      style={{
                        background: `linear-gradient(180deg, ${secondaryColor}, ${primaryColor})`,
                      }}
                    />
                  </div>

                  {/* Left face */}
                  <div
                    className="absolute inset-0 flex items-center justify-center rounded-xl border-2 bg-gradient-to-br from-slate-900 to-slate-950"
                    style={{
                      transform: "rotateY(-90deg) translateZ(64px)",
                      borderColor: primaryColor,
                      boxShadow: `inset 0 0 20px ${primaryColor}30`,
                    }}
                  >
                    <div
                      className="h-full w-6"
                      style={{
                        background: `linear-gradient(180deg, ${primaryColor}, ${secondaryColor})`,
                      }}
                    />
                  </div>

                  {/* Top Lid face */}
                  <div
                    className="absolute inset-0 flex items-center justify-center rounded-xl border-2 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950"
                    style={{
                      transform: "rotateX(90deg) translateZ(64px)",
                      borderColor: primaryColor,
                      boxShadow: `0 0 26px ${primaryColor}45`,
                    }}
                  >
                    <div
                      className="h-6 w-full"
                      style={{
                        background: `linear-gradient(90deg, ${primaryColor}, ${secondaryColor})`,
                      }}
                    />
                    <div
                      className="absolute h-full w-6"
                      style={{
                        background: `linear-gradient(180deg, ${primaryColor}, ${secondaryColor})`,
                      }}
                    />
                    <div className="absolute h-8 w-8 rounded-full border-2 border-slate-900 bg-amber-400 shadow-md" />
                  </div>

                  {/* Bottom face */}
                  <div
                    className="absolute inset-0 rounded-xl bg-slate-950"
                    style={{
                      transform: "rotateX(-90deg) translateZ(64px)",
                      boxShadow: `0 0 36px ${primaryColor}70`,
                    }}
                  />
                </div>
              </motion.button>
            </Tilt3DLayer>
          </Tilt3DStage>
          </div>
        ) : (
          <Tilt3DStage
            maxTilt={11}
            glareColor={`${primaryColor}35`}
            floatAnimation={false}
            className="w-full max-w-[350px]"
          >
            <motion.div
              key="final-card"
              initial={{ opacity: 0, scale: 0.85, rotateY: 90, y: 20 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              className="holo-sheen relative w-full space-y-4 overflow-hidden rounded-3xl border-2 bg-slate-900/95 p-6 shadow-2xl backdrop-blur-md"
              style={{
                borderColor: `${primaryColor}65`,
                boxShadow: `0 22px 48px -10px rgba(0,0,0,0.88), 0 0 32px -8px ${primaryColor}55`,
              }}
            >
              <Tilt3DLayer depth={28}>
                <h2
                  className="font-dancing text-3xl font-bold sm:text-4xl"
                  style={{
                    color: primaryColor,
                    textShadow: `0 0 18px ${primaryColor}40`,
                  }}
                >
                  {title}
                </h2>
              </Tilt3DLayer>

              {hasMedia && (
                <Tilt3DLayer depth={22}>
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
                </Tilt3DLayer>
              )}

              <Tilt3DLayer depth={20}>
                <p className="whitespace-pre-line text-sm leading-relaxed font-medium text-slate-200 sm:text-base">
                  {message}
                </p>
              </Tilt3DLayer>

              {hasCta && (
                <Tilt3DLayer depth={26}>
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
                </Tilt3DLayer>
              )}
            </motion.div>
          </Tilt3DStage>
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
            whileTap={{ scale: 0.95, y: 2 }}
            onClick={onReplay}
            className="flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/90 px-6 py-2.5 text-sm font-semibold text-cyan-300 shadow-lg backdrop-blur-md transition hover:border-cyan-400/50 hover:bg-slate-800"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Replay Experience</span>
          </motion.button>
        )}
      </div>
    </div>
  );
}
