"use client";

import React from "react";
import {
  ChevronDownIcon,
  ChevronUpIcon,
  PlusIcon,
  TrashIcon,
} from "@/components/ui/Icons";
import type { NavItem } from "@/types/theme";

interface NavItemsFieldProps {
  items: NavItem[];
  onChange: (nextItems: NavItem[]) => void;
}

export function NavItemsField({ items, onChange }: NavItemsFieldProps) {
  const handleUpdate = (id: string, patch: Partial<NavItem>) => {
    onChange(
      items.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const handleRemove = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= items.length) return;
    const copy = [...items];
    const [moved] = copy.splice(index, 1);
    copy.splice(targetIndex, 0, moved);
    onChange(copy);
  };

  const handleAdd = () => {
    const nextItem: NavItem = {
      id: `nav-${Date.now()}`,
      label: "New Link",
      url: "#collection",
    };
    onChange([...items, nextItem]);
  };

  return (
    <div className="space-y-2.5">
      {items.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-4 text-center text-xs text-slate-500">
          No navigation items configured yet.
        </div>
      )}

      <div className="space-y-2">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="rounded-xl border border-slate-200 bg-white p-2.5 shadow-2xs"
          >
            <div className="flex items-center justify-between gap-2 pb-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Link {idx + 1}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleMove(idx, -1)}
                  disabled={idx === 0}
                  aria-label="Move link up"
                  className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30"
                >
                  <ChevronUpIcon size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(idx, 1)}
                  disabled={idx === items.length - 1}
                  aria-label="Move link down"
                  className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30"
                >
                  <ChevronDownIcon size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => handleRemove(item.id)}
                  aria-label={`Remove ${item.label}`}
                  className="rounded-md p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                >
                  <TrashIcon size={13} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={item.label}
                onChange={(e) =>
                  handleUpdate(item.id, { label: e.target.value })
                }
                placeholder="Label"
                aria-label="Menu label"
                className="rounded-lg border border-slate-200 bg-slate-50/50 px-2.5 py-1.5 text-xs text-slate-800 focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
              <input
                type="text"
                value={item.url}
                onChange={(e) => handleUpdate(item.id, { url: e.target.value })}
                placeholder="/collections"
                aria-label="Menu URL"
                className="rounded-lg border border-slate-200 bg-slate-50/50 px-2.5 py-1.5 font-mono text-xs text-slate-700 focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={handleAdd}
        className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-indigo-300 bg-indigo-50/50 px-3 py-2 text-xs font-semibold text-indigo-700 transition-colors hover:border-indigo-400 hover:bg-indigo-50"
      >
        <PlusIcon size={14} />
        Add Navigation Link
      </button>
    </div>
  );
}
