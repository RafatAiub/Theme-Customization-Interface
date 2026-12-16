"use client";

import React from "react";
import { ExternalLinkIcon, GlobeIcon } from "@/components/ui/Icons";
import type {
  FooterSettings,
  GeneralSettings,
  NavItem,
} from "@/types/theme";

interface StorefrontFooterProps {
  general: GeneralSettings;
  footer: FooterSettings;
  navigationItems: NavItem[];
  isMobile: boolean;
  onEditSection: () => void;
  onLinkClick: (label: string, url: string) => void;
}

export function StorefrontFooter({
  general,
  footer,
  navigationItems,
  isMobile,
  onEditSection,
  onLinkClick,
}: StorefrontFooterProps) {
  return (
    <footer className="group/section relative border-t border-slate-200 bg-slate-950 text-slate-300">
      <button
        type="button"
        onClick={onEditSection}
        className="pointer-events-none absolute right-3 top-3 z-20 rounded-md bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-slate-900 opacity-0 shadow-sm transition-opacity group-hover/section:pointer-events-auto group-hover/section:opacity-100"
      >
        Edit Footer
      </button>

      <div
        className={`mx-auto max-w-6xl ${isMobile ? "px-5 py-10" : "px-6 py-14"}`}
      >
        <div
          className={`grid gap-8 ${
            isMobile ? "grid-cols-1" : "grid-cols-12"
          }`}
        >
          {/* Brand Summary */}
          <div className={isMobile ? "" : "col-span-5"}>
            <div className="flex items-center gap-2">
              <span
                className="h-3 w-3 rounded-sm"
                style={{ backgroundColor: "var(--store-primary)" }}
              />
              <span className="text-base font-bold tracking-tight text-white">
                {general.storeName || "Your Store"}
              </span>
            </div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-400">
              {footer.description ||
                "Add a brand description in the Footer settings tab."}
            </p>
          </div>

          {/* Navigation Echo */}
          <div className={isMobile ? "" : "col-span-3"}>
            <h3 className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
              Explore
            </h3>
            <ul className="mt-3 space-y-2">
              {navigationItems.slice(0, 5).map((item) => (
                <li key={item.id}>
                  <a
                    href={item.url || "#"}
                    onClick={(e) => {
                      e.preventDefault();
                      onLinkClick(item.label, item.url);
                    }}
                    className="text-xs text-slate-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className={isMobile ? "" : "col-span-4"}>
            <h3 className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
              Connect
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {footer.socialLinks.length === 0 ? (
                <span className="text-xs text-slate-500">
                  No social links configured
                </span>
              ) : (
                footer.socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.url || "#"}
                    onClick={(e) => {
                      e.preventDefault();
                      onLinkClick(social.label, social.url);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-[var(--store-secondary)] hover:text-white"
                  >
                    <GlobeIcon
                      size={12}
                      style={{ color: "var(--store-secondary)" }}
                    />
                    <span>{social.label || social.platform}</span>
                    <ExternalLinkIcon size={10} className="opacity-50" />
                  </a>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-6 text-[11px] text-slate-500">
          <span>
            {footer.copyrightText ||
              `© 2026 ${general.storeName || "Your Store"}. All rights reserved.`}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: "var(--store-secondary)" }}
            />
            Powered by QubeGrid Theme Engine
          </span>
        </div>
      </div>
    </footer>
  );
}
