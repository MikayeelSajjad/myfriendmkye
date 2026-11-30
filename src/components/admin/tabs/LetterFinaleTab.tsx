"use client";

import type { SiteConfig } from "@/lib/types";
import {
  FieldGroup,
  MediaUploadField,
  TextAreaInput,
  TextInput,
} from "../FormControls";

interface LetterFinaleTabProps {
  config: SiteConfig;
  onChange: (next: SiteConfig) => void;
}

export default function LetterFinaleTab({
  config,
  onChange,
}: LetterFinaleTabProps) {
  const { letter, finale } = config;

  const updateLetter = <K extends keyof SiteConfig["letter"]>(
    key: K,
    val: SiteConfig["letter"][K]
  ) => {
    onChange({
      ...config,
      letter: { ...letter, [key]: val },
    });
  };

  const updateFinale = <K extends keyof SiteConfig["finale"]>(
    key: K,
    val: SiteConfig["finale"][K]
  ) => {
    onChange({
      ...config,
      finale: { ...finale, [key]: val },
    });
  };

  return (
    <div className="space-y-8">
      {/* Screen 7 — Scroll / Letter */}
      <section className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-100">
            Screen 7 — Birthday Scroll
          </h2>
          <p className="text-xs text-slate-400">
            Typed out smoothly inside the dark scroll card after unsealing the envelope.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FieldGroup label="Scroll Heading">
            <TextInput
              value={letter.heading}
              onValueChange={(v) => updateLetter("heading", v)}
              placeholder="A Scroll For You 📜"
            />
          </FieldGroup>

          <FieldGroup label="Seal Tap Hint">
            <TextInput
              value={letter.tapHint}
              onValueChange={(v) => updateLetter("tapHint", v)}
              placeholder="Tap the seal to unseal"
            />
          </FieldGroup>
        </div>

        <FieldGroup label="Greeting">
          <TextInput
            value={letter.greeting}
            onValueChange={(v) => updateLetter("greeting", v)}
            placeholder="Yo Bro,"
          />
        </FieldGroup>

        <FieldGroup label="Message Body (Multi-paragraph)">
          <TextAreaInput
            rows={8}
            value={letter.body}
            onValueChange={(v) => updateLetter("body", v)}
            placeholder="Write your message..."
          />
        </FieldGroup>

        <div className="grid gap-4 sm:grid-cols-2">
          <FieldGroup label="Signature">
            <TextInput
              value={letter.signature}
              onValueChange={(v) => updateLetter("signature", v)}
              placeholder="Your Day-One Nakama 🤜🤛"
            />
          </FieldGroup>

          <FieldGroup
            label={`Typewriter Speed: ${letter.typingSpeed} ms / character`}
            hint="Lower is faster (10ms fast – 80ms slow)"
          >
            <input
              type="range"
              min={10}
              max={80}
              step={2}
              value={letter.typingSpeed}
              onChange={(e) =>
                updateLetter("typingSpeed", Number(e.target.value))
              }
              className="mt-2 h-2 w-full cursor-pointer accent-cyan-400"
            />
          </FieldGroup>
        </div>
      </section>

      {/* Screen 8 — Final Loot Crate */}
      <section className="space-y-4 border-t border-slate-800 pt-6">
        <div>
          <h2 className="text-base font-bold text-slate-100">
            Screen 8 — Final Drop Crate
          </h2>
          <p className="text-xs text-slate-400">
            Revealed after tapping the bouncing cyber mystery crate.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FieldGroup label="Drop Screen Heading">
            <TextInput
              value={finale.heading}
              onValueChange={(v) => updateFinale("heading", v)}
              placeholder="Final Drop… 🎁"
            />
          </FieldGroup>

          <FieldGroup label="Crate Tap Hint">
            <TextInput
              value={finale.tapHint}
              onValueChange={(v) => updateFinale("tapHint", v)}
              placeholder="Tap to unbox the drop"
            />
          </FieldGroup>
        </div>

        <FieldGroup label="Final Card Title">
          <TextInput
            value={finale.title}
            onValueChange={(v) => updateFinale("title", v)}
            placeholder="Happy Birthday, Legend! 🔥"
          />
        </FieldGroup>

        <FieldGroup label="Final Card Message">
          <TextAreaInput
            rows={4}
            value={finale.message}
            onValueChange={(v) => updateFinale("message", v)}
            placeholder="Your final birthday message..."
          />
        </FieldGroup>

        <MediaUploadField
          label="Optional Photo or Video URL"
          hint="Paste an image or .mp4/.webm video URL, or upload a photo."
          value={finale.mediaUrl}
          onChange={(v) => updateFinale("mediaUrl", v)}
          allowVideoHint
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <FieldGroup label="Optional CTA Button Label">
            <TextInput
              value={finale.ctaLabel}
              onValueChange={(v) => updateFinale("ctaLabel", v)}
              placeholder="e.g. Watch Edit 🎬"
            />
          </FieldGroup>

          <FieldGroup label="Optional CTA Button Link (https://...)">
            <TextInput
              value={finale.ctaUrl}
              onValueChange={(v) => updateFinale("ctaUrl", v)}
              placeholder="https://..."
            />
          </FieldGroup>
        </div>
      </section>
    </div>
  );
}
