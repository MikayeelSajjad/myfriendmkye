"use client";

import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import type { PolaroidCard, SiteConfig } from "@/lib/types";
import { FieldGroup, MediaUploadField, TextInput } from "../FormControls";

interface PolaroidsTabProps {
  config: SiteConfig;
  onChange: (next: SiteConfig) => void;
}

export default function PolaroidsTab({ config, onChange }: PolaroidsTabProps) {
  const { polaroids } = config;

  const updateCards = (cards: PolaroidCard[]) => {
    onChange({
      ...config,
      polaroids: { ...polaroids, cards },
    });
  };

  const handleAddCard = () => {
    const newCard: PolaroidCard = {
      id: `pc-${Date.now()}`,
      imageUrl: "",
      caption: "Epic moment ⚡",
    };
    updateCards([...polaroids.cards, newCard]);
  };

  const handleUpdateCard = (
    id: string,
    patch: Partial<Pick<PolaroidCard, "imageUrl" | "caption">>
  ) => {
    updateCards(
      polaroids.cards.map((c) => (c.id === id ? { ...c, ...patch } : c))
    );
  };

  const handleMove = (idx: number, delta: -1 | 1) => {
    const target = idx + delta;
    if (target < 0 || target >= polaroids.cards.length) return;
    const copy = [...polaroids.cards];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    updateCards(copy);
  };

  const handleDelete = (id: string) => {
    updateCards(polaroids.cards.filter((c) => c.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <FieldGroup label="Arc Highlights Heading">
          <TextInput
            value={polaroids.heading}
            onValueChange={(v) =>
              onChange({ ...config, polaroids: { ...polaroids, heading: v } })
            }
            placeholder="Arc Highlights 📸"
          />
        </FieldGroup>

        <FieldGroup label="Subtitle">
          <TextInput
            value={polaroids.subtitle}
            onValueChange={(v) =>
              onChange({ ...config, polaroids: { ...polaroids, subtitle: v } })
            }
            placeholder="Swipe through the squad memories"
          />
        </FieldGroup>
      </div>

      <div className="space-y-3 border-t border-slate-800 pt-5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-100">
              Collector Cards ({polaroids.cards.length})
            </h2>
            <p className="text-xs text-slate-400">
              Paste an image URL or upload photos (auto-compressed client-side to lightweight WebP).
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddCard}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-cyan-500 px-3.5 py-2 text-xs font-bold text-slate-950 shadow-sm transition hover:bg-cyan-400"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Card</span>
          </button>
        </div>

        <div className="space-y-4">
          {polaroids.cards.map((card, idx) => (
            <div
              key={card.id}
              className="space-y-3 rounded-2xl border border-slate-800 bg-slate-950/60 p-4"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-cyan-500/30 bg-cyan-950/60 px-3 py-0.5 text-xs font-bold text-cyan-300">
                  Card #{idx + 1}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleMove(idx, -1)}
                    disabled={idx === 0}
                    aria-label="Move card up"
                    className="rounded-lg border border-slate-700 bg-slate-900 p-1.5 text-slate-300 transition hover:bg-slate-800 disabled:opacity-35"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMove(idx, 1)}
                    disabled={idx === polaroids.cards.length - 1}
                    aria-label="Move card down"
                    className="rounded-lg border border-slate-700 bg-slate-900 p-1.5 text-slate-300 transition hover:bg-slate-800 disabled:opacity-35"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(card.id)}
                    aria-label="Delete card"
                    className="rounded-lg border border-slate-700 bg-slate-900 p-1.5 text-rose-400 transition hover:bg-rose-950/50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <FieldGroup label="Card Caption">
                <TextInput
                  value={card.caption}
                  onValueChange={(v) => handleUpdateCard(card.id, { caption: v })}
                  placeholder="Level Up Day! ⚡"
                />
              </FieldGroup>

              <MediaUploadField
                label="Photo (URL or Device Upload)"
                hint="Leave empty to display a dark anime neon placeholder card."
                value={card.imageUrl}
                onChange={(v) => handleUpdateCard(card.id, { imageUrl: v })}
              />
            </div>
          ))}

          {polaroids.cards.length === 0 && (
            <p className="rounded-2xl border border-dashed border-slate-700 py-6 text-center text-xs text-slate-500">
              No cards yet. Click &ldquo;Add Card&rdquo; to add your first highlight.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
