"use client";

import React, { useState } from "react";
import { MenuIcon, ShoppingBagIcon, XIcon } from "@/components/ui/Icons";
import type { GeneralSettings, HeaderSettings } from "@/types/theme";

interface StorefrontHeaderProps {
  general: GeneralSettings;
  header: HeaderSettings;
  isMobile: boolean;
  cartCount: number;
  onEditSection: () => void;
  onLinkClick: (label: string, url: string) => void;
}

export function StorefrontHeader({
  general,
  header,
  isMobile,
  cartCount,
  onEditSection,
  onLinkClick,
}: StorefrontHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const [prevLogoUrl, setPrevLogoUrl] = useState(header.logoUrl);

  if (prevLogoUrl !== header.logoUrl) {
    setPrevLogoUrl(header.logoUrl);
    setLogoFailed(false);
  }

  const storeInitial = (general.storeName || "Q").trim().charAt(0).toUpperCase();

  return (
    <header className="group/section relative border-b border-slate-200/80 bg-white">
      {/* Subtle Studio Hover Badge */}
      <button
        type="button"
        onClick={onEditSection}
        className="pointer-events-none absolute bottom-1.5 right-3 z-20 rounded-md bg-slate-900/85 px-2 py-0.5 text-[10px] font-medium text-white opacity-0 shadow-sm transition-opacity group-hover/section:pointer-events-auto group-hover/section:opacity-100"
      >
        Edit Header
      </button>

      {/* Announcement Bar */}
      {header.showAnnouncementBar && (
        <div
          className="px-4 py-2 text-center text-xs font-medium tracking-wide transition-colors duration-300"
          style={{
            backgroundColor: "var(--store-primary)",
            color: "var(--store-primary-contrast)",
          }}
        >
          {header.announcementText ||
            "Free express shipping on orders over $150"}
        </div>
      )}

      {/* Main Navigation Row */}
      <div
        className={`mx-auto flex items-center justify-between gap-4 ${
          isMobile ? "px-4 py-3.5" : "max-w-6xl px-6 py-4"
        }`}
      >
        {/* Logo & Store Name */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onLinkClick(general.storeName, "#top");
          }}
          className="flex min-w-0 items-center gap-2.5"
        >
          {header.logoUrl && !logoFailed ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={header.logoUrl}
              alt={`${general.storeName} logo`}
              onError={() => setLogoFailed(true)}
              className="h-8 w-8 shrink-0 rounded-lg object-cover ring-1 ring-black/5"
            />
          ) : (
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold shadow-2xs"
              style={{
                backgroundColor: "var(--store-primary)",
                color: "var(--store-primary-contrast)",
              }}
            >
              {storeInitial}
            </span>
          )}
          <span className="truncate text-base font-bold tracking-tight text-slate-900">
            {general.storeName || "Your Store"}
          </span>
        </a>

        {/* Desktop Nav Links */}
        {!isMobile && (
          <nav
            aria-label="Storefront navigation"
            className="flex flex-wrap items-center justify-center gap-6"
          >
            {header.navigationItems.map((item) => (
              <a
                key={item.id}
                href={item.url || "#"}
                onClick={(e) => {
                  e.preventDefault();
                  onLinkClick(item.label, item.url);
                }}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-[var(--store-primary)]"
              >
                {item.label || "Link"}
              </a>
            ))}
          </nav>
        )}

        {/* Right Actions: Cart + Mobile Hamburger */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onLinkClick("Shopping Bag", "#cart")}
            className="relative flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[var(--store-primary)] hover:text-[var(--store-primary)]"
          >
            <ShoppingBagIcon size={14} />
            <span>Bag</span>
            <span
              className="flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold"
              style={{
                backgroundColor: "var(--store-secondary)",
                color: "var(--store-secondary-contrast)",
              }}
            >
              {cartCount}
            </span>
          </button>

          {isMobile && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              className="rounded-lg border border-slate-200 p-1.5 text-slate-700 hover:bg-slate-50"
            >
              {mobileMenuOpen ? <XIcon size={16} /> : <MenuIcon size={16} />}
            </button>
          )}
        </div>
      </div>

      {/* Interactive Mobile Navigation Drawer */}
      {isMobile && mobileMenuOpen && (
        <div className="animate-fade-slide-in border-t border-slate-100 bg-slate-50/70 px-4 py-3">
          <nav className="flex flex-col gap-1.5">
            {header.navigationItems.length === 0 ? (
              <span className="text-xs text-slate-400">
                No menu items configured
              </span>
            ) : (
              header.navigationItems.map((item) => (
                <a
                  key={item.id}
                  href={item.url || "#"}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                    onLinkClick(item.label, item.url);
                  }}
                  className="rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 hover:bg-white hover:text-[var(--store-primary)]"
                >
                  {item.label || "Link"}
                </a>
              ))
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
