"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { defaultConfig } from "@/lib/defaultConfig";
import type { SiteConfig } from "@/lib/types";
import DreamyBackground from "./DreamyBackground";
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
    x: direction >= 0 ? 32 : -32,
    scale: 0.98,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -32 : 32,
    scale: 0.98,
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
          // Autoplay blocked or invalid URL — fail gracefully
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
      // Graceful fallback when no track URL is configured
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
      className="min-h-[100dvh] w-full bg-gradient-to-br from-rose-100 via-pink-50 to-fuchsia-100 sm:flex sm:items-center sm:justify-center sm:p-4"
      style={
        {
          "--primary-color": primaryColor,
          "--secondary-color": secondaryColor,
        } as React.CSSProperties
      }
    >
      {/* Mobile-first container: edge-to-edge on mobile, soft glowing rounded frame on desktop */}
      <main
        className="relative mx-auto flex min-h-[100dvh] w-full max-w-[430px] flex-col overflow-hidden sm:min-h-[calc(100dvh-2rem)] sm:rounded-[36px] sm:border sm:border-white/90"
        style={{
          boxShadow: `0 24px 70px -15px ${primaryColor}38, 0 0 0 1px rgba(255,255,255,0.6)`,
        }}
      >
        <DreamyBackground
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
        />

        {loading && (
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 text-center">
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
              className="mb-4 text-5xl"
            >
              🎀
            </motion.div>
            <p
              className="font-dancing text-3xl"
              style={{ color: primaryColor }}
            >
              Preparing your surprise…
            </p>
          </div>
        )}

        {!loading && error && (
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-4xl">💌</p>
            <h2
              className="font-dancing text-3xl"
              style={{ color: primaryColor }}
            >
              Couldn&apos;t open your surprise yet
            </h2>
            <p className="text-sm text-rose-600/80">{error}</p>
            <button
              type="button"
              onClick={handleRetry}
              className="rounded-full px-6 py-2.5 text-sm font-bold text-white shadow-md"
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
            />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`${replayKey}-screen-${screen}`}
                custom={direction}
                variants={SCREEN_VARIANTS}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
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
                    heading={config.letter.heading}
                    tapHint={config.letter.tapHint}
                    greeting={config.letter.greeting}
                    body={config.letter.body}
                    signature={config.letter.signature}
                    typingSpeed={config.letter.typingSpeed}
                    primaryColor={primaryColor}
                    secondaryColor={secondaryColor}
                    onContinue={() => goToScreen(8, 1)}
                  />
                )}

                {screen === 8 && (
                  <FinaleScreen
                    heading={config.finale.heading}
                    tapHint={config.finale.tapHint}
                    title={config.finale.title}
                    message={config.finale.message}
                    mediaUrl={config.finale.mediaUrl}
                    ctaLabel={config.finale.ctaLabel}
                    ctaUrl={config.finale.ctaUrl}
                    primaryColor={primaryColor}
                    secondaryColor={secondaryColor}
                    onReplay={handleReplay}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </>
        )}
      </main>
    </div>
  );
}
