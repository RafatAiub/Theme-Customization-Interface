"use client";

import React, { useRef, useState } from "react";
import { ImageIcon, TrashIcon, UploadIcon } from "@/components/ui/Icons";

interface ImageUploadFieldProps {
  id: string;
  value: string;
  placeholder?: string;
  onChange: (nextUrl: string) => void;
}

const MAX_FILE_SIZE_BYTES = 2 * 1024 * 1024; // 2 MB limit for smooth localStorage persistence

export function ImageUploadField({
  id,
  value,
  placeholder,
  onChange,
}: ImageUploadFieldProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [previewFailed, setPreviewFailed] = useState(false);
  const [prevValue, setPrevValue] = useState(value);

  if (prevValue !== value) {
    setPrevValue(value);
    setPreviewFailed(false);
    setUploadError(null);
  }

  const handleFileChange = (file: File | undefined) => {
    if (!file) return;
    setUploadError(null);

    if (!file.type.startsWith("image/")) {
      setUploadError("Please select a valid image file (PNG, JPG, SVG, WebP).");
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setUploadError("File exceeds 2 MB. Please choose a smaller image.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPreviewFailed(false);
        onChange(reader.result);
      }
    };
    reader.onerror = () => {
      setUploadError("Unable to read the selected file.");
    };
    reader.readAsDataURL(file);
  };

  const isDataUrl = value.startsWith("data:image/");

  return (
    <div className="space-y-2.5">
      <div className="flex gap-2">
        <input
          id={id}
          type="text"
          value={isDataUrl ? "Uploaded local image (Data URL)" : value}
          readOnly={isDataUrl}
          onChange={(e) => {
            setPreviewFailed(false);
            setUploadError(null);
            onChange(e.target.value);
          }}
          placeholder={placeholder ?? "https://... or /images/..."}
          className={`w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 shadow-2xs transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/15 ${
            isDataUrl ? "bg-slate-50 text-slate-500" : "bg-white"
          }`}
        />

        {value && (
          <button
            type="button"
            onClick={() => {
              setUploadError(null);
              setPreviewFailed(false);
              onChange("");
            }}
            title="Clear image"
            aria-label="Clear image"
            className="flex shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white px-2.5 text-slate-500 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
          >
            <TrashIcon size={15} />
          </button>
        )}
      </div>

      <div className="flex items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-2.5">
        <div className="relative flex h-14 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white">
          {value && !previewFailed ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value}
              alt="Preview"
              onError={() => setPreviewFailed(true)}
              onLoad={() => setPreviewFailed(false)}
              className="h-full w-full object-cover"
            />
          ) : (
            <ImageIcon size={18} className="text-slate-300" />
          )}
        </div>

        <div className="flex flex-1 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 shadow-2xs transition-colors hover:border-indigo-300 hover:text-indigo-700"
            >
              <UploadIcon size={13} />
              Upload local file
            </button>
            <span className="text-[11px] text-slate-400">
              PNG, JPG, SVG up to 2MB
            </span>
          </div>
          {previewFailed && value && (
            <p className="text-[11px] text-amber-600">
              Could not load image preview from this URL.
            </p>
          )}
          {uploadError && (
            <p className="text-[11px] text-rose-600">{uploadError}</p>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            handleFileChange(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
      </div>
    </div>
  );
}
