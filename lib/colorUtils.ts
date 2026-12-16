import type { CSSProperties } from "react";
import { FONT_OPTIONS } from "@/data/defaultTheme";
import type { GeneralSettings } from "@/types/theme";

const HEX_REGEX = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

export function isValidHex(value: string): boolean {
  return HEX_REGEX.test(value.trim());
}

export function normalizeHex(value: string, fallback = "#4f46e5"): string {
  const trimmed = value.trim();
  if (!HEX_REGEX.test(trimmed)) return fallback;
  if (trimmed.length === 4) {
    const r = trimmed[1];
    const g = trimmed[2];
    const b = trimmed[3];
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }
  return trimmed.toLowerCase();
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = normalizeHex(hex).slice(1);
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

function channelLuminance(c: number): number {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

export function getRelativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  return (
    0.2126 * channelLuminance(r) +
    0.7152 * channelLuminance(g) +
    0.0722 * channelLuminance(b)
  );
}

export function getContrastRatio(hexA: string, hexB: string): number {
  const l1 = getRelativeLuminance(hexA);
  const l2 = getRelativeLuminance(hexB);
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (bright + 0.05) / (dark + 0.05);
}

export function getContrastTextColor(bgHex: string): "#ffffff" | "#0f172a" {
  const whiteContrast = getContrastRatio(bgHex, "#ffffff");
  const slateContrast = getContrastRatio(bgHex, "#0f172a");
  return whiteContrast >= slateContrast ? "#ffffff" : "#0f172a";
}

export function hexToRgba(hex: string, alpha: number): string {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function resolveFontVariable(fontId: GeneralSettings["fontFamily"]): string {
  const matched = FONT_OPTIONS.find((f) => f.id === fontId);
  return matched ? matched.cssVariable : "var(--font-plus-jakarta)";
}

/**
 * Generates CSS custom properties injected onto the storefront preview root
 * so primary/secondary colors and font changes update dynamically without reloads.
 */
export function buildStoreThemeVariables(
  general: GeneralSettings
): CSSProperties {
  const primary = normalizeHex(general.primaryColor, "#4f46e5");
  const secondary = normalizeHex(general.secondaryColor, "#0f766e");

  return {
    "--store-primary": primary,
    "--store-secondary": secondary,
    "--store-primary-contrast": getContrastTextColor(primary),
    "--store-secondary-contrast": getContrastTextColor(secondary),
    "--store-primary-soft": hexToRgba(primary, 0.1),
    "--store-primary-ring": hexToRgba(primary, 0.25),
    "--store-secondary-soft": hexToRgba(secondary, 0.12),
    "--store-font-family": resolveFontVariable(general.fontFamily),
  } as CSSProperties;
}
