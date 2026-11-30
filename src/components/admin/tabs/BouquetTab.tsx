"use client";

import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import type { LoveNote, SiteConfig } from "@/lib/types";
import { FieldGroup, MediaUploadField, TextInput } from "../FormControls";

interface BouquetTabProps {
  config: SiteConfig;
  onChange: (next: SiteConfig) => void;
}

export default function BouquetTab({ config, onChange }: BouquetTabProps) {
  const { bouquet } = config;

  const updateNotes = (loveNotes: LoveNote[]) => {
    onChange({
      ...config,
      bouquet: { ...bouquet, loveNotes },
    });
  };

  const handleAddNote = () => {
    const newNote: LoveNote = {
      id: `ln-${Date.now()}`,
      text: "I love you 💕",
    };
    updateNotes([...bouquet.loveNotes, newNote]);
  };

  const handleEditNote = (id: string, text: string) => {
    updateNotes(
      bouquet.loveNotes.map((n) => (n.id === id ? { ...n, text } : n))
    );
  };

  const handleMove = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= bouquet.loveNotes.length) return;
    const copy = [...bouquet.loveNotes];
    const [item] = copy.splice(index, 1);
    copy.splice(target, 0, item);
    updateNotes(copy);
  };

  const handleDelete = (id: string) => {
    updateNotes(bouquet.loveNotes.filter((n) => n.id !== id));
  };

  return (
    <div className="space-y-6">
      <FieldGroup label="Bouquet Screen Heading">
        <TextInput
          value={bouquet.heading}
          onValueChange={(v) =>
            onChange({ ...config, bouquet: { ...bouquet, heading: v } })
          }
          placeholder="Your Rose Bouquet 🌹"
        />
      </FieldGroup>

      <MediaUploadField
        label="Custom Bouquet Image (Optional)"
        hint="Leave blank to use the built-in illustrated red rose bouquet."
        value={bouquet.bouquetImageUrl}
        onChange={(v) =>
          onChange({ ...config, bouquet: { ...bouquet, bouquetImageUrl: v } })
        }
      />

      <div className="space-y-3 border-t border-rose-100 pt-5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-rose-900">
              Floating Love-Note Pills ({bouquet.loveNotes.length})
            </h2>
            <p className="text-xs text-rose-500/80">
              Add, edit, reorder, or remove the sweet pills floating around the bouquet.
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddNote}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-pink-500 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-pink-600"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Note</span>
          </button>
        </div>

        <div className="space-y-2.5">
          {bouquet.loveNotes.map((note, idx) => (
            <div
              key={note.id}
              className="flex items-center gap-2 rounded-2xl border border-rose-100 bg-rose-50/40 p-2.5"
            >
              <span className="w-6 text-center text-xs font-bold text-rose-400">
                {idx + 1}
              </span>
              <TextInput
                value={note.text}
                onValueChange={(v) => handleEditNote(note.id, v)}
                placeholder="Write a sweet note..."
              />
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleMove(idx, -1)}
                  disabled={idx === 0}
                  aria-label="Move up"
                  className="rounded-lg border border-rose-200 bg-white p-2 text-rose-600 transition hover:bg-rose-50 disabled:opacity-35"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(idx, 1)}
                  disabled={idx === bouquet.loveNotes.length - 1}
                  aria-label="Move down"
                  className="rounded-lg border border-rose-200 bg-white p-2 text-rose-600 transition hover:bg-rose-50 disabled:opacity-35"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(note.id)}
                  aria-label="Delete note"
                  className="rounded-lg border border-rose-200 bg-white p-2 text-red-500 transition hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}

          {bouquet.loveNotes.length === 0 && (
            <p className="rounded-2xl border border-dashed border-rose-200 py-6 text-center text-xs text-rose-400">
              No love notes yet. Click &ldquo;Add Note&rdquo; to create one.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
