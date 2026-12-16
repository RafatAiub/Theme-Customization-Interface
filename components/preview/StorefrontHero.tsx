"use client";

import React, { useState } from "react";
import { ArrowRightIcon } from "@/components/ui/Icons";
import type { HeroSettings } from "@/types/theme";

interface StorefrontHeroProps {
  hero: HeroSettings;
  isMobile: boolean;
  onEditSection: () => void;
  onCtaClick: (label: string, url: string) => void;
}

export function StorefrontHero({
  hero,
  isMobile,
  onEditSection,
  onCtaClick,
}: StorefrontHeroProps) {
  const [bgFailed, setBgFailed] = useState(false);
  const [prevBgUrl, setPrevBgUrl] = useState(hero.backgroundImageUrl);

  if (prevBgUrl !== hero.backgroundImageUrl) {
    setPrevBgUrl(hero.backgroundImageUrl);
    setBgFailed(false);
  }

  return (
    <section
      aria-label="Hero banner"
      className="group/section relative overflow-hidden bg-slate-900"
    >
      <button
        type="button"
        onClick={onEditSection}
        className="pointer-events-none absolute right-3 top-3 z-20 rounded-md bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-slate-900 opacity-0 shadow-sm transition-opacity group-hover/section:pointer-events-auto group-hover/section:opacity-100"
      >
        Edit Hero
      </button>

      {/* Background Image or Dynamic Gradient Fallback */}
      {hero.backgroundImageUrl && !bgFailed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={hero.backgroundImageUrl}
          alt="Hero backdrop"
          onError={() => setBgFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, var(--store-primary) 0%, #0f172a 65%, var(--store-secondary) 100%)",
          }}
        />
      )}

      {/* Atmospheric Theme Scrim for Crisp Text Contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(105deg, rgba(15, 23, 42, 0.86) 0%, rgba(15, 23, 42, 0.62) 55%, rgba(15, 23, 42, 0.35) 100%)",
        }}
      />

      <div
        className={`relative z-10 mx-auto ${
          isMobile ? "px-5 py-14" : "max-w-6xl px-8 py-24"
        }`}
      >
        <div className={isMobile ? "max-w-full" : "max-w-2xl"}>
          <div
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-white/90 backdrop-blur-sm"
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: "var(--store-secondary)" }}
            />
            New Collection
          </div>

          <h1
            className={`font-bold tracking-tight text-white ${
              isMobile
                ? "text-3xl leading-[1.15]"
                : "text-4xl leading-[1.1] lg:text-5xl"
            }`}
          >
            {hero.heading || "Elevate your everyday storefront."}
          </h1>

          <p
            className={`mt-4 leading-relaxed text-slate-200/90 ${
              isMobile ? "text-sm" : "text-base sm:text-lg"
            }`}
          >
            {hero.subheading ||
              "Add a compelling subheading to introduce your brand and featured catalog."}
          </p>

          {hero.buttonText && (
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={hero.buttonUrl || "#featured-products"}
                onClick={(e) => {
                  e.preventDefault();
                  onCtaClick(hero.buttonText, hero.buttonUrl);
                }}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold shadow-lg transition-transform hover:-translate-y-0.5 active:translate-y-0"
                style={{
                  backgroundColor: "var(--store-primary)",
                  color: "var(--store-primary-contrast)",
                }}
              >
                <span>{hero.buttonText}</span>
                <ArrowRightIcon size={15} />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
