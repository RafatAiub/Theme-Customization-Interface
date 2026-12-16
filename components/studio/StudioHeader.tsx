"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  CheckIcon,
  ChevronDownIcon,
  MonitorIcon,
  RedoIcon,
  RotateCcwIcon,
  SaveIcon,
  SlidersIcon,
  SmartphoneIcon,
  UndoIcon,
} from "@/components/ui/Icons";
import { THEME_PRESETS } from "@/data/defaultTheme";
import { useThemeStudio } from "@/context/ThemeContext";

interface StudioHeaderProps {
  onRequestDiscard: () => void;
  onRequestReset: () => void;
}

export function StudioHeader({
  onRequestDiscard,
  onRequestReset,
}: StudioHeaderProps) {
  const {
    theme,
    previewMode,
    setPreviewMode,
    undo,
    redo,
    canUndo,
    canRedo,
    undoCount,
    redoCount,
    isDirty,
    isDefault,
    saveChanges,
    applyPreset,
  } = useThemeStudio();

  const [presetsOpen, setPresetsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!presetsOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setPresetsOpen(false);
      }
    };
    window.addEventListener("mousedown", handleOutside);
    return () => window.removeEventListener("mousedown", handleOutside);
  }, [presetsOpen]);

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-slate-200/90 bg-white/95 px-3 backdrop-blur-md sm:px-5">
      {/* Brand & Store Status */}
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-900 shadow-xs">
            <div className="grid grid-cols-2 gap-0.5">
              <span className="h-2 w-2 rounded-[2px] bg-indigo-400" />
              <span className="h-2 w-2 rounded-[2px] bg-white" />
              <span className="h-2 w-2 rounded-[2px] bg-white/40" />
              <span className="h-2 w-2 rounded-full bg-teal-400" />
            </div>
          </div>
          <div className="hidden sm:block">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-bold tracking-tight text-slate-900">
                QubeGrid
              </span>
              <span className="rounded-md bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-700">
                Studio
              </span>
            </div>
          </div>
        </div>

        <div className="hidden h-5 w-px bg-slate-200 md:block" />

        <div className="hidden min-w-0 items-center gap-2 md:flex">
          <span
            className={`h-2 w-2 shrink-0 rounded-full ${
              isDirty ? "bg-amber-500" : "bg-emerald-500"
            }`}
            title={isDirty ? "Unsaved draft changes" : "Saved locally"}
          />
          <span className="max-w-[160px] truncate text-xs font-medium text-slate-700">
            {theme.general.storeName || "Untitled Store"}
          </span>
          <span className="text-[11px] text-slate-400">
            {isDirty ? "• Unsaved" : "• Saved"}
          </span>
        </div>
      </div>

      {/* Viewport Switcher & Presets */}
      <div className="flex items-center gap-2">
        <div
          className="relative flex items-center rounded-xl border border-slate-200 bg-slate-100/80 p-0.5"
          role="group"
          aria-label="Preview viewport mode"
        >
          <button
            type="button"
            onClick={() => setPreviewMode("desktop")}
            className={`relative z-10 flex items-center gap-1.5 rounded-[10px] px-2.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
              previewMode === "desktop"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <MonitorIcon size={14} />
            <span className="hidden sm:inline">Desktop</span>
          </button>
          <button
            type="button"
            onClick={() => setPreviewMode("mobile")}
            className={`relative z-10 flex items-center gap-1.5 rounded-[10px] px-2.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
              previewMode === "mobile"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <SmartphoneIcon size={14} />
            <span className="hidden sm:inline">Mobile</span>
          </button>
        </div>

        {/* Curated Presets Dropdown */}
        <div ref={dropdownRef} className="relative hidden sm:block">
          <button
            type="button"
            onClick={() => setPresetsOpen((prev) => !prev)}
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 shadow-2xs transition-colors hover:bg-slate-50"
          >
            <SlidersIcon size={13} className="text-indigo-600" />
            <span>Presets</span>
            <ChevronDownIcon size={13} className="text-slate-400" />
          </button>

          {presetsOpen && (
            <div className="animate-fade-slide-in absolute right-0 top-full z-40 mt-2 w-64 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl">
              <div className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Curated Store Presets
              </div>
              {THEME_PRESETS.map((preset) => {
                const isActive =
                  theme.general.primaryColor.toLowerCase() ===
                    preset.config.general.primaryColor.toLowerCase() &&
                  theme.general.fontFamily === preset.config.general.fontFamily;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      applyPreset(preset.config, preset.name);
                      setPresetsOpen(false);
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left transition-colors hover:bg-slate-50"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="flex -space-x-1">
                        <span
                          className="h-4 w-4 rounded-full border border-white shadow-2xs"
                          style={{ backgroundColor: preset.previewSwatches[0] }}
                        />
                        <span
                          className="h-4 w-4 rounded-full border border-white shadow-2xs"
                          style={{ backgroundColor: preset.previewSwatches[1] }}
                        />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-slate-800">
                          {preset.name}
                        </div>
                        <div className="text-[11px] text-slate-400">
                          {preset.tagline}
                        </div>
                      </div>
                    </div>
                    {isActive && (
                      <CheckIcon size={14} className="text-indigo-600" />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* History & Persistence Controls */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        <div className="flex items-center rounded-xl border border-slate-200 bg-white p-0.5 shadow-2xs">
          <button
            type="button"
            onClick={undo}
            disabled={!canUndo}
            title={`Undo (Ctrl+Z)${undoCount > 0 ? ` — ${undoCount} steps` : ""}`}
            aria-label="Undo"
            className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <UndoIcon size={14} />
          </button>
          <div className="h-4 w-px bg-slate-200" />
          <button
            type="button"
            onClick={redo}
            disabled={!canRedo}
            title={`Redo (Ctrl+Shift+Z)${redoCount > 0 ? ` — ${redoCount} steps` : ""}`}
            aria-label="Redo"
            className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <RedoIcon size={14} />
          </button>
        </div>

        {isDirty && (
          <button
            type="button"
            onClick={onRequestDiscard}
            className="hidden rounded-xl border border-rose-200 bg-rose-50/70 px-2.5 py-1.5 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100 sm:inline-flex"
          >
            Discard
          </button>
        )}

        <button
          type="button"
          onClick={onRequestReset}
          disabled={isDefault && !isDirty}
          title="Reset theme to defaults"
          aria-label="Reset theme to defaults"
          className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 shadow-2xs transition-colors hover:bg-slate-50 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <RotateCcwIcon size={13} />
          <span className="hidden lg:inline">Reset</span>
        </button>

        <button
          type="button"
          onClick={saveChanges}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-all active:scale-[0.98] ${
            isDirty
              ? "bg-indigo-600 hover:bg-indigo-700"
              : "bg-slate-900 hover:bg-indigo-600"
          }`}
        >
          <SaveIcon size={13} />
          <span>Save</span>
        </button>
      </div>
    </header>
  );
}
