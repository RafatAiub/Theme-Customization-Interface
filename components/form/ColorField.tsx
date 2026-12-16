"use client";

import React, { useState } from "react";
import { CheckIcon } from "@/components/ui/Icons";
import {
  getContrastRatio,
  getContrastTextColor,
  isValidHex,
  normalizeHex,
} from "@/lib/colorUtils";

interface ColorFieldProps {
  id: string;
  value: string;
  swatches?: string[];
  onChange: (hex: string) => void;
}

export function ColorField({
  id,
  value,
  swatches = ["#4f46e5", "#0f766e", "#18181b", "#2563eb", "#be123c"],
  onChange,
}: ColorFieldProps) {
  const [draftHex, setDraftHex] = useState(value);
  const [isEditingText, setIsEditingText] = useState(false);

  const displayHex = isEditingText ? draftHex : value;
  const safeHex = normalizeHex(value, "#4f46e5");
  const contrastText = getContrastTextColor(safeHex);
  const contrastRatio = getContrastRatio(safeHex, contrastText).toFixed(1);

  const handleTextChange = (next: string) => {
    setDraftHex(next);
    if (isValidHex(next)) {
      onChange(normalizeHex(next));
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-2.5">
        <label
          htmlFor={`${id}-picker`}
          className="relative flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-slate-200 shadow-xs transition-transform hover:scale-105"
          style={{ backgroundColor: safeHex }}
          title="Pick color"
        >
          <input
            id={`${id}-picker`}
            type="color"
            value={safeHex}
            onChange={(e) => {
              const next = e.target.value;
              setDraftHex(next);
              onChange(next);
            }}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </label>

        <div className="relative flex-1">
          <input
            id={id}
            type="text"
            value={displayHex}
            onFocus={() => {
              setDraftHex(value);
              setIsEditingText(true);
            }}
            onBlur={() => {
              setIsEditingText(false);
              if (!isValidHex(draftHex)) {
                setDraftHex(value);
              }
            }}
            onChange={(e) => handleTextChange(e.target.value)}
            placeholder="#4f46e5"
            maxLength={7}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-slate-800 uppercase shadow-2xs transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
          />
          <span
            className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md px-1.5 py-0.5 text-[10px] font-semibold tracking-wide"
            style={{
              backgroundColor: safeHex,
              color: contrastText,
            }}
            title="Auto-computed WCAG foreground contrast"
          >
            {contrastRatio}:1
          </span>
        </div>
      </div>

      {swatches.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          {swatches.map((swatch) => {
            const active =
              normalizeHex(swatch) === normalizeHex(value, "#4f46e5");
            return (
              <button
                key={swatch}
                type="button"
                onClick={() => {
                  setDraftHex(swatch);
                  onChange(swatch);
                }}
                aria-label={`Select color ${swatch}`}
                className={`flex h-6 w-6 items-center justify-center rounded-full border transition-all ${
                  active
                    ? "scale-110 border-slate-900 ring-2 ring-slate-900/15"
                    : "border-black/10 hover:scale-105"
                }`}
                style={{ backgroundColor: swatch }}
              >
                {active && (
                  <CheckIcon
                    size={12}
                    style={{ color: getContrastTextColor(swatch) }}
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
