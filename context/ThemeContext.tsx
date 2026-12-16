"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from "react";
import { DEFAULT_THEME_CONFIG } from "@/data/defaultTheme";
import type {
  PreviewMode,
  ReorderableSectionId,
  TabId,
  ThemeConfig,
} from "@/types/theme";

const DRAFT_STORAGE_KEY = "qubegrid.themeStudio.draft.v1";
const SAVED_STORAGE_KEY = "qubegrid.themeStudio.saved.v1";
const MAX_HISTORY_STEPS = 40;

interface HistoryState {
  past: ThemeConfig[];
  present: ThemeConfig;
  future: ThemeConfig[];
  savedBaseline: ThemeConfig;
  hasHydrated: boolean;
}

type SectionKey = keyof Omit<ThemeConfig, "sectionOrder">;

type ThemeAction =
  | { type: "HYDRATE"; draft: ThemeConfig; saved: ThemeConfig }
  | {
      type: "UPDATE_SECTION";
      section: SectionKey;
      patch: Partial<ThemeConfig[SectionKey]>;
    }
  | { type: "REORDER_SECTIONS"; order: ReorderableSectionId[] }
  | { type: "APPLY_PRESET"; config: ThemeConfig }
  | { type: "UNDO" }
  | { type: "REDO" }
  | { type: "SAVE_BASELINE" }
  | { type: "DISCARD_CHANGES" }
  | { type: "RESET_TO_DEFAULTS" };

function pushHistory(
  state: HistoryState,
  nextPresent: ThemeConfig
): HistoryState {
  if (JSON.stringify(state.present) === JSON.stringify(nextPresent)) {
    return state;
  }
  const nextPast = [...state.past, state.present].slice(-MAX_HISTORY_STEPS);
  return {
    ...state,
    past: nextPast,
    present: nextPresent,
    future: [],
  };
}

function themeHistoryReducer(
  state: HistoryState,
  action: ThemeAction
): HistoryState {
  switch (action.type) {
    case "HYDRATE":
      return {
        past: [],
        present: action.draft,
        future: [],
        savedBaseline: action.saved,
        hasHydrated: true,
      };

    case "UPDATE_SECTION": {
      const currentSection = state.present[action.section];
      const nextPresent: ThemeConfig = {
        ...state.present,
        [action.section]: {
          ...currentSection,
          ...action.patch,
        },
      };
      return pushHistory(state, nextPresent);
    }

    case "REORDER_SECTIONS": {
      const nextPresent: ThemeConfig = {
        ...state.present,
        sectionOrder: action.order,
      };
      return pushHistory(state, nextPresent);
    }

    case "APPLY_PRESET": {
      return pushHistory(state, action.config);
    }

    case "UNDO": {
      if (state.past.length === 0) return state;
      const previous = state.past[state.past.length - 1];
      const nextPast = state.past.slice(0, -1);
      return {
        ...state,
        past: nextPast,
        present: previous,
        future: [state.present, ...state.future].slice(0, MAX_HISTORY_STEPS),
      };
    }

    case "REDO": {
      if (state.future.length === 0) return state;
      const next = state.future[0];
      const nextFuture = state.future.slice(1);
      return {
        ...state,
        past: [...state.past, state.present].slice(-MAX_HISTORY_STEPS),
        present: next,
        future: nextFuture,
      };
    }

    case "SAVE_BASELINE":
      return {
        ...state,
        savedBaseline: state.present,
      };

    case "DISCARD_CHANGES":
      return {
        ...state,
        past: [...state.past, state.present].slice(-MAX_HISTORY_STEPS),
        present: state.savedBaseline,
        future: [],
      };

    case "RESET_TO_DEFAULTS":
      return {
        ...state,
        past: [...state.past, state.present].slice(-MAX_HISTORY_STEPS),
        present: DEFAULT_THEME_CONFIG,
        future: [],
        savedBaseline: DEFAULT_THEME_CONFIG,
      };

    default:
      return state;
  }
}

function migrateHeroAssetPath(url: string | undefined): string | undefined {
  if (url === "/images/hero-atelier.svg") return "/images/hero-atelier.jpg";
  if (url === "/images/hero-obsidian.svg") return "/images/hero-obsidian.jpg";
  return url;
}

function mergeWithDefaults(parsed: Partial<ThemeConfig>): ThemeConfig {
  const heroParsed = parsed.hero
    ? {
        ...parsed.hero,
        backgroundImageUrl:
          migrateHeroAssetPath(parsed.hero.backgroundImageUrl) ??
          DEFAULT_THEME_CONFIG.hero.backgroundImageUrl,
      }
    : {};

  return {
    general: { ...DEFAULT_THEME_CONFIG.general, ...(parsed.general ?? {}) },
    header: { ...DEFAULT_THEME_CONFIG.header, ...(parsed.header ?? {}) },
    hero: { ...DEFAULT_THEME_CONFIG.hero, ...heroParsed },
    featuredProducts: {
      ...DEFAULT_THEME_CONFIG.featuredProducts,
      ...(parsed.featuredProducts ?? {}),
    },
    footer: { ...DEFAULT_THEME_CONFIG.footer, ...(parsed.footer ?? {}) },
    sectionOrder:
      Array.isArray(parsed.sectionOrder) && parsed.sectionOrder.length === 2
        ? parsed.sectionOrder
        : DEFAULT_THEME_CONFIG.sectionOrder,
  };
}

