"use client";

import { motion } from "framer-motion";

interface DreamyBackgroundProps {
  primaryColor: string;
  secondaryColor: string;
}

const ANIME_PARTICLES = [
  { id: 1, type: "star", left: "8%", top: "14%", size: 16, delay: 0, duration: 6.5 },
  { id: 2, type: "shard", left: "86%", top: "18%", size: 12, delay: 1.2, duration: 5.5 },
  { id: 3, type: "ember", left: "22%", top: "28%", size: 8, delay: 0.6, duration: 6.2 },
  { id: 4, type: "star", left: "78%", top: "42%", size: 14, delay: 2.1, duration: 7.4 },
  { id: 5, type: "shard", left: "14%", top: "64%", size: 14, delay: 1.5, duration: 5.8 },
  { id: 6, type: "ember", left: "90%", top: "70%", size: 8, delay: 0.3, duration: 6.8 },
  { id: 7, type: "star", left: "32%", top: "84%", size: 12, delay: 2.8, duration: 7.1 },
  { id: 8, type: "shard", left: "66%", top: "86%", size: 13, delay: 0.9, duration: 5.4 },
  { id: 9, type: "ember", left: "50%", top: "10%", size: 7, delay: 1.9, duration: 6.4 },
  { id: 10, type: "star", left: "48%", top: "54%", size: 11, delay: 3.1, duration: 7.8 },
  { id: 11, type: "ember", left: "68%", top: "26%", size: 6, delay: 1.4, duration: 5.2 },
  { id: 12, type: "shard", left: "28%", top: "48%", size: 10, delay: 2.4, duration: 6.9 },
] as const;

export default function DreamyBackground({
  primaryColor,
  secondaryColor,
}: DreamyBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Dark anime midnight & neon aura wash */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 18% 12%, ${primaryColor}26 0%, transparent 48%),
            radial-gradient(circle at 86% 24%, ${secondaryColor}2b 0%, transparent 46%),
            radial-gradient(circle at 50% 88%, ${primaryColor}1e 0%, transparent 52%),
            linear-gradient(168deg, #050711 0%, #0a0f1f 48%, #070913 100%)
          `,
        }}
      />

      {/* Subtle cyber-manga grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(148, 163, 184, 0.45) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(148, 163, 184, 0.45) 1px, transparent 1px)
          `,
          backgroundSize: "34px 34px",
        }}
      />

      {/* Diagonal anime speed-line streaks */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            -35deg,
            transparent,
            transparent 28px,
            ${primaryColor} 28px,
            ${primaryColor} 29px
          )`,
        }}
      />

      {/* Ambient neon aura blobs */}
      <motion.div
        className="absolute -top-20 -left-20 h-64 w-64 rounded-full blur-3xl opacity-25"
        style={{ backgroundColor: primaryColor }}
        animate={{ scale: [1, 1.15, 1], x: [0, 14, 0], y: [0, 10, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full blur-3xl opacity-25"
        style={{ backgroundColor: secondaryColor }}
        animate={{ scale: [1, 1.18, 1], x: [0, -14, 0], y: [0, -12, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating anime energy sparks, diamond shards, and embers */}
      {ANIME_PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{ left: p.left, top: p.top }}
          animate={{
            y: [0, -22, 0],
            x: [0, p.id % 2 === 0 ? 7 : -7, 0],
            opacity: [0.25, 0.85, 0.25],
            rotate: [0, p.id % 2 === 0 ? 25 : -25, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {p.type === "star" && (
            <svg
              width={p.size}
              height={p.size}
              viewBox="0 0 24 24"
              fill={p.id % 2 === 0 ? primaryColor : secondaryColor}
              className="opacity-70 drop-shadow-[0_0_6px_rgba(56,189,248,0.6)]"
            >
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>
          )}
          {p.type === "shard" && (
            <svg
              width={p.size}
              height={p.size}
              viewBox="0 0 24 24"
              fill="none"
              stroke={p.id % 2 === 0 ? "#e2e8f0" : primaryColor}
              strokeWidth="2"
              className="opacity-55"
            >
              <polygon points="12,2 21,12 12,22 3,12" />
            </svg>
          )}
          {p.type === "ember" && (
            <span
              className="block rounded-full"
              style={{
                width: p.size,
                height: p.size,
                backgroundColor:
                  p.id === 3 ? primaryColor : p.id === 6 ? "#facc15" : secondaryColor,
                boxShadow: `0 0 10px ${p.id === 6 ? "#facc15" : primaryColor}`,
              }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
