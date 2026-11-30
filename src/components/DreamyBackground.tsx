"use client";

import { motion } from "framer-motion";

interface DreamyBackgroundProps {
  primaryColor: string;
  secondaryColor: string;
}

const FLOATING_PARTICLES = [
  { id: 1, type: "heart", left: "8%", top: "14%", size: 16, delay: 0, duration: 7 },
  { id: 2, type: "sparkle", left: "86%", top: "18%", size: 14, delay: 1.2, duration: 5.5 },
  { id: 3, type: "confetti", left: "22%", top: "28%", size: 10, delay: 0.6, duration: 6.5 },
  { id: 4, type: "heart", left: "78%", top: "42%", size: 14, delay: 2.1, duration: 8 },
  { id: 5, type: "sparkle", left: "14%", top: "64%", size: 16, delay: 1.5, duration: 6 },
  { id: 6, type: "confetti", left: "90%", top: "70%", size: 10, delay: 0.3, duration: 7.2 },
  { id: 7, type: "heart", left: "32%", top: "84%", size: 12, delay: 2.8, duration: 7.5 },
  { id: 8, type: "sparkle", left: "66%", top: "86%", size: 14, delay: 0.9, duration: 5.8 },
  { id: 9, type: "confetti", left: "50%", top: "10%", size: 9, delay: 1.9, duration: 6.8 },
  { id: 10, type: "heart", left: "48%", top: "54%", size: 11, delay: 3.1, duration: 8.5 },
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
      {/* Dreamy pastel radial & linear wash */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 18% 12%, ${secondaryColor}2e 0%, transparent 48%),
            radial-gradient(circle at 85% 24%, ${primaryColor}22 0%, transparent 45%),
            radial-gradient(circle at 50% 88%, ${secondaryColor}26 0%, transparent 52%),
            linear-gradient(165deg, #fff6fa 0%, #ffeaf3 46%, #fff5f9 100%)
          `,
        }}
      />

      {/* Soft ambient bokeh blobs */}
      <motion.div
        className="absolute -top-16 -left-16 h-56 w-56 rounded-full blur-3xl opacity-35"
        style={{ backgroundColor: secondaryColor }}
        animate={{ scale: [1, 1.12, 1], x: [0, 12, 0], y: [0, 10, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-20 -right-16 h-64 w-64 rounded-full blur-3xl opacity-25"
        style={{ backgroundColor: primaryColor }}
        animate={{ scale: [1, 1.15, 1], x: [0, -14, 0], y: [0, -12, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating hearts, sparkles, and pastel confetti specks */}
      {FLOATING_PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{ left: p.left, top: p.top }}
          animate={{
            y: [0, -18, 0],
            x: [0, p.id % 2 === 0 ? 6 : -6, 0],
            opacity: [0.3, 0.75, 0.3],
            rotate: [0, p.id % 2 === 0 ? 15 : -15, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {p.type === "heart" && (
            <svg
              width={p.size}
              height={p.size}
              viewBox="0 0 24 24"
              fill={p.id % 2 === 0 ? primaryColor : secondaryColor}
              className="opacity-45"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
          {p.type === "sparkle" && (
            <svg
              width={p.size}
              height={p.size}
              viewBox="0 0 24 24"
              fill="#f8c8dc"
              className="opacity-70"
            >
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>
          )}
          {p.type === "confetti" && (
            <span
              className="block rounded-full opacity-50"
              style={{
                width: p.size,
                height: p.size * 0.55,
                backgroundColor:
                  p.id === 3 ? "#a5d8ff" : p.id === 6 ? "#ffd8a8" : "#d0bfff",
              }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
