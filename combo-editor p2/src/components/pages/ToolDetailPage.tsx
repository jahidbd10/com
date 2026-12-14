import React from 'react';
import { ArrowRight, ChevronRight, ShieldCheck } from 'lucide-react';
import { CATEGORIES, TOOLS_CATALOG, getToolBySlug } from '../../data/toolsCatalog';
import { useApp } from '../../store/AppContext';
import { ToolCategoryId } from '../../types/combo';
import { BannerSlot } from '../banners/BannerSlot';
import { PhotoToolWorkspace } from '../tools/PhotoToolWorkspace';
import { CvToolWorkspace } from '../tools/CvToolWorkspace';
import { PdfToolWorkspace } from '../tools/PdfToolWorkspace';

interface ToolDetailPageProps {
  categoryId: ToolCategoryId;
  toolSlug: string;
}

export const ToolDetailPage: React.FC<ToolDetailPageProps> = ({ categoryId, toolSlug }) => {
  const { navigate, articles } = useApp();
  const tool = getToolBySlug(toolSlug);
  const category = CATEGORIES[categoryId];

  if (!tool) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-[#171A3A] dark:text-white">Tool Not Found</h1>
        <p className="mt-2 text-sm text-[#20233F]/75 dark:text-slate-300">
          The requested tool page could not be located.
        </p>
        <button
          type="button"
          onClick={() => navigate(`/${category.slug}`)}
          className="mt-5 rounded-lg bg-[#7C5CFC] px-5 py-2.5 text-sm font-semibold text-white"
        >
          Return to {category.shortTitle}
        </button>
      </div>
    );
  }

  const relatedTools = TOOLS_CATALOG.filter(
    (t) => tool.relatedSlugs.includes(t.slug) || (t.category === tool.category && t.slug !== tool.slug)
  ).slice(0, 3);

  const relatedBlogs = articles
    .filter((a) => a.category === tool.category && a.status === 'published')
    .slice(0, 3);

  return (
    <div className="space-y-12 pb-20">
      {/* Header & Breadcrumbs */}
      <section className="border-b border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#10132E]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#20233F]/65 dark:text-slate-400">
            <button type="button" onClick={() => navigate('/')} className="hover:text-[#7C5CFC]">
              Home
            </button>
            <ChevronRight className="h-3.5 w-3.5" />
            <button type="button" onClick={() => navigate(`/${category.slug}`)} className="hover:text-[#7C5CFC]">
              {category.title}
            </button>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-[#171A3A] dark:text-white">{tool.name}</span>
          </nav>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#171A3A] dark:text-white sm:text-4xl [text-wrap:balance]">
            {tool.name}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#20233F]/80 dark:text-slate-300 sm:text-base">
            {tool.intro}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[#20233F]/65 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#0E7490] dark:text-[#55D6E8]">
              <ShieldCheck className="h-4 w-4" />
              <span>Browser-side processing</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>Supported: {tool.supportedFormats.join(', ')}</span>
          </div>
        </div>
      </section>

      {/* Interactive Tool Workbench */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {categoryId === 'photo' && <PhotoToolWorkspace toolSlug={tool.slug} toolName={tool.name} />}
        {categoryId === 'cv' && <CvToolWorkspace toolSlug={tool.slug} />}
        {categoryId === 'pdf' && <PdfToolWorkspace toolSlug={tool.slug} toolName={tool.name} />}
      </section>

      {/* Tool Page Promotional Banner (kept safely below tool controls) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 no-print">
        <BannerSlot placementKey="tool_page" />
      </section>

      {/* SEO Structured Documentation */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 no-print">
        <div className="grid grid-cols-1 gap-8 rounded-2xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-6 sm:p-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div>
              <h2 className="font-display text-xl font-bold text-[#171A3A] dark:text-white">
                How {tool.name} Works
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#20233F]/80 dark:text-slate-300">
                {tool.howItWorks}
              </p>
            </div>

            <div>
              <h3 className="font-display text-lg font-bold text-[#171A3A] dark:text-white">
                Step-by-Step Instructions
              </h3>
              <ol className="mt-3 space-y-2 text-sm text-[#20233F]/80 dark:text-slate-300">
                {tool.steps.map((step, i) => (
                  <li key={step} className="flex gap-2.5">
                    <span className="font-mono text-xs font-bold text-[#7C5CFC] dark:text-[#55D6E8]">
                      0{i + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h3 className="font-display text-lg font-bold text-[#171A3A] dark:text-white">
                Practical Example & Privacy
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#20233F]/80 dark:text-slate-300">
                {tool.practicalExample}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#0E7490] dark:text-[#55D6E8]">
                {tool.privacyNote}
              </p>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-[#E9EBF5] dark:border-slate-800 bg-[#F5F6FC] dark:bg-[#0D0F24] p-5">
              <h3 className="font-display text-base font-bold text-[#171A3A] dark:text-white">
                Key Features
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#20233F]/80 dark:text-slate-300">
                {tool.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7C5CFC]" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 border-t border-[#E9EBF5] dark:border-slate-800 pt-3">
                <h4 className="text-xs font-semibold text-[#171A3A] dark:text-white">
                  Technical Limitations
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#20233F]/75 dark:text-slate-400">
                  {tool.limitations}
                </p>
              </div>
            </div>

            <div className="divide-y divide-[#E9EBF5] dark:divide-slate-800 rounded-xl border border-[#E9EBF5] dark:border-slate-800">
              {tool.faqs.map((faq) => (
                <div key={faq.question} className="p-4">
                  <h4 className="text-xs font-semibold text-[#171A3A] dark:text-white">
                    {faq.question}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#20233F]/75 dark:text-slate-300">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Tools & Related Blog Guides */}
      <section className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8 no-print">
        <div>
          <h2 className="font-display text-xl font-bold text-[#171A3A] dark:text-white">
            Related {category.shortTitle}
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {relatedTools.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => navigate(`/${CATEGORIES[rel.category].slug}/${rel.slug}`)}
                className="flex items-center justify-between rounded-xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-4 text-left hover:border-[#7C5CFC]"
              >
                <div>
                  <div className="font-display text-sm font-bold text-[#171A3A] dark:text-white">
                    {rel.name}
                  </div>
                  <div className="mt-1 text-xs text-[#20233F]/70 dark:text-slate-400 line-clamp-1">
                    {rel.shortDescription}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#7C5CFC]" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-display text-xl font-bold text-[#171A3A] dark:text-white">
            Related Tutorials
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {relatedBlogs.map((post) => (
              <button
                key={post.id}
                type="button"
                onClick={() => navigate(`/blog/${post.slug}`)}
                className="rounded-xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-4 text-left hover:border-[#7C5CFC]"
              >
                <div className="text-xs text-[#20233F]/60 dark:text-slate-400">
                  {post.categoryLabel} · {post.readTime}
                </div>
                <div className="mt-1 font-display text-sm font-bold text-[#171A3A] dark:text-white">
                  {post.title}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
