export type ToolCategoryId = 'photo' | 'cv' | 'pdf';

export interface ToolFAQ {
  question: string;
  answer: string;
}

export interface ToolDefinition {
  id: string;
  slug: string;
  category: ToolCategoryId;
  name: string;
  shortDescription: string;
  intro: string;
  howItWorks: string;
  steps: string[];
  supportedFormats: string[];
  features: string[];
  practicalExample: string;
  privacyNote: string;
  limitations: string;
  faqs: ToolFAQ[];
  relatedSlugs: string[];
  isPopular?: boolean;
  isNew?: boolean;
  iconName: string;
}

export interface CategoryInfo {
  id: ToolCategoryId;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  longIntro: string;
  highlights: string[];
  privacyGuarantee: string;
  faqs: ToolFAQ[];
}

export interface BlogArticle {
  id: string;
  slug: string;
  category: ToolCategoryId;
  categoryLabel: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  author: string;
  imageUrl: string;
  imageAlt: string;
  sections: {
    heading: string;
    body: string[];
  }[];
  relatedToolSlugs: string[];
  status: 'published' | 'draft';
}

export type BannerPlacementKey =
  | 'homepage_hero'
  | 'homepage_middle'
  | 'homepage_bottom'
  | 'category_top'
  | 'category_middle'
  | 'tool_page'
  | 'blog_sidebar'
  | 'blog_content'
  | 'blog_bottom'
  | 'footer_promo';

export type BannerSizePreset =
  | '970x250'
  | '728x90'
  | '468x60'
  | '336x280'
  | '300x250'
  | '320x100'
  | '320x50'
  | '300x600'
  | 'custom';

export interface PromotionalBanner {
  id: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  desktopImageUrl: string;
  mobileImageUrl: string;
  destinationUrl: string;
  sizePreset: BannerSizePreset;
  width: number;
  height: number;
  priority: number;
  isActive: boolean;
  startsAt: string;
  endsAt: string;
  placements: BannerPlacementKey[];
}

export interface PlacementConfig {
  key: BannerPlacementKey;
  label: string;
  recommendedSize: BannerSizePreset;
  adsenseEnabled: boolean;
  adsenseSlotId: string;
}

export interface AdSenseSettings {
  globalEnabled: boolean;
  publisherId: string;
}

export interface VisitorStats {
  totalVisitors: number;
  dailyVisitors: number;
  monthlyVisitors: number;
  toolUsage: Record<string, number>;
  pageViews: Record<string, number>;
}
