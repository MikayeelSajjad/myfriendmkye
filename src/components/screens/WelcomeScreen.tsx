"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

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

  // Celebration confetti burst on arrival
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
    <div className="relative flex flex-1 min-h-[100dvh] sm:min-h-[calc(100dvh-2rem)] flex-col items-center justify-between px-6 pt-20 pb-10 text-center">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="space-y-2"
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

      {/* Dark Anime Boy Hero Illustration (or custom image) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, delay: 0.12 }}
        className="my-4 flex items-center justify-center"
      >
        {showCustomImage ? (
          <div
            className="relative overflow-hidden rounded-3xl border-2 bg-slate-900/80 p-1.5 shadow-2xl backdrop-blur-sm"
            style={{ borderColor: `${primaryColor}70` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={welcomeImageUrl}
              alt={`Birthday celebration for ${recipientName}`}
              onError={() => setImgError(true)}
              className="h-56 w-56 rounded-2xl object-cover sm:h-64 sm:w-64"
            />
          </div>
        ) : (
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            className="w-64 sm:w-72"
          >
            {/* Dark Shonen Anime Hero with Aura Ring & Cyber Birthday Flame */}
            <svg viewBox="0 0 300 265" className="h-auto w-full drop-shadow-[0_14px_26px_rgba(0,0,0,0.75)]">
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

              {/* Glowing Anime Magic / Energy Circle Backdrop */}
              <motion.circle
                cx="150"
                cy="128"
                r="94"
                fill="none"
                stroke="url(#auraCircleGrad)"
                strokeWidth="2.5"
                strokeDasharray="10 7"
                opacity="0.6"
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                style={{ originX: "150px", originY: "128px" }}
              />
              <circle
                cx="150"
                cy="128"
                r="82"
                fill="none"
                stroke={primaryColor}
                strokeWidth="1"
                opacity="0.3"
              />

              {/* Ground neon shadow */}
              <ellipse cx="150" cy="244" rx="95" ry="12" fill={primaryColor} opacity="0.22" />

              {/* Anime aura flames */}
              <motion.path
                d="M72 205 Q55 155 82 115 Q70 155 90 190 Z"
                fill={primaryColor}
                opacity="0.35"
                animate={{ scaleY: [1, 1.15, 0.95, 1], opacity: [0.3, 0.55, 0.3] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                style={{ originX: "80px", originY: "200px" }}
              />
              <motion.path
                d="M228 205 Q245 155 218 115 Q230 155 210 190 Z"
                fill={secondaryColor}
                opacity="0.35"
                animate={{ scaleY: [1, 1.15, 0.95, 1], opacity: [0.3, 0.55, 0.3] }}
                transition={{ duration: 2.1, repeat: Infinity }}
                style={{ originX: "220px", originY: "200px" }}
              />

              {/* Tech Hoodie Shoulders & Torso */}
              <path
                d="M84 236 L98 168 Q150 152 202 168 L216 236 Z"
                fill="url(#hoodieGrad)"
                stroke="#334155"
                strokeWidth="2"
              />
              {/* Neon hoodie accent stripes */}
              <path d="M104 176 L96 236" stroke={primaryColor} strokeWidth="2.5" opacity="0.8" />
              <path d="M196 176 L204 236" stroke={secondaryColor} strokeWidth="2.5" opacity="0.8" />
              {/* High Anime Collar */}
              <path
                d="M114 156 L150 178 L186 156 L180 182 L150 195 L120 182 Z"
                fill="#0f172a"
                stroke={primaryColor}
                strokeWidth="2"
              />

              {/* Neck */}
              <rect x="139" y="138" width="22" height="24" rx="8" fill="#f3cbb0" />

              {/* Anime Face (sharp jawline) */}
              <path
                d="M112 96 C112 72 188 72 188 96 L184 128 L150 150 L116 128 Z"
                fill="#fae0cb"
              />

              {/* Headphones around ears */}
              <rect x="103" y="96" width="12" height="30" rx="5" fill="#0f172a" stroke={primaryColor} strokeWidth="2" />
              <rect x="185" y="96" width="12" height="30" rx="5" fill="#0f172a" stroke={primaryColor} strokeWidth="2" />

              {/* Sharp Anime Eyes with glowing cyan iris */}
              <path d="M123 106 L142 110 L139 116 L124 114 Z" fill="#0f172a" />
              <circle cx="133" cy="112" r="3.4" fill={primaryColor} />
              <circle cx="131.5" cy="110.8" r="1.2" fill="#ffffff" />

              <path d="M177 106 L158 110 L161 116 L176 114 Z" fill="#0f172a" />
              <circle cx="167" cy="112" r="3.4" fill={primaryColor} />
              <circle cx="165.5" cy="110.8" r="1.2" fill="#ffffff" />

              {/* Confident Anime Eyebrows */}
              <path d="M121 99 L143 103" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
              <path d="M179 99 L157 103" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />

              {/* Nose & Confident Smirk */}
              <path d="M150 116 L148 124 L152 125" stroke="#d4a083" strokeWidth="1.8" fill="none" strokeLinecap="round" />
              <path d="M140 133 Q151 138 162 131" stroke="#7c2d12" strokeWidth="2.3" fill="none" strokeLinecap="round" />

              {/* Spiky Dark Anime Hair */}
              <path
                d="M106 105 C100 72 118 42 150 38 C182 42 200 72 194 105 L186 88 L175 104 L165 80 L151 107 L139 81 L126 104 L115 86 Z"
                fill="url(#hairGrad)"
              />
              {/* Extra anime hair spikes */}
              <polygon points="150,24 138,50 162,48" fill="#0f172a" />
              <polygon points="116,42 104,68 128,62" fill="#0f172a" />
              <polygon points="184,42 196,68 172,62" fill="#0f172a" />
              {/* Cyan hair highlight */}
              <path d="M138 56 L150 86" stroke={primaryColor} strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
              <path d="M164 56 L158 82" stroke={secondaryColor} strokeWidth="2" strokeLinecap="round" opacity="0.6" />

              {/* Cyber Birthday Cake held in front */}
              <g transform="translate(115, 174)">
                <ellipse cx="35" cy="54" rx="38" ry="8" fill="#0f172a" stroke={primaryColor} strokeWidth="1.5" />
                <rect x="8" y="28" width="54" height="24" rx="6" fill="#1e293b" stroke={secondaryColor} strokeWidth="1.5" />
                <path
                  d="M8 33 Q17 41 26 33 Q35 41 44 33 Q53 41 62 33 L62 28 Q62 24 56 24 L14 24 Q8 24 8 28 Z"
                  fill={primaryColor}
                />
                {/* Candle */}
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

              {/* Floating Lightning Sparks */}
              <motion.path
                d="M66 72 L58 84 L65 84 L61 96 L72 81 L65 81 Z"
                fill="#facc15"
                animate={{ opacity: [0.4, 1, 0.4], y: [0, -4, 0] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              />
              <motion.path
                d="M236 74 L228 86 L235 86 L231 98 L242 83 L235 83 Z"
                fill={primaryColor}
                animate={{ opacity: [0.4, 1, 0.4], y: [0, -5, 0] }}
                transition={{ duration: 2.1, repeat: Infinity }}
              />
            </svg>
          </motion.div>
        )}
      </motion.div>

      {/* Bottom: Prompt & Yes / Dodging No buttons */}
      <motion.div
        ref={arenaRef}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.25 }}
        className="w-full space-y-5"
      >
        <p className="font-caveat text-2xl font-bold text-slate-200">
          Ready to enter the next arc?
        </p>

        <div className="relative flex min-h-[112px] items-center justify-center gap-4">
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            onClick={onContinue}
            className="z-10 rounded-full px-9 py-3.5 text-base font-bold text-white shadow-lg transition [text-shadow:0_1px_2px_rgba(0,0,0,0.45)]"
            style={{
              background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
              boxShadow: `0 10px 28px -5px ${primaryColor}75`,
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
            className="rounded-full border border-slate-700 bg-slate-900/85 px-7 py-3.5 text-sm font-semibold text-slate-300 shadow-md backdrop-blur-sm select-none hover:border-slate-500"
          >
            {showNiceTry ? "Nice try 😏" : "No"}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