function safeReadStorage(key: string): ThemeConfig | null {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ThemeConfig>;
    return mergeWithDefaults(parsed);
  } catch {
    return null;
  }
}

function safeWriteStorage(key: string, config: ThemeConfig): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(config));
  } catch {
    // Ignore storage quota exceeded errors gracefully (e.g., large uploaded images)
  }
}

interface ThemeContextValue {
  theme: ThemeConfig;
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  previewMode: PreviewMode;
  setPreviewMode: (mode: PreviewMode) => void;
  updateSection: <K extends SectionKey>(
    section: K,
    patch: Partial<ThemeConfig[K]>
  ) => void;
  reorderSections: (order: ReorderableSectionId[]) => void;
  applyPreset: (config: ThemeConfig, presetName?: string) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  undoCount: number;
  redoCount: number;
  isDirty: boolean;
  isDefault: boolean;
  saveChanges: () => void;
  discardChanges: () => void;
  resetToDefaults: () => void;
  toast: string | null;
  showToast: (message: string) => void;
  hasHydrated: boolean;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [history, dispatch] = useReducer(themeHistoryReducer, {
    past: [],
    present: DEFAULT_THEME_CONFIG,
    future: [],
    savedBaseline: DEFAULT_THEME_CONFIG,
    hasHydrated: false,
  });

  const [activeTab, setActiveTab] = useState<TabId>("general");
  const [previewMode, setPreviewMode] = useState<PreviewMode>("desktop");
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 2800);
  }, []);

  // Hydrate persisted draft & saved baseline on mount
  useEffect(() => {
    const saved = safeReadStorage(SAVED_STORAGE_KEY) ?? DEFAULT_THEME_CONFIG;
    const draft = safeReadStorage(DRAFT_STORAGE_KEY) ?? saved;
    dispatch({ type: "HYDRATE", draft, saved });
  }, []);

  // Persist live draft to localStorage after hydration
  useEffect(() => {
    if (!history.hasHydrated) return;
    safeWriteStorage(DRAFT_STORAGE_KEY, history.present);
  }, [history.present, history.hasHydrated]);

  // Global Undo / Redo keyboard shortcuts (Ctrl/Cmd+Z, Ctrl/Cmd+Shift+Z, Ctrl+Y)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTextField =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;
      if (isTextField) return;

      const mod = e.metaKey || e.ctrlKey;
      if (!mod) return;

      if (e.key.toLowerCase() === "z" && !e.shiftKey) {
        if (history.past.length > 0) {
          e.preventDefault();
          dispatch({ type: "UNDO" });
        }
      } else if (
        (e.key.toLowerCase() === "z" && e.shiftKey) ||
        e.key.toLowerCase() === "y"
      ) {
        if (history.future.length > 0) {
          e.preventDefault();
          dispatch({ type: "REDO" });
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [history.past.length, history.future.length]);

  const updateSection = useCallback(
    <K extends SectionKey>(section: K, patch: Partial<ThemeConfig[K]>) => {
      dispatch({ type: "UPDATE_SECTION", section, patch });
    },
    []
  );

  const reorderSections = useCallback((order: ReorderableSectionId[]) => {
    dispatch({ type: "REORDER_SECTIONS", order });
  }, []);

  const applyPreset = useCallback(
    (config: ThemeConfig, presetName?: string) => {
      dispatch({ type: "APPLY_PRESET", config });
      showToast(
        presetName ? `Applied "${presetName}" preset` : "Theme preset applied"
      );
    },
    [showToast]
  );

  const undo = useCallback(() => dispatch({ type: "UNDO" }), []);
  const redo = useCallback(() => dispatch({ type: "REDO" }), []);

  const saveChanges = useCallback(() => {
    safeWriteStorage(SAVED_STORAGE_KEY, history.present);
    safeWriteStorage(DRAFT_STORAGE_KEY, history.present);
    dispatch({ type: "SAVE_BASELINE" });
    showToast("Theme snapshot saved to browser storage");
  }, [history.present, showToast]);

  const discardChanges = useCallback(() => {
    dispatch({ type: "DISCARD_CHANGES" });
    showToast("Unsaved draft changes discarded");
  }, [showToast]);

  const resetToDefaults = useCallback(() => {
    safeWriteStorage(SAVED_STORAGE_KEY, DEFAULT_THEME_CONFIG);
    safeWriteStorage(DRAFT_STORAGE_KEY, DEFAULT_THEME_CONFIG);
    dispatch({ type: "RESET_TO_DEFAULTS" });
    showToast("Theme restored to factory defaults");
  }, [showToast]);

  const isDirty = useMemo(
    () =>
      JSON.stringify(history.present) !== JSON.stringify(history.savedBaseline),
    [history.present, history.savedBaseline]
  );

  const isDefault = useMemo(
    () =>
      JSON.stringify(history.present) === JSON.stringify(DEFAULT_THEME_CONFIG),
    [history.present]
  );

  const value: ThemeContextValue = {
    theme: history.present,
    activeTab,
    setActiveTab,
    previewMode,
    setPreviewMode,
    updateSection,
    reorderSections,
    applyPreset,
    undo,
    redo,
    canUndo: history.past.length > 0,
    canRedo: history.future.length > 0,
    undoCount: history.past.length,
    redoCount: history.future.length,
    isDirty,
    isDefault,
    saveChanges,
    discardChanges,
    resetToDefaults,
    toast,
    showToast,
    hasHydrated: history.hasHydrated,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useThemeStudio(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useThemeStudio must be used within a ThemeProvider");
  }
  return ctx;
}
