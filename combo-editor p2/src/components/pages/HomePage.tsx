import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  FileText,
  Image as ImageIcon,
  Layers,
  Lock,
  Search,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { CATEGORIES, TOOLS_CATALOG } from '../../data/toolsCatalog';
import { useApp } from '../../store/AppContext';
import { BannerSlot } from '../banners/BannerSlot';
import { ToolIcon } from '../common/ToolIcon';
import { ToolCategoryId } from '../../types/combo';

const HOMEPAGE_FAQS = [
  {
    question: 'Do I have to create an account or pay to use Combo Editor?',
    answer:
      'No. All Photo Tools, CV & Career Builders, and PDF Tools are available immediately in your browser without registration, subscriptions, or watermarks.'
  },
  {
    question: 'Where are my images and PDF documents processed?',
    answer:
      'All core image edits, passport crops, resume previews, and PDF assemblies run locally inside your browser using HTML5 Canvas, local storage, and pdf-lib. Your files are not uploaded to remote servers.'
  },
  {
    question: 'Can I use Combo Editor on a smartphone or tablet?',
    answer:
      'Yes. Every category page, tool workspace, and resume preview adjusts cleanly for touch screens on mobile, tablet, and 1440px desktop displays.'
  },
  {
    question: 'How does Combo Editor display promotional banners?',
    answer:
      'Combo Editor includes a transparent Promotional Banner system clearly labeled as promotional offers, with reserved slots ready for future Google AdSense configuration once approved.'
  }
];

