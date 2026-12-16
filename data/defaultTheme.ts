import { FontOption, ThemeConfig, ThemePreset } from "@/types/theme";

export const FONT_OPTIONS: FontOption[] = [
  {
    id: "plus-jakarta",
    label: "Plus Jakarta Sans",
    category: "Modern Geometric",
    cssVariable: "var(--font-plus-jakarta)",
    sampleText: "Crisp & contemporary storefront voice",
  },
  {
    id: "inter",
    label: "Inter",
    category: "Clean Swiss Sans",
    cssVariable: "var(--font-inter)",
    sampleText: "Balanced clarity across every screen",
  },
  {
    id: "space-grotesk",
    label: "Space Grotesk",
    category: "Tech Editorial",
    cssVariable: "var(--font-space-grotesk)",
    sampleText: "Bold geometric personality for modern brands",
  },
  {
    id: "playfair",
    label: "Playfair Display",
    category: "Luxury Serif",
    cssVariable: "var(--font-playfair)",
    sampleText: "Editorial refinement & timeless poise",
  },
  {
    id: "dm-sans",
    label: "DM Sans",
    category: "Friendly Minimal",
    cssVariable: "var(--font-dm-sans)",
    sampleText: "Warm proportions with effortless legibility",
  },
];

export const DEFAULT_THEME_CONFIG: ThemeConfig = {
  general: {
    storeName: "QubeGrid Atelier",
    primaryColor: "#4f46e5",
    secondaryColor: "#0f766e",
    fontFamily: "plus-jakarta",
  },
  header: {
    logoUrl: "/images/logo-qubegrid.svg",
    showAnnouncementBar: true,
    announcementText:
      "Complimentary express shipping on studio orders over $150 — New Season Live",
    navigationItems: [
      { id: "nav-1", label: "New Arrivals", url: "#new-arrivals" },
      { id: "nav-2", label: "Workspace", url: "#workspace" },
      { id: "nav-3", label: "Home Objects", url: "#home-objects" },
      { id: "nav-4", label: "Journal", url: "#journal" },
    ],
  },
  hero: {
    enabled: true,
    heading: "Objects crafted for intentional living.",
    subheading:
      "Explore architectural lighting, tactile desk tools, and small-batch homeware designed to elevate your daily rituals.",
    backgroundImageUrl: "/images/hero-atelier.svg",
    buttonText: "Explore Collection",
    buttonUrl: "#featured-products",
  },
  featuredProducts: {
    enabled: true,
    heading: "Curated Studio Essentials",
    productCount: 4,
    selectedProductIds: [
      "prod-desk-lamp",
      "prod-mech-keyboard",
      "prod-ceramic-pour",
      "prod-acoustic-speaker",
      "prod-chrono-watch",
      "prod-espresso-set",
    ],
  },
  footer: {
    description:
      "QubeGrid Atelier curates functional industrial design, sculptural lighting, and heirloom essentials for modern spaces.",
    socialLinks: [
      {
        id: "soc-1",
        platform: "instagram",
        label: "Instagram",
        url: "https://instagram.com",
      },
      {
        id: "soc-2",
        platform: "twitter",
        label: "X / Twitter",
        url: "https://x.com",
      },
      {
        id: "soc-3",
        platform: "youtube",
        label: "YouTube",
        url: "https://youtube.com",
      },
    ],
    copyrightText: "© 2026 QubeGrid Atelier. All rights reserved.",
  },
  sectionOrder: ["hero", "featuredProducts"],
};

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: "atelier-indigo",
    name: "QubeGrid Atelier",
    tagline: "Indigo & Teal Editorial",
    previewSwatches: ["#4f46e5", "#0f766e"],
    config: DEFAULT_THEME_CONFIG,
  },
  {
    id: "obsidian-mono",
    name: "Obsidian Studio",
    tagline: "High-Contrast Tech Mono",
    previewSwatches: ["#18181b", "#ea580c"],
    config: {
      ...DEFAULT_THEME_CONFIG,
      general: {
        storeName: "Obsidian Objects",
        primaryColor: "#18181b",
        secondaryColor: "#ea580c",
        fontFamily: "space-grotesk",
      },
      header: {
        ...DEFAULT_THEME_CONFIG.header,
        announcementText:
          "Drop 04 Hardware Series — Limited anodized aluminum batch available now",
      },
      hero: {
        ...DEFAULT_THEME_CONFIG.hero,
        heading: "Precision hardware for creative desks.",
        subheading:
          "Engineered acoustic instruments, CNC peripherals, and matte black tools built without compromise.",
        backgroundImageUrl: "/images/hero-obsidian.svg",
        buttonText: "Shop Drop 04",
      },
      featuredProducts: {
        ...DEFAULT_THEME_CONFIG.featuredProducts,
        heading: "Hardware Highlights",
        selectedProductIds: [
          "prod-mech-keyboard",
          "prod-acoustic-speaker",
          "prod-chrono-watch",
          "prod-desk-lamp",
        ],
      },
      footer: {
        ...DEFAULT_THEME_CONFIG.footer,
        description:
          "Precision hardware and studio instruments engineered in small numbered runs.",
        copyrightText: "© 2026 Obsidian Objects. Engineered for focus.",
      },
    },
  },
  {
    id: "botanical-craft",
    name: "Botanical Craft",
    tagline: "Warm Editorial Serif",
    previewSwatches: ["#2d5a43", "#b45309"],
    config: {
      ...DEFAULT_THEME_CONFIG,
      general: {
        storeName: "Kanso House",
        primaryColor: "#2d5a43",
        secondaryColor: "#b45309",
        fontFamily: "playfair",
      },
      header: {
        ...DEFAULT_THEME_CONFIG.header,
        announcementText:
          "Autumn Ceramics & Belgian Flax Linen — Handcrafted in small ateliers",
      },
      hero: {
        ...DEFAULT_THEME_CONFIG.hero,
        heading: "Warm ceramics & quiet textures.",
        subheading:
          "Thoughtfully sourced home textiles, stoneware vessels, and natural leather carry goods.",
        buttonText: "View Lookbook",
      },
      featuredProducts: {
        ...DEFAULT_THEME_CONFIG.featuredProducts,
        heading: "Atelier Favorites",
        selectedProductIds: [
          "prod-ceramic-pour",
          "prod-linen-throw",
          "prod-leather-tote",
          "prod-espresso-set",
        ],
      },
      footer: {
        ...DEFAULT_THEME_CONFIG.footer,
        description:
          "Kanso House celebrates slow craftsmanship, organic materials, and enduring home objects.",
        copyrightText: "© 2026 Kanso House Studio. Crafted with care.",
      },
    },
  },
];
