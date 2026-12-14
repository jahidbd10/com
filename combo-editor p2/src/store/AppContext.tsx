import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { BLOG_ARTICLES } from '../data/blogArticles';
import {
  AdSenseSettings,
  BannerPlacementKey,
  BlogArticle,
  PlacementConfig,
  PromotionalBanner,
  VisitorStats
} from '../types/combo';

const STORAGE_THEME = 'combo_editor_theme';
const STORAGE_BANNERS = 'combo_editor_banners_v1';
const STORAGE_PLACEMENTS = 'combo_editor_placements_v1';
const STORAGE_ADSENSE = 'combo_editor_adsense_v1';
const STORAGE_STATS = 'combo_editor_visitor_stats_v1';
const STORAGE_SESSION = 'combo_editor_session_counted';
const STORAGE_BLOG = 'combo_editor_blog_custom_v1';

const DEFAULT_BANNERS: PromotionalBanner[] = [
  {
    id: 'promo-studio-gear',
    title: 'Minimalist Desk & Studio Essentials',
    subtitle: 'Upgrade your creative setup with aluminum stands and acoustic headphones — 20% seasonal offer.',
    ctaLabel: 'Shop Studio Gear',
    desktopImageUrl: '/src/assets/images/promo_ecommerce_banner_1797275693484.jpg',
    mobileImageUrl: '/src/assets/images/promo_ecommerce_banner_1797275693484.jpg',
    destinationUrl: '#promo-studio-offer',
    sizePreset: '970x250',
    width: 970,
    height: 250,
    priority: 10,
    isActive: true,
    startsAt: '2026-01-01',
    endsAt: '2027-12-31',
    placements: [
      'homepage_hero',
      'homepage_middle',
      'homepage_bottom',
      'category_top',
      'category_middle',
      'tool_page',
      'blog_sidebar',
      'blog_content',
      'blog_bottom',
      'footer_promo'
    ]
  }
];

const DEFAULT_PLACEMENTS: PlacementConfig[] = [
  { key: 'homepage_hero', label: 'Homepage Hero Banner', recommendedSize: '970x250', adsenseEnabled: false, adsenseSlotId: '' },
  { key: 'homepage_middle', label: 'Homepage Middle Banner', recommendedSize: '728x90', adsenseEnabled: false, adsenseSlotId: '' },
  { key: 'homepage_bottom', label: 'Homepage Bottom Banner', recommendedSize: '970x250', adsenseEnabled: false, adsenseSlotId: '' },
  { key: 'category_top', label: 'Category Page Top Banner', recommendedSize: '728x90', adsenseEnabled: false, adsenseSlotId: '' },
  { key: 'category_middle', label: 'Category Page Middle Banner', recommendedSize: '728x90', adsenseEnabled: false, adsenseSlotId: '' },
  { key: 'tool_page', label: 'Tool Page Banner', recommendedSize: '728x90', adsenseEnabled: false, adsenseSlotId: '' },
  { key: 'blog_sidebar', label: 'Blog Sidebar Banner', recommendedSize: '300x250', adsenseEnabled: false, adsenseSlotId: '' },
  { key: 'blog_content', label: 'Blog Content Banner', recommendedSize: '728x90', adsenseEnabled: false, adsenseSlotId: '' },
  { key: 'blog_bottom', label: 'Blog Bottom Banner', recommendedSize: '728x90', adsenseEnabled: false, adsenseSlotId: '' },
  { key: 'footer_promo', label: 'Footer Promotional Banner', recommendedSize: '728x90', adsenseEnabled: false, adsenseSlotId: '' }
];

const DEFAULT_ADSENSE: AdSenseSettings = {
  globalEnabled: false,
  publisherId: ''
};

const DEFAULT_STATS: VisitorStats = {
  totalVisitors: 125480,
  dailyVisitors: 1428,
  monthlyVisitors: 38940,
  toolUsage: {
    'image-resizer': 18420,
    'background-remover': 15310,
    'resume-builder': 21905,
    'pdf-merger': 19740,
    'passport-photo-maker': 11260,
    'ats-resume-checker': 12840
  },
  pageViews: {
    '/': 45210,
    '/photo-tools': 28410,
    '/cv-tools': 24190,
    '/pdf-tools': 27670
  }
};

