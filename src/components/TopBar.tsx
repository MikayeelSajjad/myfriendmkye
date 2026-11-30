"use client";

import { ArrowLeft, Globe, Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";

interface TopBarProps {
  currentScreen: number;
  onBack: () => void;
  showMusicToggle: boolean;
  isMusicPlaying: boolean;
  hasMusicUrl: boolean;
  onToggleMusic: () => void;
  showLanguagePill: boolean;
  languageLabel: string;
  primaryColor: string;
}

export default function TopBar({
  currentScreen,
  onBack,
  showMusicToggle,
  isMusicPlaying,
  hasMusicUrl,
  onToggleMusic,
  showLanguagePill,
  languageLabel,
  primaryColor,
}: TopBarProps) {
  if (currentScreen < 2) return null;

  const showBack = currentScreen >= 3;

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="pointer-events-none absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-4 pt-4"
    >
      {/* Left: Back button (hidden on Screens 1 and 2) */}
      <div className="pointer-events-auto">
        {showBack && (
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={onBack}
            className="flex items-center gap-1.5 rounded-full border border-white/75 bg-white/65 px-3.5 py-1.5 text-xs font-semibold text-rose-700 shadow-sm backdrop-blur-md transition hover:bg-white/85"
            aria-label="Go back"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </motion.button>
        )}
      </div>

      {/* Right: Optional language pill & music toggle */}
      <div className="pointer-events-auto flex items-center gap-2">
        {showLanguagePill && languageLabel && (
          <span className="flex items-center gap-1 rounded-full border border-white/75 bg-white/65 px-3 py-1.5 text-xs font-semibold text-rose-700 shadow-sm backdrop-blur-md">
            <Globe className="h-3.5 w-3.5 opacity-80" />
            <span>{languageLabel}</span>
          </span>
        )}

        {showMusicToggle && (
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={onToggleMusic}
            title={
              hasMusicUrl
                ? isMusicPlaying
                  ? "Mute music"
                  : "Play music"
                : "Music toggle (no track configured)"
            }
            aria-label={isMusicPlaying ? "Mute background music" : "Play background music"}
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-white/70 shadow-sm backdrop-blur-md transition hover:bg-white/90"
            style={{ color: primaryColor }}
          >
            {isMusicPlaying ? (
              <>
                <Volume2 className="h-4 w-4" />
                <motion.span
                  className="absolute inset-0 rounded-full border"
                  style={{ borderColor: primaryColor }}
                  animate={{ scale: [1, 1.35], opacity: [0.55, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                />
              </>
            ) : (
              <VolumeX className="h-4 w-4 opacity-70" />
            )}
          </motion.button>
        )}
      </div>
    </motion.header>
  );
}
