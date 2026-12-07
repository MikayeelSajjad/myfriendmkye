"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { defaultConfig } from "@/lib/defaultConfig";
import type { SiteConfig } from "@/lib/types";
import DreamyBackground from "./DreamyBackground";
import ThreeAnimeScene from "./ThreeAnimeScene";
import TopBar from "./TopBar";
import PasscodeScreen from "./screens/PasscodeScreen";
import WelcomeScreen from "./screens/WelcomeScreen";
import BalloonsScreen from "./screens/BalloonsScreen";
import CakeScreen from "./screens/CakeScreen";
import BouquetScreen from "./screens/BouquetScreen";
import PolaroidsScreen from "./screens/PolaroidsScreen";
import LetterScreen from "./screens/LetterScreen";
import FinaleScreen from "./screens/FinaleScreen";

const SCREEN_VARIANTS = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 44 : -44,
    rotateY: direction >= 0 ? 16 : -16,
    scale: 0.93,
  }),
  center: {
    opacity: 1,
    x: 0,
    rotateY: 0,
    scale: 1,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -44 : 44,
    rotateY: direction >= 0 ? -16 : 16,
    scale: 0.93,
  }),
};

export default function BirthdayApp() {
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [screen, setScreen] = useState(1);
  const [direction, setDirection] = useState(1);
  const [replayKey, setReplayKey] = useState(0);

  // Audio playback state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [userMuted, setUserMuted] = useState(false);
  const hasInteractedRef = useRef(false);

  const [retryToken, setRetryToken] = useState(0);

  useEffect(() => {
    let active = true;
    fetch("/api/config", { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) throw new Error("Failed to load surprise configuration");
        return (await res.json()) as SiteConfig;
      })
      .then((data) => {
        if (!active) return;
        setConfig(data);
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Something went wrong");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [retryToken]);

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    setRetryToken((t) => t + 1);
  };

  // Keep document title in sync with loaded config
  useEffect(() => {
    if (config?.general.siteTitle) {
      document.title = config.general.siteTitle;
    }
  }, [config?.general.siteTitle]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const bgMusicUrl = config?.general.bgMusicUrl?.trim() ?? "";

  const ensureAudioPlaying = useCallback(() => {
    if (!bgMusicUrl || userMuted) return;

    if (!audioRef.current) {
      const audio = new Audio(bgMusicUrl);
      audio.loop = true;
      audio.volume = 0.55;
      audioRef.current = audio;
    }

    if (audioRef.current.paused) {
      audioRef.current
        .play()
        .then(() => setIsMusicPlaying(true))
        .catch(() => {
          setIsMusicPlaying(false);
        });
    }
  }, [bgMusicUrl, userMuted]);

  const handleFirstInteraction = useCallback(() => {
    if (hasInteractedRef.current) return;
    hasInteractedRef.current = true;
    ensureAudioPlaying();
  }, [ensureAudioPlaying]);

  const handleToggleMusic = useCallback(() => {
    hasInteractedRef.current = true;

    if (!bgMusicUrl) {
      setIsMusicPlaying((prev) => !prev);
      return;
    }

    if (!audioRef.current) {
      const audio = new Audio(bgMusicUrl);
      audio.loop = true;
      audio.volume = 0.55;
      audioRef.current = audio;
    }

    if (isMusicPlaying) {
      audioRef.current.pause();
      setIsMusicPlaying(false);
      setUserMuted(true);
    } else {
      setUserMuted(false);
      audioRef.current
        .play()
        .then(() => setIsMusicPlaying(true))
        .catch(() => setIsMusicPlaying(false));
    }
  }, [bgMusicUrl, isMusicPlaying]);

  const goToScreen = useCallback((nextScreen: number, dir = 1) => {
    setDirection(dir);
    setScreen(nextScreen);
  }, []);

  const handleBack = useCallback(() => {
    if (screen <= 2) return;
    goToScreen(screen - 1, -1);
  }, [goToScreen, screen]);

  const handleReplay = useCallback(() => {
    setReplayKey((k) => k + 1);
    goToScreen(1, -1);
  }, [goToScreen]);

  const primaryColor =
    config?.general.primaryColor || defaultConfig.general.primaryColor;
  const secondaryColor =
    config?.general.secondaryColor || defaultConfig.general.secondaryColor;

  return (
    <div
      className="min-h-[100dvh] w-full bg-[#03050b] sm:flex sm:items-center sm:justify-center sm:p-4"
      style={
        {
          "--primary-color": primaryColor,
          "--secondary-color": secondaryColor,
          backgroundImage: `radial-gradient(circle at 20% 20%, ${primaryColor}18 0%, transparent 42%), radial-gradient(circle at 80% 80%, ${secondaryColor}18 0%, transparent 42%)`,
        } as React.CSSProperties
      }
    >
      {/* Mobile-first container: edge-to-edge on mobile, 3D glowing dark anime frame on desktop */}
      <main
        className="perspective-1200 relative mx-auto flex min-h-[100dvh] w-full max-w-[430px] flex-col overflow-hidden bg-[#060913] sm:min-h-[calc(100dvh-2rem)] sm:rounded-[34px] sm:border sm:border-slate-700/60"
        style={{
          boxShadow: `0 24px 80px -14px ${primaryColor}38, 0 0 40px -12px ${secondaryColor}35, 0 0 0 1px rgba(148,163,184,0.16)`,
        }}
      >
        <DreamyBackground
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
        />

        <ThreeAnimeScene
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
          currentScreen={screen}
        />

        {loading && (
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 text-center">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotateY: [0, 360],
              }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="mb-4 text-5xl drop-shadow-[0_0_18px_rgba(56,189,248,0.85)]"
            >
              ⚡
            </motion.div>
            <p
              className="font-dancing text-2xl font-bold tracking-wider uppercase"
              style={{ color: primaryColor }}
            >
              Powering up 3D stage…
            </p>
          </div>
        )}

        {!loading && error && (
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-4xl">⚔️</p>
            <h2
              className="font-dancing text-2xl font-bold tracking-wide uppercase"
              style={{ color: primaryColor }}
            >
              Couldn&apos;t load the mission
            </h2>
            <p className="text-sm text-slate-400">{error}</p>
            <button
              type="button"
              onClick={handleRetry}
              className="rounded-full px-6 py-2.5 text-sm font-bold text-white shadow-lg [text-shadow:0_1px_2px_rgba(0,0,0,0.45)]"
              style={{
                background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
              }}
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && config && (
          <>
            <TopBar
              currentScreen={screen}
              onBack={handleBack}
              showMusicToggle={config.general.showMusicToggle}
              isMusicPlaying={isMusicPlaying}
              hasMusicUrl={Boolean(config.general.bgMusicUrl?.trim())}
              onToggleMusic={handleToggleMusic}
              showLanguagePill={config.general.showLanguagePill}
              languageLabel={config.general.languageLabel}
              primaryColor={primaryColor}
              secondaryColor={secondaryColor}
            />

            <motion.div
              key={`${replayKey}-screen-${screen}`}
              custom={direction}
              variants={SCREEN_VARIANTS}
              initial="enter"
              animate="center"
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative z-10 flex flex-1 flex-col"
            >
              {screen === 1 && (
                <PasscodeScreen
                  passcode={config.general.passcode}
                  primaryColor={primaryColor}
                  secondaryColor={secondaryColor}
                  onFirstInteraction={handleFirstInteraction}
                  onUnlock={() => {
                    ensureAudioPlaying();
                    goToScreen(2, 1);
                  }}
                />
              )}

              {screen === 2 && (
                <WelcomeScreen
                  recipientName={config.general.recipientName}
                  welcomeImageUrl={config.general.welcomeImageUrl}
                  primaryColor={primaryColor}
                  secondaryColor={secondaryColor}
                  onContinue={() => goToScreen(3, 1)}
                />
              )}

              {screen === 3 && (
                <BalloonsScreen
                  heading={config.balloons.heading}
                  words={config.balloons.words}
                  primaryColor={primaryColor}
                  secondaryColor={secondaryColor}
                  onContinue={() => goToScreen(4, 1)}
                />
              )}

              {screen === 4 && (
                <CakeScreen
                  heading={config.cake.heading}
                  recipientName={config.general.recipientName}
                  wishText={config.cake.wishText}
                  primaryColor={primaryColor}
                  secondaryColor={secondaryColor}
                  onContinue={() => goToScreen(5, 1)}
                />
              )}

              {screen === 5 && (
                <BouquetScreen
                  heading={config.bouquet.heading}
                  bouquetImageUrl={config.bouquet.bouquetImageUrl}
                  loveNotes={config.bouquet.loveNotes}
                  primaryColor={primaryColor}
                  secondaryColor={secondaryColor}
                  onContinue={() => goToScreen(6, 1)}
                />
              )}

              {screen === 6 && (
                <PolaroidsScreen
                  heading={config.polaroids.heading}
                  subtitle={config.polaroids.subtitle}
                  cards={config.polaroids.cards}
                  primaryColor={primaryColor}
                  secondaryColor={secondaryColor}
                  onContinue={() => goToScreen(7, 1)}
                />
              )}

              {screen === 7 && (
                <LetterScreen
                  heading={config.letter?.heading ?? defaultConfig.letter.heading}
                  tapHint={config.letter?.tapHint ?? defaultConfig.letter.tapHint}
                  greeting={config.letter?.greeting ?? defaultConfig.letter.greeting}
                  body={config.letter?.body ?? defaultConfig.letter.body}
                  signature={config.letter?.signature ?? defaultConfig.letter.signature}
                  typingSpeed={config.letter?.typingSpeed ?? defaultConfig.letter.typingSpeed}
                  primaryColor={primaryColor}
                  secondaryColor={secondaryColor}
                  onContinue={() => goToScreen(8, 1)}
                />
              )}

              {screen === 8 && (
                <FinaleScreen
                  heading={config.finale?.heading ?? defaultConfig.finale.heading}
                  tapHint={config.finale?.tapHint ?? defaultConfig.finale.tapHint}
                  title={config.finale?.title ?? defaultConfig.finale.title}
                  message={config.finale?.message ?? defaultConfig.finale.message}
                  mediaUrl={config.finale?.mediaUrl ?? defaultConfig.finale.mediaUrl}
                  ctaLabel={config.finale?.ctaLabel ?? defaultConfig.finale.ctaLabel}
                  ctaUrl={config.finale?.ctaUrl ?? defaultConfig.finale.ctaUrl}
                  primaryColor={primaryColor}
                  secondaryColor={secondaryColor}
                  onReplay={handleReplay}
                />
              )}
            </motion.div>
          </>
        )}
      </main>
    </div>
  );
}
