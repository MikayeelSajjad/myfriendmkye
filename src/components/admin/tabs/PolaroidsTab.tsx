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
      caption: "Sweet memory ✨",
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
        <FieldGroup label="Polaroids Heading">
          <TextInput
            value={polaroids.heading}
            onValueChange={(v) =>
              onChange({ ...config, polaroids: { ...polaroids, heading: v } })
            }
            placeholder="Our Memories 📸"
          />
        </FieldGroup>

        <FieldGroup label="Subtitle">
          <TextInput
            value={polaroids.subtitle}
            onValueChange={(v) =>
              onChange({ ...config, polaroids: { ...polaroids, subtitle: v } })
            }
            placeholder="(Swipe the cards)"
          />
        </FieldGroup>
      </div>

      <div className="space-y-3 border-t border-rose-100 pt-5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-rose-900">
              Polaroid Cards ({polaroids.cards.length})
            </h2>
            <p className="text-xs text-rose-500/80">
              Paste an image URL or upload photos (auto-compressed client-side to lightweight WebP).
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddCard}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-pink-500 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-pink-600"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Polaroid</span>
          </button>
        </div>

        <div className="space-y-4">
          {polaroids.cards.map((card, idx) => (
            <div
              key={card.id}
              className="space-y-3 rounded-2xl border border-rose-200/80 bg-rose-50/40 p-4"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-white px-3 py-0.5 text-xs font-bold text-pink-600 shadow-2xs">
                  Card #{idx + 1}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleMove(idx, -1)}
                    disabled={idx === 0}
                    aria-label="Move card up"
                    className="rounded-lg border border-rose-200 bg-white p-1.5 text-rose-600 transition hover:bg-rose-50 disabled:opacity-35"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMove(idx, 1)}
                    disabled={idx === polaroids.cards.length - 1}
                    aria-label="Move card down"
                    className="rounded-lg border border-rose-200 bg-white p-1.5 text-rose-600 transition hover:bg-rose-50 disabled:opacity-35"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(card.id)}
                    aria-label="Delete card"
                    className="rounded-lg border border-rose-200 bg-white p-1.5 text-red-500 transition hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <FieldGroup label="Handwritten Caption">
                <TextInput
                  value={card.caption}
                  onValueChange={(v) => handleUpdateCard(card.id, { caption: v })}
                  placeholder="Happy Birthday! 🎂"
                />
              </FieldGroup>

              <MediaUploadField
                label="Photo (URL or Device Upload)"
                hint="Leave empty to display a cute pastel placeholder card."
                value={card.imageUrl}
                onChange={(v) => handleUpdateCard(card.id, { imageUrl: v })}
              />
            </div>
          ))}

          {polaroids.cards.length === 0 && (
            <p className="rounded-2xl border border-dashed border-rose-200 py-6 text-center text-xs text-rose-400">
              No Polaroid cards yet. Click &ldquo;Add Polaroid&rdquo; to add your first memory.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
