"use client";

import React from "react";
import { DynamicFormRenderer } from "@/components/form/DynamicFormRenderer";
import { SectionOrderBar } from "@/components/studio/SectionOrderBar";
import {
  PaletteIcon,
  PanelBottomIcon,
  PanelTopIcon,
  ShoppingBagIcon,
  SparklesIcon,
} from "@/components/ui/Icons";
import { TAB_SCHEMAS } from "@/data/formSchemas";
import { useThemeStudio } from "@/context/ThemeContext";
import type { TabId, ThemeConfig } from "@/types/theme";

interface TabDefinition {
  id: TabId;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const TABS: TabDefinition[] = [
  { id: "general", label: "General", shortLabel: "General", icon: PaletteIcon },
  { id: "header", label: "Header", shortLabel: "Header", icon: PanelTopIcon },
  { id: "hero", label: "Hero Section", shortLabel: "Hero", icon: SparklesIcon },
  {
    id: "featuredProducts",
    label: "Featured Products",
    shortLabel: "Products",
    icon: ShoppingBagIcon,
  },
  { id: "footer", label: "Footer", shortLabel: "Footer", icon: PanelBottomIcon },
];

export function CustomizationPanel() {
  const { theme, activeTab, setActiveTab, updateSection } = useThemeStudio();

  const currentSchema = TAB_SCHEMAS[activeTab];
  const currentValues = theme[activeTab] as unknown as Record<string, unknown>;

  const handleFieldChange = (key: string, value: unknown) => {
    updateSection(
      activeTab,
      { [key]: value } as Partial<ThemeConfig[typeof activeTab]>
    );
  };

  return (
    <aside
      aria-label="Theme customization panel"
      className="flex h-full w-full shrink-0 flex-col border-r border-slate-200/90 bg-white lg:w-[400px] xl:w-[430px]"
    >
      {/* 5-Tab Section Navigation */}
      <nav
        aria-label="Customization sections"
        className="grid grid-cols-5 gap-1 border-b border-slate-200/80 bg-slate-50/60 p-2"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          const isSectionDisabled =
            (tab.id === "hero" && !theme.hero.enabled) ||
            (tab.id === "featuredProducts" && !theme.featuredProducts.enabled);

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex flex-col items-center justify-center gap-1 rounded-xl px-1.5 py-2 text-[11px] font-semibold transition-all duration-150 ${
                active
                  ? "bg-white text-indigo-700 shadow-xs ring-1 ring-slate-200/90"
                  : "text-slate-500 hover:bg-white/70 hover:text-slate-800"
              }`}
              title={tab.label}
            >
              <Icon
                size={16}
                className={active ? "text-indigo-600" : "text-slate-400"}
              />
              <span className="truncate max-w-full">{tab.shortLabel}</span>
              {isSectionDisabled && (
                <span
                  className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-slate-300"
                  title="Section disabled in preview"
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* Drag & Drop Storefront Section Reordering */}
      <SectionOrderBar />

      {/* Schema-driven Form Body */}
      <div className="studio-scroll flex-1 overflow-y-auto p-4 sm:p-5">
        <div key={activeTab} className="animate-fade-slide-in">
          <DynamicFormRenderer
            schema={currentSchema}
            values={currentValues}
            onChange={handleFieldChange}
          />
        </div>
      </div>
    </aside>
  );
}
