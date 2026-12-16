"use client";

import React, { useState } from "react";
import {
  ChevronDownIcon,
  EyeIcon,
  EyeOffIcon,
  GripVerticalIcon,
  LayersIcon,
} from "@/components/ui/Icons";
import { useThemeStudio } from "@/context/ThemeContext";
import type { ReorderableSectionId } from "@/types/theme";

const SECTION_META: Record<
  ReorderableSectionId,
  { label: string; tabId: "hero" | "featuredProducts" }
> = {
  hero: { label: "Hero Section", tabId: "hero" },
  featuredProducts: { label: "Featured Products", tabId: "featuredProducts" },
};

export function SectionOrderBar() {
  const { theme, reorderSections, updateSection, setActiveTab } =
    useThemeStudio();
  const [expanded, setExpanded] = useState(false);
  const [draggingId, setDraggingId] = useState<ReorderableSectionId | null>(
    null
  );
  const [dragOverId, setDragOverId] = useState<ReorderableSectionId | null>(
    null
  );

  const handleDrop = (targetId: ReorderableSectionId) => {
    if (!draggingId || draggingId === targetId) {
      setDraggingId(null);
      setDragOverId(null);
      return;
    }
    const nextOrder = [...theme.sectionOrder];
    const fromIdx = nextOrder.indexOf(draggingId);
    const toIdx = nextOrder.indexOf(targetId);
    if (fromIdx === -1 || toIdx === -1) return;
    nextOrder.splice(fromIdx, 1);
    nextOrder.splice(toIdx, 0, draggingId);
    reorderSections(nextOrder);
    setDraggingId(null);
    setDragOverId(null);
  };

  const toggleVisibility = (sectionId: ReorderableSectionId) => {
    const current = theme[sectionId].enabled;
    updateSection(sectionId, { enabled: !current });
  };

  const swapOrder = () => {
    reorderSections([...theme.sectionOrder].reverse() as ReorderableSectionId[]);
  };

  return (
    <div className="border-b border-slate-200/80 bg-slate-50/70 px-4 py-2.5">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="flex w-full items-center justify-between text-left"
      >
        <div className="flex items-center gap-2">
          <LayersIcon size={14} className="text-indigo-600" />
          <span className="text-xs font-semibold text-slate-700">
            Storefront Layout Order
          </span>
          <span className="rounded-md bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-500 ring-1 ring-slate-200/80">
            Drag &amp; Drop
          </span>
        </div>
        <ChevronDownIcon
          size={14}
          className={`text-slate-400 transition-transform duration-200 ${
            expanded ? "rotate-180" : ""
          }`}
        />
      </button>

      {expanded && (
        <div className="animate-fade-slide-in mt-3 space-y-1.5">
          <div className="flex items-center justify-between rounded-lg bg-white/70 px-2.5 py-1.5 text-[11px] text-slate-400">
            <span>Header</span>
            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px]">
              Pinned Top
            </span>
          </div>

          {theme.sectionOrder.map((sectionId) => {
            const meta = SECTION_META[sectionId];
            const isEnabled = theme[sectionId].enabled;
            const isDragging = draggingId === sectionId;
            const isDragOver = dragOverId === sectionId && draggingId !== sectionId;

            return (
              <div
                key={sectionId}
                draggable
                onDragStart={() => setDraggingId(sectionId)}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOverId(sectionId);
                }}
                onDragLeave={() => setDragOverId(null)}
                onDrop={(e) => {
                  e.preventDefault();
                  handleDrop(sectionId);
                }}
                onDragEnd={() => {
                  setDraggingId(null);
                  setDragOverId(null);
                }}
                className={`flex items-center justify-between rounded-xl border bg-white px-2.5 py-2 transition-all ${
                  isDragging ? "scale-[0.98] opacity-50" : ""
                } ${
                  isDragOver
                    ? "border-indigo-500 ring-2 ring-indigo-500/20"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="cursor-grab text-slate-400 active:cursor-grabbing"
                    title="Drag to reorder"
                  >
                    <GripVerticalIcon size={14} />
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveTab(meta.tabId)}
                    className={`text-xs font-semibold transition-colors hover:text-indigo-600 ${
                      isEnabled
                        ? "text-slate-800"
                        : "text-slate-400 line-through"
                    }`}
                  >
                    {meta.label}
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={swapOrder}
                    title="Swap section order"
                    className="rounded-md px-1.5 py-0.5 text-[10px] font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                  >
                    Swap
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleVisibility(sectionId)}
                    title={isEnabled ? "Hide section" : "Show section"}
                    aria-label={
                      isEnabled
                        ? `Hide ${meta.label}`
                        : `Show ${meta.label}`
                    }
                    className={`rounded-lg p-1 transition-colors ${
                      isEnabled
                        ? "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                        : "bg-slate-100 text-slate-400 hover:text-slate-700"
                    }`}
                  >
                    {isEnabled ? (
                      <EyeIcon size={13} />
                    ) : (
                      <EyeOffIcon size={13} />
                    )}
                  </button>
                </div>
              </div>
            );
          })}

          <div className="flex items-center justify-between rounded-lg bg-white/70 px-2.5 py-1.5 text-[11px] text-slate-400">
            <span>Footer</span>
            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px]">
              Pinned Bottom
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
