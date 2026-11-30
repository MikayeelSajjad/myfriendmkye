"use client";

import type { SiteConfig } from "@/lib/types";
import { FieldGroup, TextInput } from "../FormControls";

interface BalloonsCakeTabProps {
  config: SiteConfig;
  onChange: (next: SiteConfig) => void;
}

const ORB_LABELS = [
  "Cyan Orb Word",
  "Violet Orb Word",
  "Crimson Orb Word",
  "Emerald Orb Word",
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
      {/* Spirit Orbs Section */}
      <section className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-100">
            Screen 3 — Burst All 4 Spirit Orbs
          </h2>
          <p className="text-xs text-slate-400">
            Each orb bursts to reveal one power word, forming a full phrase at the end.
          </p>
        </div>

        <FieldGroup label="Orbs Screen Heading">
          <TextInput
            value={balloons.heading}
            onValueChange={(v) =>
              onChange({ ...config, balloons: { ...balloons, heading: v } })
            }
            placeholder="Unlock Your Power-Ups…"
          />
        </FieldGroup>

        <div className="grid gap-3 sm:grid-cols-2">
          {ORB_LABELS.map((label, idx) => (
            <FieldGroup key={label} label={label}>
              <TextInput
                value={balloons.words[idx] ?? ""}
                onValueChange={(v) => updateWord(idx, v)}
                placeholder={`Word ${idx + 1}`}
              />
            </FieldGroup>
          ))}
        </div>

        <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/30 px-4 py-2.5 text-xs text-cyan-200">
          Combined phrase preview:{" "}
          <span className="font-semibold">
            &ldquo;{balloons.words.join(" ")}&rdquo;
          </span>
        </div>
      </section>

      {/* Cake Section */}
      <section className="space-y-4 border-t border-slate-800 pt-6">
        <div>
          <h2 className="text-base font-bold text-slate-100">
            Screen 4 — Blow the Flame
          </h2>
          <p className="text-xs text-slate-400">
            Customize the badge and wish message shown after the flame goes out.
          </p>
        </div>

        <FieldGroup label="Cake Eyebrow Heading">
          <TextInput
            value={cake.heading}
            onValueChange={(v) =>
              onChange({ ...config, cake: { ...cake, heading: v } })
            }
            placeholder="Level Up Day ⚡"
          />
        </FieldGroup>

        <FieldGroup label="Candle Wish Overlay Text">
          <TextInput
            value={cake.wishText}
            onValueChange={(v) =>
              onChange({ ...config, cake: { ...cake, wishText: v } })
            }
            placeholder="Make your next arc legendary"
          />
        </FieldGroup>
      </section>
    </div>
  );
}
