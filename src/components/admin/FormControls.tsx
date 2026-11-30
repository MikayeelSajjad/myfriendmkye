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
      <label className="block text-sm font-semibold text-rose-900">
        {label}
      </label>
      {children}
      {hint && <p className="text-xs text-rose-500/80">{hint}</p>}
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
      className={`w-full rounded-xl border border-rose-200 bg-white px-3.5 py-2.5 text-sm text-rose-950 placeholder:text-rose-300 focus:border-pink-400 focus:ring-2 focus:ring-pink-200 focus:outline-none ${className}`}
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
      className={`w-full rounded-xl border border-rose-200 bg-white px-3.5 py-2.5 text-sm text-rose-950 placeholder:text-rose-300 focus:border-pink-400 focus:ring-2 focus:ring-pink-200 focus:outline-none ${className}`}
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
          value={/^#[0-9a-fA-F]{6}$/.test(value) ? value : "#e91e8c"}
          onChange={(e) => onChange(e.target.value)}
          className="h-10 w-12 cursor-pointer rounded-lg border border-rose-200 bg-white p-1"
        />
        <TextInput
          value={value}
          onValueChange={onChange}
          placeholder="#e91e8c"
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
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-rose-100 bg-rose-50/50 px-4 py-3">
      <div>
        <p className="text-sm font-semibold text-rose-900">{label}</p>
        {description && (
          <p className="text-xs text-rose-500/80">{description}</p>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
          checked ? "bg-pink-500" : "bg-rose-200"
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
              className="inline-flex items-center gap-1.5 rounded-xl border border-pink-200 bg-pink-50 px-3.5 py-2.5 text-xs font-semibold text-pink-700 transition hover:bg-pink-100 disabled:opacity-50"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>{compressing ? "Compressing…" : "Upload Image"}</span>
            </button>
            {value && (
              <button
                type="button"
                onClick={() => onChange("")}
                title="Clear media"
                className="inline-flex items-center justify-center rounded-xl border border-rose-200 bg-white p-2.5 text-rose-500 transition hover:bg-rose-50"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {uploadErr && (
          <p className="text-xs font-medium text-red-600">{uploadErr}</p>
        )}

        {value && !isVideo && (
          <div className="flex items-center gap-3 rounded-xl border border-rose-100 bg-rose-50/60 p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={value}
              alt="Preview"
              className="h-14 w-14 rounded-lg object-cover border border-white shadow-xs"
            />
            <div className="min-w-0 flex-1 text-xs text-rose-600">
              <p className="font-semibold">
                {value.startsWith("data:") ? "Uploaded compressed image" : "Linked image URL"}
              </p>
              <p className="truncate opacity-75">{value.slice(0, 64)}</p>
            </div>
          </div>
        )}

        {value && isVideo && allowVideoHint && (
          <div className="flex items-center gap-2 rounded-xl border border-rose-100 bg-rose-50/60 px-3 py-2 text-xs text-rose-700">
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
              className="inline-flex items-center gap-1.5 rounded-xl border border-pink-200 bg-pink-50 px-3.5 py-2.5 text-xs font-semibold text-pink-700 transition hover:bg-pink-100 disabled:opacity-50"
            >
              <Music className="h-3.5 w-3.5" />
              <span>{reading ? "Loading…" : "Upload Audio"}</span>
            </button>
            {value && (
              <button
                type="button"
                onClick={() => onChange("")}
                title="Clear audio"
                className="inline-flex items-center justify-center rounded-xl border border-rose-200 bg-white p-2.5 text-rose-500 transition hover:bg-rose-50"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {uploadErr && (
          <p className="text-xs font-medium text-red-600">{uploadErr}</p>
        )}

        {value && (
          <audio controls src={value} className="h-9 w-full rounded-lg" />
        )}
      </div>
    </FieldGroup>
  );
}
