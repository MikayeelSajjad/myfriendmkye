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
  const [dodgeCount, setDodgeCount] = useState(0);
  const arenaRef = useRef<HTMLDivElement>(null);

  // Celebration confetti burst on arrival
  useEffect(() => {
    const timer = setTimeout(() => {
      confetti({
        particleCount: 70,
        spread: 75,
        origin: { y: 0.55 },
        colors: ["#ff6fb7", "#f472b6", "#fde047", "#c4b5fd", "#ffffff"],
      });
    }, 250);
    return () => clearTimeout(timer);
  }, []);

  const dodgeNoButton = () => {
    const arena = arenaRef.current;
    const maxX = arena ? Math.min(115, Math.floor(arena.clientWidth / 2) - 52) : 95;
    const maxY = 58;

    // Pick a distinct jump away from the current spot
    let nextX = Math.round((Math.random() * 2 - 1) * maxX);
    let nextY = Math.round((Math.random() * 2 - 1) * maxY);

    if (Math.abs(nextX - noOffset.x) < 40) {
      nextX = noOffset.x >= 0 ? -maxX : maxX;
    }
    if (Math.abs(nextY - noOffset.y) < 20) {
      nextY = noOffset.y >= 0 ? -maxY : maxY;
    }

    setNoOffset({ x: nextX, y: nextY });
    setDodgeCount((c) => c + 1);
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
        <span className="inline-block rounded-full border border-white/80 bg-white/70 px-4 py-1 text-xs font-semibold tracking-wider text-rose-500 uppercase shadow-xs backdrop-blur-sm">
          ✨ Special Day ✨
        </span>
        <h1
          className="font-dancing text-4xl leading-tight sm:text-5xl"
          style={{ color: primaryColor }}
        >
          Happy Birthday, {recipientName}
        </h1>
      </motion.div>

      {/* Cute birthday illustration (or custom image) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, delay: 0.12 }}
        className="my-4 flex items-center justify-center"
      >
        {showCustomImage ? (
          <div className="relative overflow-hidden rounded-3xl border-4 border-white/90 bg-white/60 p-1.5 shadow-xl backdrop-blur-sm">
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
            transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-64 sm:w-72"
          >
            {/* Cute Pastel Bears with Party Hats & Birthday Cake SVG */}
            <svg viewBox="0 0 320 260" className="h-auto w-full drop-shadow-md">
              {/* Soft ground shadow */}
              <ellipse cx="160" cy="238" rx="120" ry="14" fill="#f9a8d4" opacity="0.28" />

              {/* Left Cute Bear */}
              <g transform="translate(22, 34)">
                {/* Party hat */}
                <polygon points="58,0 38,40 78,40" fill="#a5d8ff" />
                <path d="M46,24 L70,24" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
                <circle cx="58" cy="0" r="6" fill="#fde047" />
                {/* Ears */}
                <circle cx="34" cy="48" r="14" fill="#f5d0b5" />
                <circle cx="34" cy="48" r="8" fill="#fbcfe8" />
                <circle cx="82" cy="48" r="14" fill="#f5d0b5" />
                <circle cx="82" cy="48" r="8" fill="#fbcfe8" />
                {/* Head */}
                <circle cx="58" cy="68" r="32" fill="#f5d0b5" />
                {/* Cheeks */}
                <ellipse cx="40" cy="75" rx="6" ry="3.5" fill="#fda4af" opacity="0.7" />
                <ellipse cx="76" cy="75" rx="6" ry="3.5" fill="#fda4af" opacity="0.7" />
                {/* Eyes & Smile */}
                <circle cx="46" cy="64" r="3.5" fill="#4a3030" />
                <circle cx="70" cy="64" r="3.5" fill="#4a3030" />
                <circle cx="45" cy="62.5" r="1.2" fill="#ffffff" />
                <circle cx="69" cy="62.5" r="1.2" fill="#ffffff" />
                <ellipse cx="58" cy="72" rx="8" ry="6" fill="#fff7ed" />
                <circle cx="58" cy="70" r="2.8" fill="#4a3030" />
                <path d="M54 75 Q58 79 62 75" stroke="#4a3030" strokeWidth="2" fill="none" strokeLinecap="round" />
                {/* Body */}
                <ellipse cx="58" cy="126" rx="28" ry="34" fill="#f5d0b5" />
                <ellipse cx="58" cy="128" rx="16" ry="20" fill="#fff7ed" />
                {/* Waving arm */}
                <ellipse cx="26" cy="108" rx="11" ry="18" transform="rotate(-35 26 108)" fill="#f5d0b5" />
                <ellipse cx="86" cy="120" rx="10" ry="16" transform="rotate(20 86 120)" fill="#f5d0b5" />
              </g>

              {/* Right Cute Bear (pinkish cream) */}
              <g transform="translate(182, 36)">
                {/* Party hat */}
                <polygon points="58,0 38,40 78,40" fill="#fbcfe8" />
                <circle cx="54" cy="22" r="3" fill="#ffffff" />
                <circle cx="64" cy="30" r="3" fill="#fde047" />
                <circle cx="58" cy="0" r="6" fill={primaryColor} />
                {/* Ears */}
                <circle cx="34" cy="48" r="14" fill="#ffe4e6" />
                <circle cx="34" cy="48" r="8" fill="#fda4af" />
                <circle cx="82" cy="48" r="14" fill="#ffe4e6" />
                <circle cx="82" cy="48" r="8" fill="#fda4af" />
                {/* Head */}
                <circle cx="58" cy="68" r="32" fill="#ffe4e6" />
                {/* Cheeks */}
                <ellipse cx="40" cy="75" rx="6" ry="3.5" fill="#fb7185" opacity="0.55" />
                <ellipse cx="76" cy="75" rx="6" ry="3.5" fill="#fb7185" opacity="0.55" />
                {/* Happy Eyes */}
                <path d="M42 65 Q46 60 50 65" stroke="#4a3030" strokeWidth="2.6" fill="none" strokeLinecap="round" />
                <path d="M66 65 Q70 60 74 65" stroke="#4a3030" strokeWidth="2.6" fill="none" strokeLinecap="round" />
                <ellipse cx="58" cy="72" rx="8" ry="6" fill="#ffffff" />
                <circle cx="58" cy="70" r="2.8" fill="#4a3030" />
                <path d="M54 75 Q58 79 62 75" stroke="#4a3030" strokeWidth="2" fill="none" strokeLinecap="round" />
                {/* Body */}
                <ellipse cx="58" cy="126" rx="28" ry="34" fill="#ffe4e6" />
                <ellipse cx="58" cy="128" rx="16" ry="20" fill="#ffffff" />
                <ellipse cx="30" cy="120" rx="10" ry="16" transform="rotate(-20 30 120)" fill="#ffe4e6" />
                <ellipse cx="90" cy="108" rx="11" ry="18" transform="rotate(35 90 108)" fill="#ffe4e6" />
              </g>

              {/* Center Birthday Cake */}
              <g transform="translate(110, 128)">
                {/* Plate */}
                <ellipse cx="50" cy="96" rx="52" ry="10" fill="#ffffff" />
                {/* Bottom Tier */}
                <rect x="12" y="60" width="76" height="34" rx="10" fill="#f9a8d4" />
                {/* Top Tier */}
                <rect x="20" y="34" width="60" height="28" rx="8" fill="#fbcfe8" />
                {/* Frosting drips */}
                <path
                  d="M20 42 Q28 52 35 42 Q42 52 50 42 Q58 52 65 42 Q72 52 80 42 L80 34 Q80 30 74 30 L26 30 Q20 30 20 34 Z"
                  fill="#ffffff"
                />
                {/* Sprinkles */}
                <circle cx="34" cy="74" r="2.5" fill="#fde047" />
                <circle cx="50" cy="79" r="2.5" fill="#a5d8ff" />
                <circle cx="67" cy="73" r="2.5" fill="#ffffff" />
                {/* Candle */}
                <rect x="46" y="10" width="8" height="22" rx="3" fill="#fde68a" />
                <motion.ellipse
                  cx="50"
                  cy="4"
                  rx="4.5"
                  ry="7"
                  fill="#fb923c"
                  animate={{ scaleY: [1, 1.18, 0.95, 1], opacity: [0.9, 1, 0.85, 0.9] }}
                  transition={{ duration: 0.7, repeat: Infinity }}
                />
                <ellipse cx="50" cy="5" rx="2.2" ry="3.8" fill="#fef08a" />
              </g>

              {/* Floating heart between bears */}
              <motion.path
                d="M160 66 C160 66 146 56 146 47 C146 42 150 39 154 39 C157 39 159 41 160 43 C161 41 163 39 166 39 C170 39 174 42 174 47 C174 56 160 66 160 66 Z"
                fill={primaryColor}
                animate={{ scale: [1, 1.18, 1], y: [0, -4, 0] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                style={{ originX: "160px", originY: "52px" }}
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
        <p className="font-caveat text-2xl font-semibold text-rose-700">
          Are you excited for what&apos;s next?
        </p>

        <div className="relative flex min-h-[112px] items-center justify-center gap-4">
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            onClick={onContinue}
            className="z-10 rounded-full px-9 py-3.5 text-base font-bold text-white shadow-lg transition"
            style={{
              background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
              boxShadow: `0 10px 25px -5px ${primaryColor}70`,
            }}
          >
            Yes! 💖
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
            className="rounded-full border border-rose-200 bg-white/80 px-7 py-3.5 text-sm font-semibold text-rose-500 shadow-sm backdrop-blur-sm select-none"
          >
            {dodgeCount >= 3 ? "Nice try 😜" : "No"}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
