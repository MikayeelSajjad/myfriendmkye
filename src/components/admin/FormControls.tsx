"use client";

import { useRef, useState } from "react";
import { ImagePlus, Music, Trash2, Upload } from "lucide-react";
import { compressImageFile, readAudioFileAsDataUrl } from "@/lib/imageUtils";

interface FieldGroupProps {
  label: string;
  hint?: string;
  children: React.ReactNode;
}

export function FieldGroup({ label, hint, children }: FieldGroupProps) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-semibold text-slate-200">
        {label}
      </label>
      {children}
      {hint && <p className="text-xs text-slate-400">{hint}</p>}
    </div>
  );
}

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  value: string;
  onValueChange: (val: string) => void;
}

export function TextInput({
  value,
  onValueChange,
  className = "",
  ...rest
}: TextInputProps) {
  return (
    <input
      value={value}
      onChange={(e) => onValueChange(e.target.value)}
      className={`w-full rounded-xl border border-slate-700 bg-slate-950/90 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/25 focus:outline-none ${className}`}
      {...rest}
    />
  );
}

interface TextAreaInputProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  value: string;
  onValueChange: (val: string) => void;
}

export function TextAreaInput({
  value,
  onValueChange,
  className = "",
  ...rest
}: TextAreaInputProps) {
  return (
    <textarea
      value={value}
      onChange={(e) => onValueChange(e.target.value)}
      className={`w-full rounded-xl border border-slate-700 bg-slate-950/90 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/25 focus:outline-none ${className}`}
      {...rest}
    />
  );
}

interface ColorFieldProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
}

export function ColorField({ label, value, onChange }: ColorFieldProps) {
  return (
    <FieldGroup label={label}>
      <div className="flex items-center gap-2.5">
        <input
          type="color"
          value={/^#[0-9a-fA-F]{6}$/.test(value) ? value : "#38bdf8"}
          onChange={(e) => onChange(e.target.value)}
          className="h-10 w-12 cursor-pointer rounded-lg border border-slate-700 bg-slate-950 p-1"
        />
        <TextInput
          value={value}
          onValueChange={onChange}
          placeholder="#38bdf8"
          className="font-mono"
        />
      </div>
    </FieldGroup>
  );
}

interface ToggleSwitchProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}

export function ToggleSwitch({
  label,
  description,
  checked,
  onChange,
}: ToggleSwitchProps) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-950/60 px-4 py-3">
      <div>
        <p className="text-sm font-semibold text-slate-200">{label}</p>
        {description && (
          <p className="text-xs text-slate-400">{description}</p>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
          checked ? "bg-cyan-500" : "bg-slate-700"
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
            checked ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}

interface MediaUploadFieldProps {
  label: string;
  hint?: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  allowVideoHint?: boolean;
}

export function MediaUploadField({
  label,
  hint,
  value,
  onChange,
  placeholder = "https://... or upload an image",
  allowVideoHint = false,
}: MediaUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [compressing, setCompressing] = useState(false);
  const [uploadErr, setUploadErr] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadErr(null);
    setCompressing(true);

    try {
      const dataUrl = await compressImageFile(file, 900, 0.8);
      onChange(dataUrl);
    } catch (err) {
      setUploadErr(err instanceof Error ? err.message : "Image upload failed.");
    } finally {
      setCompressing(false);
      e.target.value = "";
    }
  };

  const isVideo = /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(value.trim());

  return (
    <FieldGroup label={label} hint={hint}>
      <div className="space-y-2.5">
        <div className="flex flex-col gap-2 sm:flex-row">
          <TextInput
            value={value}
            onValueChange={onChange}
            placeholder={placeholder}
          />
          <div className="flex shrink-0 items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={compressing}
              className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/40 bg-cyan-950/60 px-3.5 py-2.5 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-900/70 disabled:opacity-50"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>{compressing ? "Compressing…" : "Upload Image"}</span>
            </button>
            {value && (
              <button
                type="button"
                onClick={() => onChange("")}
                title="Clear media"
                className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900 p-2.5 text-slate-400 transition hover:border-rose-500/40 hover:text-rose-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {uploadErr && (
          <p className="text-xs font-medium text-rose-400">{uploadErr}</p>
        )}

        {value && !isVideo && (
          <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/70 p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={value}
              alt="Preview"
              className="h-14 w-14 rounded-lg object-cover border border-slate-700 shadow-xs"
            />
            <div className="min-w-0 flex-1 text-xs text-slate-300">
              <p className="font-semibold">
                {value.startsWith("data:") ? "Uploaded compressed image" : "Linked image URL"}
              </p>
              <p className="truncate text-slate-500">{value.slice(0, 64)}</p>
            </div>
          </div>
        )}

        {value && isVideo && allowVideoHint && (
          <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2 text-xs text-cyan-300">
            <ImagePlus className="h-4 w-4 shrink-0" />
            <span className="truncate">Video URL attached: {value}</span>
          </div>
        )}
      </div>
    </FieldGroup>
  );
}

interface AudioUploadFieldProps {
  label: string;
  hint?: string;
  value: string;
  onChange: (val: string) => void;
}

export function AudioUploadField({
  label,
  hint,
  value,
  onChange,
}: AudioUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [reading, setReading] = useState(false);
  const [uploadErr, setUploadErr] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadErr(null);
    setReading(true);

    try {
      const dataUrl = await readAudioFileAsDataUrl(file, 3);
      onChange(dataUrl);
    } catch (err) {
      setUploadErr(err instanceof Error ? err.message : "Audio upload failed.");
    } finally {
      setReading(false);
      e.target.value = "";
    }
  };

  return (
    <FieldGroup label={label} hint={hint}>
      <div className="space-y-2.5">
        <div className="flex flex-col gap-2 sm:flex-row">
          <TextInput
            value={value}
            onValueChange={onChange}
            placeholder="https://example.com/song.mp3 or upload audio"
          />
          <div className="flex shrink-0 items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="audio/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={reading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/40 bg-cyan-950/60 px-3.5 py-2.5 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-900/70 disabled:opacity-50"
            >
              <Music className="h-3.5 w-3.5" />
              <span>{reading ? "Loading…" : "Upload Audio"}</span>
            </button>
            {value && (
              <button
                type="button"
                onClick={() => onChange("")}
                title="Clear audio"
                className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900 p-2.5 text-slate-400 transition hover:border-rose-500/40 hover:text-rose-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {uploadErr && (
          <p className="text-xs font-medium text-rose-400">{uploadErr}</p>
        )}

        {value && (
          <audio controls src={value} className="h-9 w-full rounded-lg" />
        )}
      </div>
    </FieldGroup>
  );
}
