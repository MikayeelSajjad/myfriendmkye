"use client";

import type { SiteConfig } from "@/lib/types";
import { FieldGroup, TextInput } from "../FormControls";

interface BalloonsCakeTabProps {
  config: SiteConfig;
  onChange: (next: SiteConfig) => void;
}

const BALLOON_LABELS = [
  "Blue Balloon Word",
  "Pink Balloon Word",
  "Green Balloon Word",
  "Lavender Balloon Word",
];

export default function BalloonsCakeTab({
  config,
  onChange,
}: BalloonsCakeTabProps) {
  const { balloons, cake } = config;

  const updateWord = (idx: number, val: string) => {
    const nextWords: [string, string, string, string] = [...balloons.words] as [
      string,
      string,
      string,
      string,
    ];
    nextWords[idx] = val;
    onChange({
      ...config,
      balloons: {
        ...balloons,
        words: nextWords,
      },
    });
  };

  return (
    <div className="space-y-8">
      {/* Balloons Section */}
      <section className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-rose-900">
            Screen 3 — Pop All 4 Balloons
          </h2>
          <p className="text-xs text-rose-500/80">
            Each balloon pops to reveal one word, forming a complete phrase at the end.
          </p>
        </div>

        <FieldGroup label="Balloons Screen Heading">
          <TextInput
            value={balloons.heading}
            onValueChange={(v) =>
              onChange({ ...config, balloons: { ...balloons, heading: v } })
            }
            placeholder="A little something for you…"
          />
        </FieldGroup>

        <div className="grid gap-3 sm:grid-cols-2">
          {BALLOON_LABELS.map((label, idx) => (
            <FieldGroup key={label} label={label}>
              <TextInput
                value={balloons.words[idx] ?? ""}
                onValueChange={(v) => updateWord(idx, v)}
                placeholder={`Word ${idx + 1}`}
              />
            </FieldGroup>
          ))}
        </div>

        <div className="rounded-xl border border-pink-100 bg-pink-50/70 px-4 py-2.5 text-xs text-rose-700">
          Combined phrase preview:{" "}
          <span className="font-semibold">
            &ldquo;{balloons.words.join(" ")}&rdquo;
          </span>
        </div>
      </section>

      {/* Cake Section */}
      <section className="space-y-4 border-t border-rose-100 pt-6">
        <div>
          <h2 className="text-base font-bold text-rose-900">
            Screen 4 — Blow the Candle
          </h2>
          <p className="text-xs text-rose-500/80">
            Customize the badge and dreamy wish message shown after the flame goes out.
          </p>
        </div>

        <FieldGroup label="Cake Eyebrow Heading">
          <TextInput
            value={cake.heading}
            onValueChange={(v) =>
              onChange({ ...config, cake: { ...cake, heading: v } })
            }
            placeholder="Make a Wish 🎂"
          />
        </FieldGroup>

        <FieldGroup label="Candle Wish Overlay Text">
          <TextInput
            value={cake.wishText}
            onValueChange={(v) =>
              onChange({ ...config, cake: { ...cake, wishText: v } })
            }
            placeholder="Close your eyes & make a wish"
          />
        </FieldGroup>
      </section>
    </div>
  );
}
