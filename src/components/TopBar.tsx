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
  secondaryColor?: string;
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
  secondaryColor = "#8b5cf6",
}: TopBarProps) {
  if (currentScreen < 2) return null;

  const showBack = currentScreen >= 3;
  const totalScreens = 8;
  const progressPct = Math.round(((currentScreen - 1) / (totalScreens - 1)) * 100);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="pointer-events-none absolute top-0 left-0 right-0 z-30 flex items-center justify-between gap-2 px-4 pt-4"
    >
      {/* Left: Back button (hidden on Screens 1 and 2) */}
      <div className="pointer-events-auto min-w-[72px]">
        {showBack && (
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={onBack}
            className="flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs font-semibold text-slate-200 shadow-lg backdrop-blur-md transition hover:border-cyan-400/50 hover:bg-slate-800/90"
            aria-label="Go back"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-cyan-300" />
            <span>Back</span>
          </motion.button>
        )}
      </div>

      {/* Center: Anime HUD Arc Progress */}
      <div className="flex flex-col items-center gap-1 rounded-full border border-slate-700/70 bg-slate-900/75 px-3 py-1 backdrop-blur-md shadow-md">
        <span className="font-mono text-[10px] font-bold tracking-widest text-slate-300">
          ARC 0{currentScreen} <span className="text-slate-500">/ 0{totalScreens}</span>
        </span>
        <div className="h-1 w-16 overflow-hidden rounded-full bg-slate-800">
          <motion.div
            className="h-full rounded-full"
            initial={false}
            animate={{ width: `${progressPct}%` }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            style={{
              background: `linear-gradient(90deg, ${primaryColor}, ${secondaryColor})`,
              boxShadow: `0 0 8px ${primaryColor}`,
            }}
          />
        </div>
      </div>

      {/* Right: Optional language pill & music toggle */}
      <div className="pointer-events-auto flex min-w-[72px] items-center justify-end gap-2">
        {showLanguagePill && languageLabel && (
          <span className="flex items-center gap-1 rounded-full border border-slate-700/80 bg-slate-900/80 px-2.5 py-1.5 text-xs font-semibold text-cyan-200 shadow-lg backdrop-blur-md">
            <Globe className="h-3.5 w-3.5 opacity-80" />
            <span>{languageLabel}</span>
          </span>
        )}

        {showMusicToggle && (
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={onToggleMusic}
            title={
              hasMusicUrl
                ? isMusicPlaying
                  ? "Mute music"
                  : "Play music"
                : "Music toggle (no track configured)"
            }
            aria-label={isMusicPlaying ? "Mute background music" : "Play background music"}
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/80 shadow-lg backdrop-blur-md transition hover:border-cyan-400/50 hover:bg-slate-800/90"
            style={{ color: primaryColor }}
          >
            {isMusicPlaying ? (
              <>
                <Volume2 className="h-4 w-4" />
                <motion.span
                  className="absolute inset-0 rounded-full border"
                  style={{ borderColor: primaryColor }}
                  animate={{ scale: [1, 1.38], opacity: [0.65, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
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
