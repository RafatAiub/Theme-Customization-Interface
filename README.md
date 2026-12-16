# QubeGrid Theme Studio

An interactive **E-Commerce Theme Customization Interface** built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**. Store owners can customize storefront branding, colors, typography, navigation, hero banners, featured products, and footer content with an instantaneous, responsive live preview.

- **Live Deployment**: [https://qubegrid-theme-studio-gilt.vercel.app](https://qubegrid-theme-studio-gilt.vercel.app)
- **GitHub Repository**: [https://github.com/RafatAiub/Theme-Customization-Interface](https://github.com/RafatAiub/Theme-Customization-Interface)

---

## 1. Setup Instructions

### Prerequisites
- **Node.js**: `>= 20.19` (or `>= 22`)
- **Package Manager**: `npm` (ships with Node.js)

> No backend services, databases, or `.env` variables are required. All product catalog data is mocked locally and theme drafts persist in browser `localStorage`.

### Clone & Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/RafatAiub/Theme-Customization-Interface.git
cd Theme-Customization-Interface

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Verification & Production Build

```bash
# TypeScript type-check
npx tsc --noEmit

# ESLint check
npm run lint

# Optimized production build & local server
npm run build
npm run start
```

### Keyboard Shortcuts
- `Ctrl + Z` / `Cmd + Z`: Undo last theme change (outside text inputs)
- `Ctrl + Shift + Z` / `Ctrl + Y` / `Cmd + Shift + Z`: Redo

---

## 2. Features Overview

- **5-Tab Customization Panel**:
  - **General**: Store name, Primary & Secondary color pickers (with hex input, quick swatches, and live WCAG contrast ratio badges), and 5 self-hosted Google Fonts (`Plus Jakarta Sans`, `Inter`, `Space Grotesk`, `Playfair Display`, `DM Sans`).
  - **Header**: Logo URL or local file upload (`FileReader` preview), navigation menu builder (add, edit, reorder, remove), and announcement bar toggle + message.
  - **Hero Section**: Visibility toggle, heading, subheading, background image URL or local upload, CTA text, and CTA URL.
  - **Featured Products**: Visibility toggle, heading, product display count (`1–8`), and searchable visual product selector from an 8-item catalog.
  - **Footer**: Brand description, social media links manager, and copyright line.
- **Live Storefront Preview**:
  - Zero-refresh instant updates via CSS custom properties (`--store-primary`, `--store-secondary`, `--store-primary-contrast`, `--store-secondary-contrast`, `--store-font-family`).
  - Smooth transitions between **Desktop** browser chrome and a `390px` **Mobile** device frame (including an interactive mobile navigation drawer and internal scrolling).
  - Disabled sections unmount immediately from the live preview.
- **Bonus Capabilities**:
  - 40-step **Undo / Redo** history stack.
  - **Drag-and-drop** section reordering (`Hero Section` & `Featured Products`) in `SectionOrderBar`.
  - Local image file selection with instant preview (`ImageUploadField`).
  - Declarative schema-driven `DynamicFormRenderer`.
  - Accessible confirmation modal (`ConfirmDialog`) before discarding unsaved edits or resetting to defaults.
  - 3 curated one-click theme presets (`QubeGrid Atelier`, `Obsidian Studio`, `Botanical Craft`).

---

## 3. Component Architecture & State Management

### Project Structure

```text
app/
  layout.tsx              # Loads Next.js Google Fonts & global metadata
  globals.css             # Studio backdrop grid, custom scrollbars & keyframes
  page.tsx                # App Router entry rendering <ThemeStudio />
types/
  theme.ts                # Interfaces: ThemeConfig, Product, SectionFormSchema, BaseFormField
data/
  mockProducts.ts         # Predefined 8-item catalog (MOCK_PRODUCTS)
  defaultTheme.ts         # DEFAULT_THEME_CONFIG, FONT_OPTIONS, THEME_PRESETS
  formSchemas.ts          # Declarative tab schemas (TAB_SCHEMAS)
lib/
  colorUtils.ts           # Hex normalization, WCAG contrast math & buildStoreThemeVariables()
context/
  ThemeContext.tsx        # ThemeProvider, useThemeStudio(), reducer history & localStorage sync
components/
  ui/                     # Reusable SVG Icons & accessible ConfirmDialog
  form/                   # DynamicFormRenderer + Color, Image, NavItems, SocialLinks & ProductSelector
  studio/                 # ThemeStudio, StudioHeader, SectionOrderBar (DnD), CustomizationPanel
  preview/                # LivePreviewCanvas + StorefrontHeader, Hero, Products & Footer
```

### Architecture & Data Flow

```text
  CustomizationPanel (TAB_SCHEMAS + DynamicFormRenderer)
            │
            │  updateSection(tabId, patch) / reorderSections(order)
            ▼
  ThemeContext (useReducer HistoryState: { past, present, future, savedBaseline, hasHydrated })
            │
            ├──► localStorage ("qubegrid.themeStudio.draft.v1" / ".saved.v1")
            │
            └──► LivePreviewCanvas
                   ├── Injects CSS vars via buildStoreThemeVariables(theme.general)
                   └── Renders Header → theme.sectionOrder[Hero | FeaturedProducts] → Footer
```

### How State Management Works

1. **Centralized Reducer with Immutable Undo/Redo (`context/ThemeContext.tsx`)**
   - `ThemeProvider` manages state via `themeHistoryReducer` over `{ past, present, future, savedBaseline, hasHydrated }`.
   - Actions such as `UPDATE_SECTION`, `REORDER_SECTIONS`, and `APPLY_PRESET` pass through `pushHistory()`, which skips no-op edits, pushes the previous `present` snapshot onto `past` (capped at `MAX_HISTORY_STEPS = 40`), and clears `future`.
   - `UNDO` and `REDO` shift snapshots cleanly between `past`, `present`, and `future`.

2. **Draft vs. Saved Baseline (`isDirty` & Confirmation Guards)**
   - `savedBaseline` tracks the last explicitly saved snapshot (`SAVE_BASELINE`), independent from `DEFAULT_THEME_CONFIG`.
   - Comparing `present` to `savedBaseline` drives the `Unsaved` / `Saved` indicator and enables the **Discard** action, which prompts `ConfirmDialog` before dispatching `DISCARD_CHANGES` or `RESET_TO_DEFAULTS`.

3. **SSR-Safe Hydration & Browser Persistence**
   - Initial render uses `DEFAULT_THEME_CONFIG` so SSR and initial client hydration match with zero flicker.
   - On mount, `useEffect` reads `localStorage` (`qubegrid.themeStudio.saved.v1` and `qubegrid.themeStudio.draft.v1`), merges safely with defaults via `mergeWithDefaults()`, and dispatches a single atomic `HYDRATE` action (`hasHydrated: true`) before subsequent draft edits auto-sync back to `localStorage`.

4. **Schema-Driven Form Rendering (`components/form/DynamicFormRenderer.tsx`)**
   - Rather than hardcoding separate form layouts per tab, each of the 5 tabs passes its `SectionFormSchema` from `data/formSchemas.ts` and the corresponding slice `theme[activeTab]` into `DynamicFormRenderer`.
   - Field controls (`color`, `image`, `toggle`, `number`, `select`, `nav-items`, `social-links`, `product-picker`) share one controlled `onChange(key, value)` contract, making new sections or fields purely declarative.

5. **Dynamic CSS Tokens & Viewport Isolation (`lib/colorUtils.ts` & `LivePreviewCanvas.tsx`)**
   - `buildStoreThemeVariables()` computes `--store-primary`, `--store-secondary`, WCAG-calculated `--store-primary-contrast` / `--store-secondary-contrast`, soft tint variables, and `--store-font-family` and injects them onto `#top` inside `LivePreviewCanvas`.
   - Storefront components accept an explicit `isMobile` prop derived from `previewMode` (`"desktop" | "mobile"`), so mobile drawer behavior and responsive grids match the simulated viewport frame regardless of the outer browser window size.
