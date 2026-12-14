import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronRight, Search } from 'lucide-react';
import { CATEGORIES, TOOLS_CATALOG } from '../../data/toolsCatalog';
import { useApp } from '../../store/AppContext';
import { ToolCategoryId } from '../../types/combo';
import { BannerSlot } from '../banners/BannerSlot';

interface BlogPageProps {
  articleSlug?: string;
}

export const BlogPage: React.FC<BlogPageProps> = ({ articleSlug }) => {
  const { articles, navigate } = useApp();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | ToolCategoryId>('all');
  const [page, setPage] = useState(1);
  const perPage = 6;

  const published = useMemo(() => articles.filter((a) => a.status === 'published'), [articles]);

  if (articleSlug) {
    const article = published.find((a) => a.slug === articleSlug);
    if (!article) {
      return (
        <div className="mx-auto max-w-3xl px-4 py-20 text-center">
          <h1 className="font-display text-2xl font-bold text-[#171A3A] dark:text-white">
            Article Not Found
          </h1>
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="mt-4 rounded-lg bg-[#7C5CFC] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Back to Blog
          </button>
        </div>
      );
    }

    const relatedPosts = published
      .filter((a) => a.category === article.category && a.slug !== article.slug)
      .slice(0, 3);
    const relatedTools = TOOLS_CATALOG.filter((t) => article.relatedToolSlugs.includes(t.slug));

    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 pb-20">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#20233F]/65 dark:text-slate-400">
          <button type="button" onClick={() => navigate('/')} className="hover:text-[#7C5CFC]">
            Home
          </button>
          <ChevronRight className="h-3.5 w-3.5" />
          <button type="button" onClick={() => navigate('/blog')} className="hover:text-[#7C5CFC]">
            Blog
          </button>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="truncate font-medium text-[#171A3A] dark:text-white">{article.title}</span>
        </nav>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <article className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#20233F]/65 dark:text-slate-400">
              <span className="font-semibold text-[#7C5CFC] dark:text-[#55D6E8]">{article.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{article.publishedAt}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>By {article.author}</span>
            </div>

            <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-[#171A3A] dark:text-white sm:text-4xl [text-wrap:balance]">
              {article.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#20233F]/80 dark:text-slate-300">
              {article.excerpt}
            </p>

            <div className="mt-6 overflow-hidden rounded-2xl border border-[#E9EBF5] dark:border-slate-800">
              <img
                src={article.imageUrl}
                alt={article.imageAlt}
                referrerPolicy="no-referrer"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <div className="mt-8 space-y-7">
              {article.sections.map((sec, idx) => (
                <section key={sec.heading}>
                  <h2 className="font-display text-xl font-bold text-[#171A3A] dark:text-white">
                    {sec.heading}
                  </h2>
                  <div className="mt-2.5 space-y-3 text-sm leading-relaxed text-[#20233F]/85 dark:text-slate-300 sm:text-base">
                    {sec.body.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>
                  {idx === 0 && (
                    <div className="my-6">
                      <BannerSlot placementKey="blog_content" />
                    </div>
                  )}
                </section>
              ))}
            </div>

            {relatedTools.length > 0 && (
              <div className="mt-10 rounded-2xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-6">
                <h3 className="font-display text-lg font-bold text-[#171A3A] dark:text-white">
                  Try the Tools Mentioned in This Guide
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {relatedTools.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => navigate(`/${CATEGORIES[t.category].slug}/${t.slug}`)}
                      className="flex items-center justify-between rounded-xl border border-[#E9EBF5] dark:border-slate-800 bg-[#F5F6FC] dark:bg-[#0D0F24] px-4 py-3 text-left text-xs font-semibold text-[#171A3A] dark:text-white hover:border-[#7C5CFC]"
                    >
                      <span>{t.name}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#7C5CFC]" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8">
              <BannerSlot placementKey="blog_bottom" />
            </div>

            <div className="mt-8 border-t border-[#E9EBF5] dark:border-slate-800 pt-6">
              <button
                type="button"
                onClick={() => navigate('/blog')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#7C5CFC] dark:text-[#55D6E8]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to All Blog Guides</span>
              </button>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <BannerSlot placementKey="blog_sidebar" />

            <div className="rounded-2xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-5">
              <h3 className="font-display text-base font-bold text-[#171A3A] dark:text-white">
                Related Articles
              </h3>
              <div className="mt-4 divide-y divide-[#E9EBF5] dark:divide-slate-800">
                {relatedPosts.map((rp) => (
                  <button
                    key={rp.id}
                    type="button"
                    onClick={() => navigate(`/blog/${rp.slug}`)}
                    className="block w-full py-3 text-left first:pt-0 last:pb-0"
                  >
                    <div className="text-xs text-[#20233F]/60 dark:text-slate-400">
                      {rp.categoryLabel} · {rp.readTime}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-[#171A3A] dark:text-white hover:text-[#7C5CFC]">
                      {rp.title}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // Blog Directory Page
  const filtered = published.filter((a) => {
    const matchCat = categoryFilter === 'all' || a.category === categoryFilter;
    const q = search.trim().toLowerCase();
    const matchQuery =
      !q || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * perPage, safePage * perPage);

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8 pb-20">
      <div className="flex flex-col justify-between gap-6 border-b border-[#E9EBF5] dark:border-slate-800 pb-8 lg:flex-row lg:items-end">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#171A3A] dark:text-white sm:text-4xl">
            Combo Editor Guides & Blog
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#20233F]/75 dark:text-slate-300">
            Practical tutorials across image optimization, ATS-friendly resumes, and browser PDF workflows.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center rounded-xl border border-[#E9EBF5] dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2">
            <Search className="h-4 w-4 text-[#20233F]/50 dark:text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search articles..."
              className="ml-2 bg-transparent text-sm focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1 rounded-lg bg-[#E9EBF5] dark:bg-slate-900 p-1">
            {[
              { id: 'all', label: 'All' },
              { id: 'photo', label: 'Photo' },
              { id: 'cv', label: 'CV' },
              { id: 'pdf', label: 'PDF' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setCategoryFilter(tab.id as 'all' | ToolCategoryId);
                  setPage(1);
                }}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                  categoryFilter === tab.id
                    ? 'bg-white dark:bg-[#171A3A] text-[#171A3A] dark:text-white'
                    : 'text-[#20233F]/70 dark:text-slate-400'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {paginated.map((post) => (
              <article
                key={post.id}
                className="group overflow-hidden rounded-2xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736]"
              >
                <button
                  type="button"
                  onClick={() => navigate(`/blog/${post.slug}`)}
                  className="flex h-full flex-col text-left"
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
                      <div className="text-xs text-[#20233F]/60 dark:text-slate-400">
                        {post.categoryLabel} · {post.publishedAt} · {post.readTime}
                      </div>
                      <h2 className="mt-2 font-display text-lg font-bold text-[#171A3A] dark:text-white group-hover:text-[#7C5CFC]">
                        {post.title}
                      </h2>
                      <p className="mt-2 text-xs leading-relaxed text-[#20233F]/75 dark:text-slate-300">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#7C5CFC] dark:text-[#55D6E8]">
                      <span>Read Guide</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPage(num)}
                  className={`h-9 w-9 rounded-lg font-mono text-xs font-semibold ${
                    safePage === num
                      ? 'bg-[#7C5CFC] text-white'
                      : 'border border-[#E9EBF5] dark:border-slate-700 bg-white dark:bg-slate-900'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          )}
        </div>

        <aside className="space-y-6 lg:col-span-4">
          <BannerSlot placementKey="blog_sidebar" />
        </aside>
      </div>

      <BannerSlot placementKey="blog_bottom" />
    </div>
  );
};
