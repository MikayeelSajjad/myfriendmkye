"use client";

import type { SiteConfig } from "@/lib/types";
import {
  AudioUploadField,
  ColorField,
  FieldGroup,
  MediaUploadField,
  TextInput,
  ToggleSwitch,
} from "../FormControls";

interface GeneralThemeTabProps {
  config: SiteConfig;
  onChange: (next: SiteConfig) => void;
}

export default function GeneralThemeTab({
  config,
  onChange,
}: GeneralThemeTabProps) {
  const { general } = config;

  const updateGeneral = <K extends keyof SiteConfig["general"]>(
    key: K,
    val: SiteConfig["general"][K]
  ) => {
    onChange({
      ...config,
      general: {
        ...general,
        [key]: val,
      },
    });
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <FieldGroup label="Recipient Name" hint="Shown on welcome & candle screens">
          <TextInput
            value={general.recipientName}
            onValueChange={(v) => updateGeneral("recipientName", v)}
            placeholder="Bro"
          />
        </FieldGroup>

        <FieldGroup
          label="Passcode (4 digits recommended)"
          hint="Used on Screen 1 to unlock the mission"
        >
          <TextInput
            value={general.passcode}
            onValueChange={(v) =>
              updateGeneral("passcode", v.replace(/[^0-9]/g, "").slice(0, 8))
            }
            placeholder="2007"
            inputMode="numeric"
            className="font-mono tracking-widest"
          />
        </FieldGroup>
      </div>

      <FieldGroup label="Browser Tab / Site Title">
        <TextInput
          value={general.siteTitle}
          onValueChange={(v) => updateGeneral("siteTitle", v)}
          placeholder="Level Up! Happy Birthday ⚡"
        />
      </FieldGroup>

      <div className="grid gap-4 sm:grid-cols-2">
        <ColorField
          label="Primary Neon Accent"
          value={general.primaryColor}
          onChange={(v) => updateGeneral("primaryColor", v)}
        />
        <ColorField
          label="Secondary Aura Glow"
          value={general.secondaryColor}
          onChange={(v) => updateGeneral("secondaryColor", v)}
        />
      </div>

      <MediaUploadField
        label="Welcome Anime Illustration (Optional)"
        hint="Leave empty to show the built-in dark anime hero & birthday cake illustration."
        value={general.welcomeImageUrl}
        onChange={(v) => updateGeneral("welcomeImageUrl", v)}
      />

      <AudioUploadField
        label="Background Music (Optional)"
        hint="Paste an MP3 URL or upload a small audio clip (≤3 MB). Starts playing on first tap."
        value={general.bgMusicUrl}
        onChange={(v) => updateGeneral("bgMusicUrl", v)}
      />

      <div className="space-y-3 pt-1">
        <ToggleSwitch
          label="Show Music Play/Mute Button"
          description="Displays the floating audio toggle in the top-right corner"
          checked={general.showMusicToggle}
          onChange={(v) => updateGeneral("showMusicToggle", v)}
        />

        <ToggleSwitch
          label="Show Language / Theme Pill"
          description="Displays a subtle pill next to the music button"
          checked={general.showLanguagePill}
          onChange={(v) => updateGeneral("showLanguagePill", v)}
        />

        {general.showLanguagePill && (
          <FieldGroup label="Pill Label">
            <TextInput
              value={general.languageLabel}
              onValueChange={(v) => updateGeneral("languageLabel", v)}
              placeholder="JP"
            />
          </FieldGroup>
        )}
      </div>
    </div>
  );
}
