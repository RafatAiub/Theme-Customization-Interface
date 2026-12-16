# QubeGrid Theme Studio

An interactive **E-Commerce Theme Customization Interface** built with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS**. Store owners can customize storefront branding, colors, typography, navigation, hero banners, featured products, and footer content with an instantaneous, responsive live preview.

- **Live Deployment**: [https://qubegrid-theme-studio-gilt.vercel.app](https://qubegrid-theme-studio-gilt.vercel.app)
- **Repository**: [https://github.com/RafatAiub/Theme-Customization-Interface](https://github.com/RafatAiub/Theme-Customization-Interface)

---

## Key Features

### Customization Dashboard
- **Split-Pane Studio Layout**: Fixed customization inspector on the left paired with an interactive live storefront canvas on the right (plus a responsive switcher on tablet/mobile screens).
- **5 Structured Customization Tabs**:
  1. **General**: Store name, Primary color, Secondary color (with hex input, swatches & WCAG contrast badge), and Font selection across 5 Google Fonts (`Plus Jakarta Sans`, `Inter`, `Space Grotesk`, `Playfair Display`, `DM Sans`).
  2. **Header**: Logo URL or local file upload, dynamic navigation menu item builder (add, edit, reorder, remove), and show/hide announcement bar with custom copy.
  3. **Hero Section**: Toggle section visibility, heading, subheading, background image URL or local file upload, CTA button text, and CTA button URL.
  4. **Featured Products**: Toggle section visibility, section heading, number of displayed products (1–8), and searchable visual product picker from a predefined 8-item catalog.
  5. **Footer**: Brand description, social media links manager, and copyright text.

### Live Storefront Preview
- **Instant Zero-Refresh Updates**: Every setting updates the storefront in real time.
- **Desktop & Mobile Viewport Modes**: Smooth animated transitions between full-width Desktop browser chrome and a `390px` Mobile device frame (including interactive mobile navigation drawer).
- **Dynamic CSS Variables**: Primary/secondary colors and computed accessible contrast foregrounds are injected dynamically onto the storefront root via CSS custom properties (`--store-primary`, `--store-secondary`, `--store-primary-contrast`, `--store-secondary-contrast`, `--store-font-family`).
- **Dynamic Section Visibility**: Disabled sections immediately unmount from the storefront preview.

### Implemented Bonus Features
- **Undo / Redo History**: Full immutable history stack (up to 40 steps) with toolbar buttons and keyboard shortcuts (`Ctrl/Cmd + Z`, `Ctrl/Cmd + Shift + Z`, `Ctrl/Cmd + Y`).
- **Drag-and-Drop Section Reordering**: Reorder `Hero Section` and `Featured Products` via drag-and-drop (or quick swap/visibility controls) in the Storefront Layout Order bar.
- **Local Image Upload Preview**: Select PNG/JPG/SVG/WebP files directly from disk via `FileReader` (no upload API required) with instant preview and `localStorage` persistence.
- **Reusable Dynamic Form Renderer**: Declarative schema-driven `DynamicFormRenderer` maps strongly typed section schemas (`data/formSchemas.ts`) uniformly to text, color, image, toggle, range, selector, and list-builder controls.
- **Smooth Preview Mode Transitions**: Hardware-accelerated CSS cubic-bezier transitions when switching between Desktop and Mobile viewports.
- **Confirmation Dialogs**: Accessible modal confirmation before discarding unsaved draft changes or resetting the theme to defaults.
- **Curated Presets & Local Storage**: Switch between 3 ready-made theme presets and persist drafts/snapshots locally in browser storage.

---

## Setup Instructions

### Prerequisites
- Node.js `>= 20.19` (or `>= 22`)
- `npm`

### Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Open in your browser
# http://localhost:3000
```

### Production Build & Checks

```bash
npm run lint
npm run build
npm run start
```

---

## Component Architecture & State Management

### Directory Structure

```text
app/
  layout.tsx              # Loads 7 Next.js optimized Google Fonts & global metadata
  globals.css             # Studio design tokens, canvas dot-grid & transition keyframes
  page.tsx                # App Router entry rendering ThemeStudio
types/
  theme.ts                # Core TypeScript interfaces (ThemeConfig, Product, FormFieldSchema)
data/
  mockProducts.ts         # Predefined 8-product e-commerce catalog
  defaultTheme.ts         # Default configuration & 3 curated theme presets
  formSchemas.ts          # Declarative UI schemas consumed by DynamicFormRenderer
lib/
  colorUtils.ts           # Hex normalization, WCAG contrast math, CSS variable builder
context/
  ThemeContext.tsx        # Reducer-based state, undo/redo history & localStorage sync
components/
  ui/                     # Reusable Icons and accessible ConfirmDialog
  form/                   # DynamicFormRenderer + Color, Image, Nav, Social & Product fields
  studio/                 # StudioHeader, SectionOrderBar (DnD), CustomizationPanel, ThemeStudio
  preview/                # LivePreviewCanvas + StorefrontHeader, Hero, Products, Footer
```

### State Management Architecture
1. **Centralized Reducer + History Stack (`context/ThemeContext.tsx`)**:
   - Uses `useReducer` with an immutable `{ past, present, future, savedBaseline }` history structure.
   - Every section edit (`UPDATE_SECTION`), layout reorder (`REORDER_SECTIONS`), or preset load (`APPLY_PRESET`) pushes the previous `present` snapshot onto `past` (capped at 40 entries) and clears `future`, enabling deterministic **Undo** and **Redo**.
   - `savedBaseline` tracks the last explicitly saved state so `isDirty` can power the Discard confirmation flow independently from factory defaults.
2. **Browser Persistence (`localStorage`)**:
   - Hydration runs safely inside `useEffect` after mount (`HYDRATE` action) to avoid Next.js SSR/client mismatches, then automatically syncs live draft edits to `localStorage`.
3. **Zero-Re-render CSS Token Injection (`lib/colorUtils.ts`)**:
   - `buildStoreThemeVariables` converts `general.primaryColor`, `general.secondaryColor`, and `general.fontFamily` into CSS custom properties applied directly to the storefront root container, allowing instant theme shifts and automatic WCAG contrast foreground calculation (`--store-primary-contrast`, `--store-secondary-contrast`).
4. **Schema-Driven Form Rendering (`components/form/DynamicFormRenderer.tsx`)**:
   - Instead of duplicating form markup across 5 tabs, each tab provides a declarative `SectionFormSchema` and reads/writes directly through `updateSection(activeTab, { [key]: value })`.