interface AppContextValue {
  currentPath: string;
  navigate: (path: string) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  banners: PromotionalBanner[];
  saveBanner: (banner: PromotionalBanner) => void;
  deleteBanner: (id: string) => void;
  placements: PlacementConfig[];
  updatePlacement: (key: BannerPlacementKey, patch: Partial<PlacementConfig>) => void;
  adsense: AdSenseSettings;
  updateAdsense: (patch: Partial<AdSenseSettings>) => void;
  getActiveBannerForPlacement: (key: BannerPlacementKey) => PromotionalBanner | null;
  stats: VisitorStats;
  trackToolUsage: (toolSlug: string) => void;
  articles: BlogArticle[];
  saveArticle: (article: BlogArticle) => void;
  deleteArticle: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPath, setCurrentPath] = useState<string>(() => window.location.pathname || '/');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem(STORAGE_THEME);
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [banners, setBanners] = useState<PromotionalBanner[]>(() => safeRead(STORAGE_BANNERS, DEFAULT_BANNERS));
  const [placements, setPlacements] = useState<PlacementConfig[]>(() => safeRead(STORAGE_PLACEMENTS, DEFAULT_PLACEMENTS));
  const [adsense, setAdsense] = useState<AdSenseSettings>(() => safeRead(STORAGE_ADSENSE, DEFAULT_ADSENSE));
  const [stats, setStats] = useState<VisitorStats>(() => safeRead(STORAGE_STATS, DEFAULT_STATS));
  const [articles, setArticles] = useState<BlogArticle[]>(() => safeRead(STORAGE_BLOG, BLOG_ARTICLES));

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem(STORAGE_THEME, theme);
  }, [theme]);

  useEffect(() => {
    const handlePop = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  // Session-deduplicated visitor counter
  useEffect(() => {
    const ua = navigator.userAgent.toLowerCase();
    const isBot = /bot|crawler|spider|headless/.test(ua);
    if (isBot) return;

    const alreadyCounted = sessionStorage.getItem(STORAGE_SESSION);
    if (!alreadyCounted) {
      sessionStorage.setItem(STORAGE_SESSION, '1');
      setStats((prev) => {
        const next: VisitorStats = {
          ...prev,
          totalVisitors: prev.totalVisitors + 1,
          dailyVisitors: prev.dailyVisitors + 1,
          monthlyVisitors: prev.monthlyVisitors + 1
        };
        localStorage.setItem(STORAGE_STATS, JSON.stringify(next));
        return next;
      });
    }
  }, []);

  const navigate = useCallback((path: string) => {
    const normalized = path.startsWith('/') ? path : `/${path}`;
    if (normalized !== window.location.pathname) {
      window.history.pushState({}, '', normalized);
      setCurrentPath(normalized);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setStats((prev) => {
      const next: VisitorStats = {
        ...prev,
        pageViews: {
          ...prev.pageViews,
          [normalized]: (prev.pageViews[normalized] || 0) + 1
        }
      };
      localStorage.setItem(STORAGE_STATS, JSON.stringify(next));
      return next;
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const saveBanner = useCallback((banner: PromotionalBanner) => {
    setBanners((prev) => {
      const exists = prev.some((b) => b.id === banner.id);
      const next = exists ? prev.map((b) => (b.id === banner.id ? banner : b)) : [banner, ...prev];
      localStorage.setItem(STORAGE_BANNERS, JSON.stringify(next));
      return next;
    });
  }, []);

  const deleteBanner = useCallback((id: string) => {
    setBanners((prev) => {
      const next = prev.filter((b) => b.id !== id);
      localStorage.setItem(STORAGE_BANNERS, JSON.stringify(next));
      return next;
    });
  }, []);

  const updatePlacement = useCallback((key: BannerPlacementKey, patch: Partial<PlacementConfig>) => {
    setPlacements((prev) => {
      const next = prev.map((p) => (p.key === key ? { ...p, ...patch } : p));
      localStorage.setItem(STORAGE_PLACEMENTS, JSON.stringify(next));
      return next;
    });
  }, []);

  const updateAdsense = useCallback((patch: Partial<AdSenseSettings>) => {
    setAdsense((prev) => {
      const next = { ...prev, ...patch };
      localStorage.setItem(STORAGE_ADSENSE, JSON.stringify(next));
      return next;
    });
  }, []);

  const getActiveBannerForPlacement = useCallback(
    (key: BannerPlacementKey): PromotionalBanner | null => {
      const today = new Date().toISOString().slice(0, 10);
      const matching = banners
        .filter((b) => {
          if (!b.isActive) return false;
          if (!b.placements.includes(key)) return false;
          if (b.startsAt && today < b.startsAt) return false;
          if (b.endsAt && today > b.endsAt) return false;
          return true;
        })
        .sort((a, b) => b.priority - a.priority);
      return matching[0] || null;
    },
    [banners]
  );

  const trackToolUsage = useCallback((toolSlug: string) => {
    setStats((prev) => {
      const next: VisitorStats = {
        ...prev,
        toolUsage: {
          ...prev.toolUsage,
          [toolSlug]: (prev.toolUsage[toolSlug] || 0) + 1
        }
      };
      localStorage.setItem(STORAGE_STATS, JSON.stringify(next));
      return next;
    });
  }, []);

  const saveArticle = useCallback((article: BlogArticle) => {
    setArticles((prev) => {
      const exists = prev.some((a) => a.id === article.id);
      const next = exists ? prev.map((a) => (a.id === article.id ? article : a)) : [article, ...prev];
      localStorage.setItem(STORAGE_BLOG, JSON.stringify(next));
      return next;
    });
  }, []);

  const deleteArticle = useCallback((id: string) => {
    setArticles((prev) => {
      const next = prev.filter((a) => a.id !== id);
      localStorage.setItem(STORAGE_BLOG, JSON.stringify(next));
      return next;
    });
  }, []);

  return (
    <AppContext.Provider
      value={{
        currentPath,
        navigate,
        theme,
        toggleTheme,
        banners,
        saveBanner,
        deleteBanner,
        placements,
        updatePlacement,
        adsense,
        updateAdsense,
        getActiveBannerForPlacement,
        stats,
        trackToolUsage,
        articles,
        saveArticle,
        deleteArticle
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextValue => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
