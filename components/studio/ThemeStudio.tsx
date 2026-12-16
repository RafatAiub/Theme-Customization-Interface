"use client";

import React, { useState } from "react";
import { LivePreviewCanvas } from "@/components/preview/LivePreviewCanvas";
import { CustomizationPanel } from "@/components/studio/CustomizationPanel";
import { StudioHeader } from "@/components/studio/StudioHeader";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { CheckIcon, EyeIcon, SlidersIcon } from "@/components/ui/Icons";
import { ThemeProvider, useThemeStudio } from "@/context/ThemeContext";

type PendingDialog = "discard" | "reset" | null;

function ThemeStudioWorkspace() {
  const { discardChanges, resetToDefaults, toast } = useThemeStudio();
  const [pendingDialog, setPendingDialog] = useState<PendingDialog>(null);
  const [mobilePane, setMobilePane] = useState<"editor" | "preview">("editor");

  const handleConfirm = () => {
    if (pendingDialog === "discard") {
      discardChanges();
    } else if (pendingDialog === "reset") {
      resetToDefaults();
    }
    setPendingDialog(null);
  };

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#f4f5f7]">
      <StudioHeader
        onRequestDiscard={() => setPendingDialog("discard")}
        onRequestReset={() => setPendingDialog("reset")}
      />

      {/* Split Dashboard Workspace */}
      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        {/* Left: Theme Customization Panel */}
        <div
          className={`${
            mobilePane === "editor" ? "flex" : "hidden"
          } h-full w-full lg:flex lg:w-auto`}
        >
          <CustomizationPanel />
        </div>

        {/* Right: Live Storefront Preview */}
        <div
          className={`${
            mobilePane === "preview" ? "flex" : "hidden"
          } h-full min-h-0 min-w-0 flex-1 lg:flex`}
        >
          <LivePreviewCanvas />
        </div>

        {/* Mobile / Tablet Pane Toggle */}
        <div className="fixed bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 rounded-full border border-slate-200 bg-white/95 p-1 shadow-xl backdrop-blur-md lg:hidden">
          <button
            type="button"
            onClick={() => setMobilePane("editor")}
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              mobilePane === "editor"
                ? "bg-slate-900 text-white"
                : "text-slate-600"
            }`}
          >
            <SlidersIcon size={13} />
            <span>Customize</span>
          </button>
          <button
            type="button"
            onClick={() => setMobilePane("preview")}
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              mobilePane === "preview"
                ? "bg-slate-900 text-white"
                : "text-slate-600"
            }`}
          >
            <EyeIcon size={13} />
            <span>Preview</span>
          </button>
        </div>
      </div>

      {/* Confirmation Dialog Before Discarding / Resetting Changes */}
      <ConfirmDialog
        open={pendingDialog !== null}
        title={
          pendingDialog === "discard"
            ? "Discard unsaved changes?"
            : "Reset theme to factory defaults?"
        }
        description={
          pendingDialog === "discard"
            ? "This will revert your current draft back to your last saved snapshot. You can still use Undo if needed."
            : "This will restore all colors, typography, navigation items, sections, and footer copy back to the default QubeGrid Atelier theme."
        }
        confirmLabel={
          pendingDialog === "discard" ? "Discard Draft" : "Reset Theme"
        }
        variant={pendingDialog === "discard" ? "warning" : "danger"}
        onConfirm={handleConfirm}
        onCancel={() => setPendingDialog(null)}
      />

      {/* Floating Feedback Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-fade-slide-in fixed bottom-5 right-5 z-40 hidden items-center gap-2 rounded-full border border-slate-800 bg-slate-900 px-4 py-2 text-xs font-medium text-white shadow-xl sm:inline-flex"
        >
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-slate-950">
            <CheckIcon size={11} />
          </span>
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export function ThemeStudio() {
  return (
    <ThemeProvider>
      <ThemeStudioWorkspace />
    </ThemeProvider>
  );
}
