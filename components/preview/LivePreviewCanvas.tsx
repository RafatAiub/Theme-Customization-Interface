"use client";

import React, { useMemo, useState } from "react";
import { StorefrontFooter } from "@/components/preview/StorefrontFooter";
import { StorefrontHeader } from "@/components/preview/StorefrontHeader";
import { StorefrontHero } from "@/components/preview/StorefrontHero";
import { StorefrontProducts } from "@/components/preview/StorefrontProducts";
import { EyeOffIcon } from "@/components/ui/Icons";
import { FONT_OPTIONS } from "@/data/defaultTheme";
import { useThemeStudio } from "@/context/ThemeContext";
import { buildStoreThemeVariables } from "@/lib/colorUtils";
import type { Product, ReorderableSectionId } from "@/types/theme";

export function LivePreviewCanvas() {
  const {
    theme,
    previewMode,
    setActiveTab,
    updateSection,
    showToast,
  } = useThemeStudio();

  const [cartCount, setCartCount] = useState(2);

  const isMobile = previewMode === "mobile";
  const themeStyle = useMemo(
    () => buildStoreThemeVariables(theme.general),
    [theme.general]
  );

  const activeFontLabel =
    FONT_OPTIONS.find((f) => f.id === theme.general.fontFamily)?.label ??
    "Plus Jakarta Sans";

  const handleLinkClick = (label: string, url: string) => {
    showToast(`Preview link: "${label}" (${url || "#"})`);
  };

  const handleAddToBag = (product: Product) => {
    setCartCount((prev) => prev + 1);
    showToast(`Added "${product.name}" to preview bag`);
  };

  const renderDynamicSection = (sectionId: ReorderableSectionId) => {
    if (sectionId === "hero") {
      if (!theme.hero.enabled) return null;
      return (
        <StorefrontHero
          key="hero"
          hero={theme.hero}
          isMobile={isMobile}
          onEditSection={() => setActiveTab("hero")}
          onCtaClick={handleLinkClick}
        />
      );
    }

    if (sectionId === "featuredProducts") {
      if (!theme.featuredProducts.enabled) return null;
      return (
        <StorefrontProducts
          key="featuredProducts"
          featuredProducts={theme.featuredProducts}
          isMobile={isMobile}
          onAddToBag={handleAddToBag}
          onEditSection={() => setActiveTab("featuredProducts")}
        />
      );
    }

    return null;
  };

  const allBodyDisabled =
    !theme.hero.enabled && !theme.featuredProducts.enabled;

  return (
    <main
      aria-label="Live storefront preview"
      className="studio-canvas-grid studio-scroll relative flex flex-1 flex-col items-center overflow-y-auto px-3 py-5 sm:px-6 sm:py-7"
    >
      {/* Subtle Live Token Telemetry Bar */}
      <div className="mb-4 flex w-full max-w-[1140px] flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-slate-500">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 font-medium text-slate-700 shadow-2xs ring-1 ring-slate-200/80">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            Live Preview
          </span>
          <span className="hidden rounded-full bg-white/80 px-2.5 py-1 font-mono text-[10px] text-slate-500 ring-1 ring-slate-200/70 sm:inline-flex">
            {isMobile ? "390 × Mobile Viewport" : "100% Desktop Viewport"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-medium text-slate-600 ring-1 ring-slate-200/70">
            <span
              className="h-2.5 w-2.5 rounded-full border border-black/10"
              style={{ backgroundColor: theme.general.primaryColor }}
            />
            <span
              className="h-2.5 w-2.5 rounded-full border border-black/10"
              style={{ backgroundColor: theme.general.secondaryColor }}
            />
            <span className="hidden sm:inline">{activeFontLabel}</span>
          </span>
        </div>
      </div>

      {/* Animated Browser / Device Viewport Frame */}
      <div
        className={`w-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isMobile
            ? "max-w-[398px] rounded-[42px] border-[8px] border-slate-900 bg-slate-900 p-1 shadow-[0_28px_70px_-15px_rgba(15,23,42,0.38)]"
            : "max-w-[1140px] rounded-2xl border border-slate-200/90 bg-white shadow-[0_20px_60px_-15px_rgba(15,23,42,0.14)]"
        }`}
      >
        {/* Device / Browser Chrome Top */}
        {isMobile ? (
          <div className="flex items-center justify-between rounded-t-[32px] bg-white px-6 pb-2 pt-3 text-[11px] font-semibold text-slate-900">
            <span>9:41</span>
            <div className="h-4 w-24 rounded-full bg-slate-900" />
            <span className="font-mono text-[10px] text-slate-500">5G</span>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-4 rounded-t-2xl border-b border-slate-200/80 bg-slate-50/90 px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <div className="flex max-w-md flex-1 items-center justify-center rounded-lg border border-slate-200/80 bg-white px-3 py-1 text-[11px] font-medium text-slate-400">
              https://
              <span className="text-slate-700">
                {(theme.general.storeName || "store")
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, "-")
                  .replace(/(^-|-$)/g, "") || "qubegrid"}
                .qubegrid.shop
              </span>
            </div>
            <div className="w-10" />
          </div>
        )}

        {/* Storefront Root with Injected CSS Custom Properties */}
        <div
          id="top"
          style={{
            ...themeStyle,
            fontFamily: "var(--store-font-family)",
          }}
          className={`overflow-hidden bg-white text-slate-900 transition-all duration-300 ${
            isMobile ? "rounded-b-[32px]" : "rounded-b-2xl"
          }`}
        >
          <StorefrontHeader
            general={theme.general}
            header={theme.header}
            isMobile={isMobile}
            cartCount={cartCount}
            onEditSection={() => setActiveTab("header")}
            onLinkClick={handleLinkClick}
          />

          {/* Dynamically Reordered Body Sections */}
          {theme.sectionOrder.map((sectionId) =>
            renderDynamicSection(sectionId)
          )}

          {allBodyDisabled && (
            <div className="flex flex-col items-center justify-center border-y border-dashed border-slate-200 bg-slate-50/70 px-6 py-20 text-center">
              <EyeOffIcon size={24} className="mb-3 text-slate-300" />
              <h3 className="text-sm font-semibold text-slate-700">
                All body sections are currently disabled
              </h3>
              <p className="mt-1 max-w-xs text-xs text-slate-500">
                Enable Hero Section or Featured Products from the left panel to
                preview them here.
              </p>
              <button
                type="button"
                onClick={() => {
                  updateSection("hero", { enabled: true });
                  updateSection("featuredProducts", { enabled: true });
                }}
                className="mt-4 rounded-full bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-indigo-600"
              >
                Re-enable Sections
              </button>
            </div>
          )}

          <StorefrontFooter
            general={theme.general}
            footer={theme.footer}
            navigationItems={theme.header.navigationItems}
            isMobile={isMobile}
            onEditSection={() => setActiveTab("footer")}
            onLinkClick={handleLinkClick}
          />
        </div>
      </div>
    </main>
  );
}