export const HomePage: React.FC = () => {
  const { navigate, articles } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [popularTab, setPopularTab] = useState<'all' | ToolCategoryId>('all');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return TOOLS_CATALOG.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [searchQuery]);

  const popularTools = useMemo(() => {
    return TOOLS_CATALOG.filter((t) => {
      if (!t.isPopular) return false;
      if (popularTab === 'all') return true;
      return t.category === popularTab;
    });
  }, [popularTab]);

  const recentTools = useMemo(() => TOOLS_CATALOG.filter((t) => t.isNew), []);
  const featuredArticles = useMemo(
    () => articles.filter((a) => a.status === 'published').slice(0, 3),
    [articles]
  );

  const getToolRoute = (category: ToolCategoryId, slug: string) =>
    `/${CATEGORIES[category].slug}/${slug}`;

  return (
    <div className="space-y-16 pb-20">
      {/* 1. Modern Hero Section */}
      <section className="border-b border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#10132E]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16 lg:px-8">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-[#7C5CFC] dark:text-[#55D6E8]">
              Combo Editor · Browser-First Creative & Document Suite
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#171A3A] dark:text-white [text-wrap:balance]">
              Everything You Need, All in One Place.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#20233F]/80 dark:text-slate-300">
              Edit photos pixel-by-pixel, craft ATS-ready resumes, and merge or organize PDFs directly inside your browser—fast, private, and free with zero account walls.
            </p>

            {/* Working Live Search Bar */}
            <div className="relative mt-7 max-w-xl">
              <label htmlFor="hero-tool-search" className="sr-only">
                Search Combo Editor tools
              </label>
              <div className="flex items-center rounded-xl border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-3.5 py-2.5 focus-within:border-[#7C5CFC] dark:focus-within:border-[#55D6E8] focus-within:ring-2 focus-within:ring-[#7C5CFC]/15">
                <Search className="h-5 w-5 shrink-0 text-[#20233F]/50 dark:text-slate-400" />
                <input
                  id="hero-tool-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search 45+ tools (e.g. Image Resizer, Passport Photo, Resume, PDF Merger)..."
                  className="ml-3 w-full bg-transparent text-sm text-[#20233F] dark:text-white placeholder:text-[#20233F]/50 dark:placeholder:text-slate-400 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="ml-2 text-xs font-medium text-[#20233F]/60 hover:text-[#171A3A] dark:text-slate-400 dark:hover:text-white"
                  >
                    Clear
                  </button>
                )}
              </div>

              {searchQuery.trim() !== '' && (
                <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-xl border border-[#E9EBF5] dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg">
                  {searchResults.length > 0 ? (
                    <ul className="divide-y divide-[#E9EBF5] dark:divide-slate-800">
                      {searchResults.map((tool) => (
                        <li key={tool.id}>
                          <button
                            type="button"
                            onClick={() => {
                              setSearchQuery('');
                              navigate(getToolRoute(tool.category, tool.slug));
                            }}
                            className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition-colors hover:bg-[#F5F6FC] dark:hover:bg-slate-800"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#7C5CFC]/10 text-[#7C5CFC] dark:text-[#55D6E8]">
                                <ToolIcon name={tool.iconName} className="h-4 w-4" />
                              </span>
                              <div className="min-w-0">
                                <div className="truncate text-sm font-semibold text-[#171A3A] dark:text-white">
                                  {tool.name}
                                </div>
                                <div className="truncate text-xs text-[#20233F]/65 dark:text-slate-400">
                                  {CATEGORIES[tool.category].shortTitle} · {tool.shortDescription}
                                </div>
                              </div>
                            </div>
                            <ArrowRight className="h-4 w-4 shrink-0 text-[#7C5CFC] dark:text-[#55D6E8]" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="px-4 py-4 text-sm text-[#20233F]/70 dark:text-slate-400">
                      No matching tools found for &ldquo;{searchQuery}&rdquo;. Try Image, Resume, or PDF.
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/photo-tools')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#7C5CFC] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6A48EE] whitespace-nowrap shrink-0"
              >
                <span>Explore All Tools</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/cv-tools/resume-builder')}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-white dark:bg-slate-900 px-5 py-2.5 text-sm font-semibold text-[#171A3A] dark:text-white transition-colors hover:border-[#7C5CFC]/50 whitespace-nowrap shrink-0"
              >
                <span>Open Resume Builder</span>
              </button>
            </div>
          </div>

          {/* Balanced 16:9 Editorial Workspace Visual */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl border border-[#E9EBF5] dark:border-slate-800 bg-[#E9EBF5] dark:bg-slate-900">
              <img
                src="/src/assets/images/hero_combo_workspace_1797275692596.jpg"
                alt="Combo Editor digital creative workstation displaying photo editing, resume layout, and document design"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Hero Promotional Banner Placement */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <BannerSlot placementKey="homepage_hero" />
      </section>

      {/* 2. Three Main Category Cards */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#171A3A] dark:text-white sm:text-3xl">
              Three Focused Tool Suites
            </h2>
            <p className="mt-1.5 text-sm text-[#20233F]/75 dark:text-slate-300">
              Dedicated landing hubs with specialized browser utilities for every workflow.
            </p>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {[
            {
              info: CATEGORIES.photo,
              count: '14 Tools',
              icon: ImageIcon,
              featured: ['Image Resizer', 'Background Remover', 'Passport Photo Maker'],
              accent: 'text-[#7C5CFC] bg-[#7C5CFC]/10'
            },
            {
              info: CATEGORIES.cv,
              count: '10 Tools',
              icon: FileText,
              featured: ['Resume Builder (12 Templates)', 'ATS Resume Checker', 'Cover Letter Builder'],
              accent: 'text-[#0E7490] dark:text-[#55D6E8] bg-[#55D6E8]/15'
            },
            {
              info: CATEGORIES.pdf,
              count: '21 Tools',
              icon: Layers,
              featured: ['PDF Merger', 'PDF Splitter & Extractor', 'JPG / PNG to PDF'],
              accent: 'text-[#171A3A] dark:text-white bg-[#E9EBF5] dark:bg-slate-800'
            }
          ].map(({ info, count, icon: Icon, featured, accent }) => (
            <div
              key={info.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-6 transition-colors hover:border-[#7C5CFC]/50 dark:hover:border-[#55D6E8]/50"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${accent}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs font-medium text-[#20233F]/65 dark:text-slate-400">
                    {count}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#171A3A] dark:text-white">
                  {info.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#20233F]/75 dark:text-slate-300">
                  {info.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#E9EBF5] dark:border-slate-800 pt-4 text-xs text-[#20233F]/80 dark:text-slate-300">
                  {featured.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-[#7C5CFC] dark:bg-[#55D6E8]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => navigate(`/${info.slug}`)}
                  className="inline-flex w-full items-center justify-between rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-4 py-2.5 text-sm font-semibold text-[#171A3A] dark:text-white transition-colors hover:border-[#7C5CFC] hover:bg-[#7C5CFC] hover:text-white dark:hover:border-[#55D6E8]"
                >
                  <span>Browse {info.shortTitle}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Popular Tools Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#171A3A] dark:text-white">
              Popular Browser Tools
            </h2>
            <p className="mt-1 text-sm text-[#20233F]/75 dark:text-slate-300">
              Jump directly into the most-used image, career, and PDF workflows.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#E9EBF5]/80 dark:bg-slate-900 p-1">
            {[
              { id: 'all', label: 'All Suites' },
              { id: 'photo', label: 'Photo' },
              { id: 'cv', label: 'CV & Career' },
              { id: 'pdf', label: 'PDF' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPopularTab(tab.id as 'all' | ToolCategoryId)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  popularTab === tab.id
                    ? 'bg-white dark:bg-[#171A3A] text-[#171A3A] dark:text-white shadow-sm'
                    : 'text-[#20233F]/70 dark:text-slate-400 hover:text-[#171A3A] dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {popularTools.map((tool) => (
            <button
              key={tool.id}
              type="button"
              onClick={() => navigate(getToolRoute(tool.category, tool.slug))}
              className="group flex items-start gap-4 rounded-xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-5 text-left transition-colors hover:border-[#7C5CFC]/60 dark:hover:border-[#55D6E8]/60"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5F6FC] dark:bg-slate-900 text-[#7C5CFC] dark:text-[#55D6E8] group-hover:bg-[#7C5CFC] group-hover:text-white transition-colors">
                <ToolIcon name={tool.iconName} className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-medium text-[#20233F]/60 dark:text-slate-400">
                  {CATEGORIES[tool.category].shortTitle}
                </div>
                <h3 className="mt-0.5 font-display text-base font-semibold text-[#171A3A] dark:text-white group-hover:text-[#7C5CFC] dark:group-hover:text-[#55D6E8]">
                  {tool.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#20233F]/75 dark:text-slate-300">
                  {tool.shortDescription}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Middle Promotional Banner Placement */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <BannerSlot placementKey="homepage_middle" />
      </section>

      {/* 4. Recently Added Tools */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#171A3A] dark:text-white">
              Recently Added Utilities
            </h2>
            <p className="mt-1 text-sm text-[#20233F]/75 dark:text-slate-300">
              New specialized tools built for finer control over images, resumes, and page layouts.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {recentTools.map((tool) => (
            <button
              key={tool.id}
              type="button"
              onClick={() => navigate(getToolRoute(tool.category, tool.slug))}
              className="group flex flex-col justify-between rounded-xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-5 text-left transition-colors hover:border-[#7C5CFC]/50 dark:hover:border-[#55D6E8]/50"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#20233F]/60 dark:text-slate-400">
                  <span>{CATEGORIES[tool.category].shortTitle}</span>
                  <span>New</span>
                </div>
                <h3 className="mt-2 font-display text-base font-semibold text-[#171A3A] dark:text-white group-hover:text-[#7C5CFC] dark:group-hover:text-[#55D6E8]">
                  {tool.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#20233F]/75 dark:text-slate-300">
                  {tool.shortDescription}
                </p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#7C5CFC] dark:text-[#55D6E8]">
                <span>Open Tool</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 5. Why Use Combo Editor & Privacy Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 rounded-2xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-6 sm:p-10 lg:grid-cols-2">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#7C5CFC] dark:text-[#55D6E8]">
              <Zap className="h-4 w-4" />
              <span>Why Use Combo Editor</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#171A3A] dark:text-white">
              One Unified Workspace Instead of Ten Fragmented Sites
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#20233F]/80 dark:text-slate-300">
              Preparing a job application or launching a storefront usually forces you across separate image resizers, resume paywalls, and slow PDF converters. Combo Editor brings 45 focused utilities under one consistent interface with fast navigation and clear limitations.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="border-t border-[#E9EBF5] dark:border-slate-800 pt-3">
                <div className="text-sm font-semibold text-[#171A3A] dark:text-white">01. Instant Access</div>
                <p className="mt-1 text-xs text-[#20233F]/70 dark:text-slate-400">
                  Open any tool immediately with zero sign-up prompts or watermark traps.
                </p>
              </div>
              <div className="border-t border-[#E9EBF5] dark:border-slate-800 pt-3">
                <div className="text-sm font-semibold text-[#171A3A] dark:text-white">02. Consistent Controls</div>
                <p className="mt-1 text-xs text-[#20233F]/70 dark:text-slate-400">
                  Clean drag-and-drop dropzones, live previews, and tabular file weight metrics.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#E9EBF5] dark:border-slate-800 bg-[#F5F6FC] dark:bg-[#0D0F24] p-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0E7490] dark:text-[#55D6E8]">
              <ShieldCheck className="h-4 w-4" />
              <span>Privacy & Browser-Side Security</span>
            </div>
            <h3 className="mt-2 font-display text-xl font-bold text-[#171A3A] dark:text-white">
              Your Files Stay on Your Device
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#20233F]/80 dark:text-slate-300">
              Every photo resize, passport crop, background adjustment, resume draft, and PDF merge executes inside your browser memory using Canvas APIs and pdf-lib.
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-[#20233F]/80 dark:text-slate-300">
              <li className="flex items-start gap-2.5">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#7C5CFC] dark:text-[#55D6E8]" />
                <span>Personal portraits, ID photos, and signed PDFs are never uploaded for storage.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#7C5CFC] dark:text-[#55D6E8]" />
                <span>Resume drafts save only in your local browser storage with one-click JSON export.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 6. Featured Blog Articles */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#171A3A] dark:text-white">
              Practical Guides & Tutorials
            </h2>
            <p className="mt-1 text-sm text-[#20233F]/75 dark:text-slate-300">
              Step-by-step advice for sharper images, stronger resumes, and cleaner PDF documents.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C5CFC] dark:text-[#55D6E8] hover:underline whitespace-nowrap shrink-0"
          >
            <span>View All 18 Guides</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featuredArticles.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736]"
            >
              <button
                type="button"
                onClick={() => navigate(`/blog/${post.slug}`)}
                className="flex flex-1 flex-col text-left"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#E9EBF5] dark:bg-slate-800">
                  <img
                    src={post.imageUrl}
                    alt={post.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#20233F]/60 dark:text-slate-400">
                      <span>{post.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#171A3A] dark:text-white group-hover:text-[#7C5CFC] dark:group-hover:text-[#55D6E8]">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#20233F]/75 dark:text-slate-300">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#7C5CFC] dark:text-[#55D6E8]">
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* 7. Frequently Asked Questions */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#171A3A] dark:text-white">
            Frequently Asked Questions
          </h2>
          <p className="mt-1.5 text-sm text-[#20233F]/75 dark:text-slate-300">
            Clear answers about browser processing, privacy, and supported file types.
          </p>
        </div>

        <div className="mt-6 divide-y divide-[#E9EBF5] dark:divide-slate-800 rounded-2xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736]">
          {HOMEPAGE_FAQS.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={faq.question} className="px-5 py-4 sm:px-6">
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left text-sm font-semibold text-[#171A3A] dark:text-white"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#20233F]/60 dark:text-slate-400 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-2.5 text-sm leading-relaxed text-[#20233F]/75 dark:text-slate-300">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Promotional Banner Placement */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <BannerSlot placementKey="homepage_bottom" />
      </section>
    </div>
  );
};
