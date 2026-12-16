"use client";

import React from "react";
import { PlusIcon, TrashIcon } from "@/components/ui/Icons";
import type { SocialLink, SocialPlatform } from "@/types/theme";

interface SocialLinksFieldProps {
  links: SocialLink[];
  onChange: (nextLinks: SocialLink[]) => void;
}

const PLATFORMS: { value: SocialPlatform; label: string }[] = [
  { value: "instagram", label: "Instagram" },
  { value: "twitter", label: "X / Twitter" },
  { value: "youtube", label: "YouTube" },
  { value: "tiktok", label: "TikTok" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "facebook", label: "Facebook" },
];

export function SocialLinksField({ links, onChange }: SocialLinksFieldProps) {
  const handleUpdate = (id: string, patch: Partial<SocialLink>) => {
    onChange(
      links.map((link) => (link.id === id ? { ...link, ...patch } : link))
    );
  };

  const handleRemove = (id: string) => {
    onChange(links.filter((link) => link.id !== id));
  };

  const handleAdd = () => {
    const next: SocialLink = {
      id: `soc-${Date.now()}`,
      platform: "instagram",
      label: "Instagram",
      url: "https://instagram.com",
    };
    onChange([...links, next]);
  };

  return (
    <div className="space-y-2.5">
      {links.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-4 text-center text-xs text-slate-500">
          No social links added yet.
        </div>
      )}

      <div className="space-y-2">
        {links.map((link) => (
          <div
            key={link.id}
            className="space-y-2 rounded-xl border border-slate-200 bg-white p-2.5 shadow-2xs"
          >
            <div className="flex items-center gap-2">
              <select
                value={link.platform}
                onChange={(e) => {
                  const platform = e.target.value as SocialPlatform;
                  const match = PLATFORMS.find((p) => p.value === platform);
                  handleUpdate(link.id, {
                    platform,
                    label: match?.label ?? link.label,
                  });
                }}
                aria-label="Social platform"
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-indigo-500 focus:bg-white focus:outline-none"
              >
                {PLATFORMS.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>

              <input
                type="text"
                value={link.label}
                onChange={(e) =>
                  handleUpdate(link.id, { label: e.target.value })
                }
                placeholder="Display label"
                aria-label="Social display label"
                className="flex-1 rounded-lg border border-slate-200 bg-slate-50/50 px-2.5 py-1.5 text-xs text-slate-800 focus:border-indigo-500 focus:bg-white focus:outline-none"
              />

              <button
                type="button"
                onClick={() => handleRemove(link.id)}
                aria-label={`Remove ${link.label}`}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
              >
                <TrashIcon size={14} />
              </button>
            </div>

            <input
              type="url"
              value={link.url}
              onChange={(e) => handleUpdate(link.id, { url: e.target.value })}
              placeholder="https://..."
              aria-label="Social URL"
              className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-2.5 py-1.5 font-mono text-xs text-slate-700 focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={handleAdd}
        className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-indigo-300 bg-indigo-50/50 px-3 py-2 text-xs font-semibold text-indigo-700 transition-colors hover:border-indigo-400 hover:bg-indigo-50"
      >
        <PlusIcon size={14} />
        Add Social Link
      </button>
    </div>
  );
}
