import React, { useMemo, useState } from 'react';
import { ArrowRight, ChevronRight, Search, ShieldCheck } from 'lucide-react';
import { CATEGORIES, getToolsByCategory } from '../../data/toolsCatalog';
import { useApp } from '../../store/AppContext';
import { ToolCategoryId } from '../../types/combo';
import { BannerSlot } from '../banners/BannerSlot';
import { ToolIcon } from '../common/ToolIcon';

interface CategoryPageProps {
  categoryId: ToolCategoryId;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({ categoryId }) => {
  const { navigate, articles } = useApp();
  const [filterText, setFilterText] = useState('');

  const category = CATEGORIES[categoryId];
  const allTools = useMemo(() => getToolsByCategory(categoryId), [categoryId]);

  const filteredTools = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return allTools;
    return allTools.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q)
    );
  }, [allTools, filterText]);

  const relatedArticles = useMemo(
    () => articles.filter((a) => a.category === categoryId && a.status === 'published').slice(0, 3),
    [articles, categoryId]
  );

  return (
    <div className="space-y-12 pb-20">
      {/* Category Header */}
      <section className="border-b border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#10132E]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#20233F]/65 dark:text-slate-400">
            <button type="button" onClick={() => navigate('/')} className="hover:text-[#7C5CFC] dark:hover:text-[#55D6E8]">
              Home
            </button>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-[#171A3A] dark:text-white">{category.title}</span>
          </nav>

          <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="font-display text-3xl font-bold tracking-tight text-[#171A3A] dark:text-white sm:text-4xl [text-wrap:balance]">
                {category.title}
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#20233F]/80 dark:text-slate-300">
                {category.tagline}
              </p>
              <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#0E7490] dark:text-[#55D6E8]">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>{category.privacyGuarantee}</span>
              </div>
            </div>

            <div className="lg:col-span-4">
              <label htmlFor={`filter-${categoryId}`} className="sr-only">
                Filter {category.title}
              </label>
              <div className="flex items-center rounded-xl border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-3.5 py-2.5">
                <Search className="h-4 w-4 shrink-0 text-[#20233F]/50 dark:text-slate-400" />
                <input
                  id={`filter-${categoryId}`}
                  type="search"
                  value={filterText}
                  onChange={(e) => setFilterText(e.target.value)}
                  placeholder={`Filter ${allTools.length} ${category.shortTitle}...`}
                  className="ml-2.5 w-full bg-transparent text-sm text-[#20233F] dark:text-white placeholder:text-[#20233F]/50 dark:placeholder:text-slate-400 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Top Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <BannerSlot placementKey="category_top" />
      </section>

      {/* Complete Category Tools Directory */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-[#171A3A] dark:text-white">
            All {category.shortTitle} ({filteredTools.length})
          </h2>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <button
              key={tool.id}
              type="button"
              onClick={() => navigate(`/${category.slug}/${tool.slug}`)}
              className="group flex flex-col justify-between rounded-xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-5 text-left transition-colors hover:border-[#7C5CFC]/60 dark:hover:border-[#55D6E8]/60"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5F6FC] dark:bg-slate-900 text-[#7C5CFC] dark:text-[#55D6E8] group-hover:bg-[#7C5CFC] group-hover:text-white transition-colors">
                    <ToolIcon name={tool.iconName} className="h-5 w-5" />
                  </span>
                  <span className="text-xs text-[#20233F]/60 dark:text-slate-400">
                    {tool.supportedFormats.slice(0, 2).join(' · ')}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#171A3A] dark:text-white group-hover:text-[#7C5CFC] dark:group-hover:text-[#55D6E8]">
                  {tool.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#20233F]/75 dark:text-slate-300">
                  {tool.shortDescription}
                </p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7C5CFC] dark:text-[#55D6E8]">
                <span>Launch Tool</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Category Middle Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <BannerSlot placementKey="category_middle" />
      </section>

      {/* SEO Overview & Highlights */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 rounded-2xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-[#171A3A] dark:text-white">
              About Combo Editor {category.shortTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#20233F]/80 dark:text-slate-300">
              {category.longIntro}
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-[#20233F]/80 dark:text-slate-300">
              {category.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7C5CFC] dark:bg-[#55D6E8]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <h3 className="font-display text-lg font-bold text-[#171A3A] dark:text-white">
              Common Questions
            </h3>
            <div className="divide-y divide-[#E9EBF5] dark:divide-slate-800 rounded-xl border border-[#E9EBF5] dark:border-slate-800 bg-[#F5F6FC] dark:bg-[#0D0F24]">
              {category.faqs.map((faq) => (
                <div key={faq.question} className="p-4">
                  <h4 className="text-sm font-semibold text-[#171A3A] dark:text-white">
                    {faq.question}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#20233F]/75 dark:text-slate-300">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Guides */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-[#171A3A] dark:text-white">
            Related {category.shortTitle} Guides
          </h2>
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="text-xs font-semibold text-[#7C5CFC] dark:text-[#55D6E8] hover:underline"
          >
            All Articles
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
          {relatedArticles.map((post) => (
            <button
              key={post.id}
              type="button"
              onClick={() => navigate(`/blog/${post.slug}`)}
              className="group overflow-hidden rounded-xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] text-left"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E9EBF5] dark:bg-slate-800">
                <img
                  src={post.imageUrl}
                  alt={post.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-4">
                <div className="text-xs text-[#20233F]/60 dark:text-slate-400">
                  {post.categoryLabel} · {post.readTime}
                </div>
                <h3 className="mt-1.5 font-display text-base font-bold text-[#171A3A] dark:text-white group-hover:text-[#7C5CFC] dark:group-hover:text-[#55D6E8]">
                  {post.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
