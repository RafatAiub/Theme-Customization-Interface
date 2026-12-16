import { FONT_OPTIONS } from "@/data/defaultTheme";
import { SectionFormSchema } from "@/types/theme";

export const GENERAL_SCHEMA: SectionFormSchema = {
  id: "general",
  title: "General Settings",
  subtitle: "Configure brand identity, color palette tokens, and typography.",
  fields: [
    {
      key: "storeName",
      label: "Store Name",
      type: "text",
      placeholder: "e.g. QubeGrid Atelier",
      description: "Displayed in the storefront header, title bar, and metadata.",
    },
    {
      key: "primaryColor",
      label: "Primary Brand Color",
      type: "color",
      description:
        "Drives primary buttons, active badges, announcement bar, and --store-primary.",
      swatches: [
        "#4f46e5",
        "#18181b",
        "#2d5a43",
        "#2563eb",
        "#be123c",
        "#7c3aed",
      ],
    },
    {
      key: "secondaryColor",
      label: "Secondary Accent Color",
      type: "color",
      description:
        "Drives secondary highlights, badges, hover accents, and --store-secondary.",
      swatches: [
        "#0f766e",
        "#ea580c",
        "#b45309",
        "#0284c7",
        "#db2777",
        "#16a34a",
      ],
    },
    {
      key: "fontFamily",
      label: "Storefront Font Family",
      type: "select",
      description:
        "Typography applied dynamically across all live preview headings and body text.",
      options: FONT_OPTIONS.map((font) => ({
        value: font.id,
        label: font.label,
        description: `${font.category} — ${font.sampleText}`,
        previewFontVar: font.cssVariable,
      })),
    },
  ],
};

export const HEADER_SCHEMA: SectionFormSchema = {
  id: "header",
  title: "Header & Navigation",
  subtitle: "Customize your storefront logo, announcement strip, and links.",
  fields: [
    {
      key: "showAnnouncementBar",
      label: "Announcement Bar",
      type: "toggle",
      toggleLabel: "Show top announcement banner",
      description: "Highlight promotions, shipping thresholds, or new drops.",
    },
    {
      key: "announcementText",
      label: "Announcement Message",
      type: "text",
      placeholder: "Free shipping on orders over $150",
      visibleWhen: (values) => Boolean(values.showAnnouncementBar),
    },
    {
      key: "logoUrl",
      label: "Store Logo",
      type: "image",
      placeholder: "/images/logo-qubegrid.svg or https://...",
      description: "Paste an image URL or upload a local PNG/SVG/JPG file.",
    },
    {
      key: "navigationItems",
      label: "Navigation Menu Items",
      type: "nav-items",
      description: "Add, edit, or remove links shown in the storefront header.",
    },
  ],
};

export const HERO_SCHEMA: SectionFormSchema = {
  id: "hero",
  title: "Hero Section",
  subtitle: "Craft the above-the-fold headline, visual backdrop, and CTA.",
  fields: [
    {
      key: "enabled",
      label: "Section Visibility",
      type: "toggle",
      toggleLabel: "Enable Hero section in storefront",
      description: "When disabled, the Hero section disappears from live preview.",
    },
    {
      key: "heading",
      label: "Hero Heading",
      type: "text",
      placeholder: "Objects crafted for intentional living.",
    },
    {
      key: "subheading",
      label: "Hero Subheading",
      type: "textarea",
      rows: 3,
      placeholder: "Describe your seasonal collection or brand value...",
    },
    {
      key: "backgroundImageUrl",
      label: "Background Image",
      type: "image",
      placeholder: "/images/hero-atelier.jpg or https://...",
      description: "Enter an image URL or select a local image for instant preview.",
    },
    {
      key: "buttonText",
      label: "CTA Button Text",
      type: "text",
      placeholder: "Explore Collection",
    },
    {
      key: "buttonUrl",
      label: "CTA Button URL",
      type: "url",
      placeholder: "#featured-products or https://...",
    },
  ],
};

export const FEATURED_PRODUCTS_SCHEMA: SectionFormSchema = {
  id: "featuredProducts",
  title: "Featured Products",
  subtitle: "Control the product showcase heading, display count, and catalog picks.",
  fields: [
    {
      key: "enabled",
      label: "Section Visibility",
      type: "toggle",
      toggleLabel: "Enable Featured Products section",
      description: "Toggle visibility in the live storefront preview.",
    },
    {
      key: "heading",
      label: "Section Heading",
      type: "text",
      placeholder: "Curated Studio Essentials",
    },
    {
      key: "productCount",
      label: "Number of Products to Display",
      type: "number",
      min: 1,
      max: 8,
      step: 1,
      description: "Limits how many selected products render in the grid (1–8).",
    },
    {
      key: "selectedProductIds",
      label: "Select Featured Products",
      type: "product-picker",
      description: "Choose products from the catalog to showcase in your store.",
    },
  ],
};

export const FOOTER_SCHEMA: SectionFormSchema = {
  id: "footer",
  title: "Footer",
  subtitle: "Set brand summary, social channels, and legal copyright line.",
  fields: [
    {
      key: "description",
      label: "Footer Description",
      type: "textarea",
      rows: 3,
      placeholder: "Short brand story or studio mission...",
    },
    {
      key: "socialLinks",
      label: "Social Media Links",
      type: "social-links",
      description: "Manage social icons and profile links displayed in the footer.",
    },
    {
      key: "copyrightText",
      label: "Copyright Text",
      type: "text",
      placeholder: "© 2026 QubeGrid Atelier. All rights reserved.",
    },
  ],
};

export const TAB_SCHEMAS: Record<SectionFormSchema["id"], SectionFormSchema> = {
  general: GENERAL_SCHEMA,
  header: HEADER_SCHEMA,
  hero: HERO_SCHEMA,
  featuredProducts: FEATURED_PRODUCTS_SCHEMA,
  footer: FOOTER_SCHEMA,
};
