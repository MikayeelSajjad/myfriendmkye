"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Tilt3DLayer, Tilt3DStage } from "@/components/Tilt3DStage";

interface WelcomeScreenProps {
  recipientName: string;
  welcomeImageUrl: string;
  primaryColor: string;
  secondaryColor: string;
  onContinue: () => void;
}

export default function WelcomeScreen({
  recipientName,
  welcomeImageUrl,
  primaryColor,
  secondaryColor,
  onContinue,
}: WelcomeScreenProps) {
  const [imgError, setImgError] = useState(false);
  const [noOffset, setNoOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [showNiceTry, setShowNiceTry] = useState(false);
  const arenaRef = useRef<HTMLDivElement>(null);
  const niceTryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      confetti({
        particleCount: 70,
        spread: 78,
        origin: { y: 0.55 },
        colors: [primaryColor, secondaryColor, "#facc15", "#f43f5e", "#e2e8f0"],
      });
    }, 250);
    return () => {
      clearTimeout(timer);
      if (niceTryTimerRef.current) clearTimeout(niceTryTimerRef.current);
    };
  }, [primaryColor, secondaryColor]);

  const dodgeNoButton = () => {
    const arena = arenaRef.current;
    const maxX = arena ? Math.min(115, Math.floor(arena.clientWidth / 2) - 52) : 95;
    const maxY = 58;

    let nextX = Math.round((Math.random() * 2 - 1) * maxX);
    let nextY = Math.round((Math.random() * 2 - 1) * maxY);

    if (Math.abs(nextX - noOffset.x) < 40) {
      nextX = noOffset.x >= 0 ? -maxX : maxX;
    }
    if (Math.abs(nextY - noOffset.y) < 20) {
      nextY = noOffset.y >= 0 ? -maxY : maxY;
    }

    setNoOffset({ x: nextX, y: nextY });
    setShowNiceTry(true);

    if (niceTryTimerRef.current) clearTimeout(niceTryTimerRef.current);
    niceTryTimerRef.current = setTimeout(() => {
      setShowNiceTry(false);
    }, 950);
  };

  const showCustomImage = Boolean(welcomeImageUrl?.trim()) && !imgError;

  return (
    <div className="relative flex flex-1 min-h-[100dvh] sm:min-h-[calc(100dvh-2rem)] flex-col items-center justify-between px-6 pt-20 pb-8 text-center">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="space-y-1.5"
      >
        <span className="inline-block rounded-full border border-cyan-400/35 bg-slate-900/80 px-4 py-1 text-xs font-bold tracking-widest text-cyan-300 uppercase shadow-md backdrop-blur-sm">
          ⚡ LEVEL UP ARC ⚡
        </span>
        <h1
          className="font-dancing text-4xl font-bold leading-tight sm:text-5xl"
          style={{
            color: primaryColor,
            textShadow: `0 0 24px ${primaryColor}45`,
          }}
        >
          Happy Birthday, {recipientName}
        </h1>
      </motion.div>

      {/* 3D Holographic Anime Collectible Hero Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotateX: 16 }}
        animate={{ opacity: 1, scale: 1, rotateX: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="my-3 flex items-center justify-center"
      >
        <Tilt3DStage
          maxTilt={15}
          glareColor={`${primaryColor}45`}
          className="w-[268px] sm:w-[290px]"
        >
          <div
            className="holo-sheen relative overflow-hidden rounded-3xl border-2 bg-gradient-to-br from-slate-900/95 via-[#0c1326]/95 to-slate-950/95 p-3 shadow-2xl"
            style={{
              borderColor: `${primaryColor}70`,
              boxShadow: `0 22px 45px -12px rgba(0,0,0,0.85), 0 0 28px -8px ${primaryColor}55`,
            }}
          >
            {/* Card HUD Header */}
            <Tilt3DLayer depth={36} className="mb-1.5 flex items-center justify-between px-1">
              <span
                className="rounded-md px-2 py-0.5 font-mono text-[10px] font-extrabold tracking-wider text-slate-950"
                style={{ backgroundColor: primaryColor }}
              >
                SSR // HERO
              </span>
              <span className="font-mono text-[10px] font-bold text-amber-300">
                LVL UP ⚡
              </span>
            </Tilt3DLayer>

            {/* Depth Content */}
            <Tilt3DLayer depth={26} className="flex items-center justify-center">
              {showCustomImage ? (
                <div className="relative overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={welcomeImageUrl}
                    alt={`Birthday celebration for ${recipientName}`}
                    onError={() => setImgError(true)}
                    className="h-52 w-52 rounded-xl object-cover sm:h-56 sm:w-56"
                  />
                </div>
              ) : (
                <svg viewBox="0 0 300 250" className="h-auto w-full drop-shadow-[0_14px_22px_rgba(0,0,0,0.8)]">
                  <defs>
                    <linearGradient id="auraCircleGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor={primaryColor} />
                      <stop offset="100%" stopColor={secondaryColor} />
                    </linearGradient>
                    <linearGradient id="hoodieGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1e293b" />
                      <stop offset="100%" stopColor="#090d1a" />
                    </linearGradient>
                    <linearGradient id="hairGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#1e293b" />
                      <stop offset="100%" stopColor="#020617" />
                    </linearGradient>
                  </defs>

                  <motion.circle
                    cx="150"
                    cy="122"
                    r="90"
                    fill="none"
                    stroke="url(#auraCircleGrad)"
                    strokeWidth="2.5"
                    strokeDasharray="10 7"
                    opacity="0.65"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                    style={{ originX: "150px", originY: "122px" }}
                  />
                  <circle
                    cx="150"
                    cy="122"
                    r="78"
                    fill="none"
                    stroke={primaryColor}
                    strokeWidth="1"
                    opacity="0.3"
                  />

                  <ellipse cx="150" cy="234" rx="92" ry="11" fill={primaryColor} opacity="0.24" />

                  <motion.path
                    d="M72 198 Q55 150 82 110 Q70 150 90 185 Z"
                    fill={primaryColor}
                    opacity="0.38"
                    animate={{ scaleY: [1, 1.15, 0.95, 1], opacity: [0.3, 0.58, 0.3] }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                    style={{ originX: "80px", originY: "194px" }}
                  />
                  <motion.path
                    d="M228 198 Q245 150 218 110 Q230 150 210 185 Z"
                    fill={secondaryColor}
                    opacity="0.38"
                    animate={{ scaleY: [1, 1.15, 0.95, 1], opacity: [0.3, 0.58, 0.3] }}
                    transition={{ duration: 2.1, repeat: Infinity }}
                    style={{ originX: "220px", originY: "194px" }}
                  />

                  <path
                    d="M84 228 L98 162 Q150 146 202 162 L216 228 Z"
                    fill="url(#hoodieGrad)"
                    stroke="#334155"
                    strokeWidth="2"
                  />
                  <path d="M104 170 L96 228" stroke={primaryColor} strokeWidth="2.5" opacity="0.85" />
                  <path d="M196 170 L204 228" stroke={secondaryColor} strokeWidth="2.5" opacity="0.85" />
                  <path
                    d="M114 150 L150 172 L186 150 L180 176 L150 189 L120 176 Z"
                    fill="#0f172a"
                    stroke={primaryColor}
                    strokeWidth="2"
                  />

                  <rect x="139" y="132" width="22" height="24" rx="8" fill="#f3cbb0" />

                  <path
                    d="M112 90 C112 66 188 66 188 90 L184 122 L150 144 L116 122 Z"
                    fill="#fae0cb"
                  />

                  <rect x="103" y="90" width="12" height="30" rx="5" fill="#0f172a" stroke={primaryColor} strokeWidth="2" />
                  <rect x="185" y="90" width="12" height="30" rx="5" fill="#0f172a" stroke={primaryColor} strokeWidth="2" />

                  <path d="M123 100 L142 104 L139 110 L124 108 Z" fill="#0f172a" />
                  <circle cx="133" cy="106" r="3.4" fill={primaryColor} />
                  <circle cx="131.5" cy="104.8" r="1.2" fill="#ffffff" />

                  <path d="M177 100 L158 104 L161 110 L176 108 Z" fill="#0f172a" />
                  <circle cx="167" cy="106" r="3.4" fill={primaryColor} />
                  <circle cx="165.5" cy="104.8" r="1.2" fill="#ffffff" />

                  <path d="M121 93 L143 97" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
                  <path d="M179 93 L157 97" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />

                  <path d="M150 110 L148 118 L152 119" stroke="#d4a083" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                  <path d="M140 127 Q151 132 162 125" stroke="#7c2d12" strokeWidth="2.3" fill="none" strokeLinecap="round" />

                  <path
                    d="M106 99 C100 66 118 36 150 32 C182 36 200 66 194 99 L186 82 L175 98 L165 74 L151 101 L139 75 L126 98 L115 80 Z"
                    fill="url(#hairGrad)"
                  />
                  <polygon points="150,18 138,44 162,42" fill="#0f172a" />
                  <polygon points="116,36 104,62 128,56" fill="#0f172a" />
                  <polygon points="184,36 196,62 172,56" fill="#0f172a" />
                  <path d="M138 50 L150 80" stroke={primaryColor} strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
                  <path d="M164 50 L158 76" stroke={secondaryColor} strokeWidth="2" strokeLinecap="round" opacity="0.6" />

                  <g transform="translate(115, 168)">
                    <ellipse cx="35" cy="54" rx="38" ry="8" fill="#0f172a" stroke={primaryColor} strokeWidth="1.5" />
                    <rect x="8" y="28" width="54" height="24" rx="6" fill="#1e293b" stroke={secondaryColor} strokeWidth="1.5" />
                    <path
                      d="M8 33 Q17 41 26 33 Q35 41 44 33 Q53 41 62 33 L62 28 Q62 24 56 24 L14 24 Q8 24 8 28 Z"
                      fill={primaryColor}
                    />
                    <rect x="32" y="10" width="6" height="15" rx="2" fill="#e2e8f0" />
                    <motion.ellipse
                      cx="35"
                      cy="5"
                      rx="4"
                      ry="6.5"
                      fill="#fb923c"
                      animate={{ scaleY: [1, 1.2, 0.92, 1], opacity: [0.9, 1, 0.85, 0.9] }}
                      transition={{ duration: 0.65, repeat: Infinity }}
                    />
                    <ellipse cx="35" cy="6" rx="2" ry="3.4" fill="#fef08a" />
                  </g>

                  <motion.path
                    d="M66 66 L58 78 L65 78 L61 90 L72 75 L65 75 Z"
                    fill="#facc15"
                    animate={{ opacity: [0.4, 1, 0.4], y: [0, -4, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                  />
                  <motion.path
                    d="M236 68 L228 80 L235 80 L231 92 L242 77 L235 77 Z"
                    fill={primaryColor}
                    animate={{ opacity: [0.4, 1, 0.4], y: [0, -5, 0] }}
                    transition={{ duration: 2.1, repeat: Infinity }}
                  />
                </svg>
              )}
            </Tilt3DLayer>

            {/* Card Footer Spec Bar */}
            <Tilt3DLayer depth={32} className="mt-1.5 flex items-center justify-between border-t border-slate-800/90 px-1 pt-1.5 font-mono text-[10px] text-slate-400">
              <span>POWER: MAX</span>
              <span style={{ color: primaryColor }}>AURA: 100%</span>
            </Tilt3DLayer>
          </div>
        </Tilt3DStage>
      </motion.div>

      {/* Bottom: Prompt & Yes / Dodging No buttons */}
      <motion.div
        ref={arenaRef}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.25 }}
        className="w-full space-y-4"
      >
        <p className="font-caveat text-2xl font-bold text-slate-200">
          Ready to enter the next arc?
        </p>

        <div className="relative flex min-h-[104px] items-center justify-center gap-4">
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94, y: 3 }}
            onClick={onContinue}
            className="z-10 rounded-full px-9 py-3.5 text-base font-bold text-white transition [text-shadow:0_1px_2px_rgba(0,0,0,0.45)]"
            style={{
              background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
              boxShadow: `0 6px 0 rgba(15, 23, 42, 0.9), 0 12px 28px -5px ${primaryColor}80`,
            }}
          >
            Let&apos;s Go! ⚡
          </motion.button>

          <motion.button
            type="button"
            onMouseEnter={dodgeNoButton}
            onPointerDown={(e) => {
              e.preventDefault();
              dodgeNoButton();
            }}
            onClick={(e) => {
              e.preventDefault();
              dodgeNoButton();
            }}
            animate={{ x: noOffset.x, y: noOffset.y }}
            transition={{ type: "spring", stiffness: 380, damping: 20 }}
            className="rounded-full border border-slate-700 bg-slate-900/90 px-7 py-3.5 text-sm font-semibold text-slate-300 shadow-lg backdrop-blur-sm select-none hover:border-slate-500"
          >
            {showNiceTry ? "Nice try 😏" : "No"}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
