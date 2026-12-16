export type TabId =
  | "general"
  | "header"
  | "hero"
  | "featuredProducts"
  | "footer";

export type ReorderableSectionId = "hero" | "featuredProducts";

export type PreviewMode = "desktop" | "mobile";

export type FontOptionId =
  | "plus-jakarta"
  | "inter"
  | "space-grotesk"
  | "playfair"
  | "dm-sans";

export interface FontOption {
  id: FontOptionId;
  label: string;
  category: string;
  cssVariable: string;
  sampleText: string;
}

export interface GeneralSettings {
  storeName: string;
  primaryColor: string;
  secondaryColor: string;
  fontFamily: FontOptionId;
}

export interface NavItem {
  id: string;
  label: string;
  url: string;
}

export interface HeaderSettings {
  logoUrl: string;
  navigationItems: NavItem[];
  showAnnouncementBar: boolean;
  announcementText: string;
}

export interface HeroSettings {
  enabled: boolean;
  heading: string;
  subheading: string;
  backgroundImageUrl: string;
  buttonText: string;
  buttonUrl: string;
}

export interface FeaturedProductsSettings {
  enabled: boolean;
  heading: string;
  productCount: number;
  selectedProductIds: string[];
}

export type SocialPlatform =
  | "instagram"
  | "twitter"
  | "youtube"
  | "tiktok"
  | "linkedin"
  | "facebook";

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  label: string;
  url: string;
}

export interface FooterSettings {
  description: string;
  socialLinks: SocialLink[];
  copyrightText: string;
}

export interface ThemeConfig {
  general: GeneralSettings;
  header: HeaderSettings;
  hero: HeroSettings;
  featuredProducts: FeaturedProductsSettings;
  footer: FooterSettings;
  sectionOrder: ReorderableSectionId[];
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  badge?: string;
  rating: number;
  imageUrl: string;
  description: string;
}

export interface ThemePreset {
  id: string;
  name: string;
  tagline: string;
  previewSwatches: [string, string];
  config: ThemeConfig;
}

/* Dynamic Form Renderer Schema Types */

export type FormFieldType =
  | "text"
  | "textarea"
  | "url"
  | "color"
  | "select"
  | "toggle"
  | "number"
  | "image"
  | "nav-items"
  | "social-links"
  | "product-picker";

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
  previewFontVar?: string;
}

export interface BaseFormField<K extends string = string> {
  key: K;
  label: string;
  type: FormFieldType;
  description?: string;
  placeholder?: string;
  swatches?: string[];
  options?: SelectOption[];
  min?: number;
  max?: number;
  step?: number;
  rows?: number;
  toggleLabel?: string;
  visibleWhen?: (values: Record<string, unknown>) => boolean;
}

export interface SectionFormSchema<K extends string = string> {
  id: TabId;
  title: string;
  subtitle: string;
  fields: BaseFormField<K>[];
}
