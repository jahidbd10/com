import React, { useState } from 'react';
import { Plus, Trash2, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { BannerPlacementKey, BannerSizePreset, PromotionalBanner } from '../../types/combo';

const SIZE_PRESETS: { label: BannerSizePreset; w: number; h: number }[] = [
  { label: '970x250', w: 970, h: 250 },
  { label: '728x90', w: 728, h: 90 },
  { label: '468x60', w: 468, h: 60 },
  { label: '336x280', w: 336, h: 280 },
  { label: '300x250', w: 300, h: 250 },
  { label: '320x100', w: 320, h: 100 },
  { label: '320x50', w: 320, h: 50 },
  { label: '300x600', w: 300, h: 600 },
  { label: 'custom', w: 800, h: 200 }
];

export const BannerAdminPage: React.FC = () => {
  const {
    banners,
    saveBanner,
    deleteBanner,
    placements,
    updatePlacement,
    adsense,
    updateAdsense,
    stats
  } = useApp();

  const [editing, setEditing] = useState<PromotionalBanner>({
    id: `banner-${Date.now()}`,
    title: 'Seasonal Storefront Offer',
    subtitle: 'Highlight your e-commerce product bundle across Combo Editor placements.',
    ctaLabel: 'View Offer',
    desktopImageUrl: '/src/assets/images/promo_ecommerce_banner_1797275693484.jpg',
    mobileImageUrl: '/src/assets/images/promo_ecommerce_banner_1797275693484.jpg',
    destinationUrl: 'https://example.com',
    sizePreset: '970x250',
    width: 970,
    height: 250,
    priority: 5,
    isActive: true,
    startsAt: '2026-01-01',
    endsAt: '2027-12-31',
    placements: ['homepage_middle']
  });
  const [savedNotice, setSavedNotice] = useState('');

  const handleImageUpload = (file: File, target: 'desktop' | 'mobile') => {
    const reader = new FileReader();
    reader.onload = () => {
      const url = String(reader.result);
      setEditing((prev) => ({
        ...prev,
        desktopImageUrl: target === 'desktop' ? url : prev.desktopImageUrl,
        mobileImageUrl: target === 'mobile' ? url : prev.mobileImageUrl
      }));
    };
    reader.readAsDataURL(file);
  };

  const togglePlacement = (key: BannerPlacementKey) => {
    setEditing((prev) => {
      const exists = prev.placements.includes(key);
      return {
        ...prev,
        placements: exists ? prev.placements.filter((p) => p !== key) : [...prev.placements, key]
      };
    });
  };

  const handleSaveBanner = (e: React.FormEvent) => {
    e.preventDefault();
    saveBanner(editing);
    setSavedNotice(`Saved banner "${editing.title}".`);
    setTimeout(() => setSavedNotice(''), 2500);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8 pb-20">
      <div className="border-b border-[#E9EBF5] dark:border-slate-800 pb-6">
        <h1 className="font-display text-3xl font-bold text-[#171A3A] dark:text-white">
          Promotional Banner & AdSense Manager
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#20233F]/75 dark:text-slate-300">
          Manage your e-commerce promotional banners across all 10 placements before AdSense approval, and toggle individual Google AdSense slots anytime once approved.
        </p>
      </div>

      {/* Visitor Analytics Overview */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-5">
          <div className="text-xs text-[#20233F]/65 dark:text-slate-400">Total Visitors</div>
          <div className="mt-1 font-mono text-2xl font-bold text-[#171A3A] dark:text-white">
            {stats.totalVisitors.toLocaleString()}
          </div>
        </div>
        <div className="rounded-xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-5">
          <div className="text-xs text-[#20233F]/65 dark:text-slate-400">Daily Visitors</div>
          <div className="mt-1 font-mono text-2xl font-bold text-[#7C5CFC] dark:text-[#55D6E8]">
            {stats.dailyVisitors.toLocaleString()}
          </div>
        </div>
        <div className="rounded-xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-5">
          <div className="text-xs text-[#20233F]/65 dark:text-slate-400">Monthly Visitors</div>
          <div className="mt-1 font-mono text-2xl font-bold text-[#171A3A] dark:text-white">
            {stats.monthlyVisitors.toLocaleString()}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Create / Edit Banner Form */}
        <form
          onSubmit={handleSaveBanner}
          className="space-y-5 rounded-2xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-6 lg:col-span-7"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[#171A3A] dark:text-white">
              Banner Editor & Live Preview
            </h2>
            <button
              type="button"
              onClick={() =>
                setEditing({
                  ...editing,
                  id: `banner-${Date.now()}`,
                  title: 'New E-Commerce Offer'
                })
              }
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#7C5CFC]"
            >
              <Plus className="h-3.5 w-3.5" /> New Banner
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold">Banner Title</label>
              <input
                type="text"
                required
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="mt-1 w-full rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold">CTA Label</label>
              <input
                type="text"
                value={editing.ctaLabel}
                onChange={(e) => setEditing({ ...editing, ctaLabel: e.target.value })}
                className="mt-1 w-full rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold">Subtitle / Offer Copy</label>
            <input
              type="text"
              value={editing.subtitle}
              onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold">Destination URL</label>
              <input
                type="text"
                required
                value={editing.destinationUrl}
                onChange={(e) => setEditing({ ...editing, destinationUrl: e.target.value })}
                className="mt-1 w-full rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold">Size Dimension Preset</label>
              <select
                value={editing.sizePreset}
                onChange={(e) => {
                  const found = SIZE_PRESETS.find((s) => s.label === e.target.value);
                  setEditing({
                    ...editing,
                    sizePreset: e.target.value as BannerSizePreset,
                    width: found ? found.w : editing.width,
                    height: found ? found.h : editing.height
                  });
                }}
                className="mt-1 w-full rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-3 py-2 text-sm"
              >
                {SIZE_PRESETS.map((s) => (
                  <option key={s.label} value={s.label}>
                    {s.label === 'custom' ? 'Custom Dimensions' : `${s.w} × ${s.h}`}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold">Desktop Image (Upload or URL)</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleImageUpload(f, 'desktop');
                }}
                className="mt-1 block w-full text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold">Mobile Image (Optional)</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleImageUpload(f, 'mobile');
                }}
                className="mt-1 block w-full text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold">Start Date</label>
              <input
                type="date"
                value={editing.startsAt}
                onChange={(e) => setEditing({ ...editing, startsAt: e.target.value })}
                className="mt-1 w-full rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-2.5 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold">End Date</label>
              <input
                type="date"
                value={editing.endsAt}
                onChange={(e) => setEditing({ ...editing, endsAt: e.target.value })}
                className="mt-1 w-full rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-2.5 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold">Priority</label>
              <input
                type="number"
                value={editing.priority}
                onChange={(e) => setEditing({ ...editing, priority: Number(e.target.value) })}
                className="mt-1 w-full rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-2.5 py-1.5 font-mono text-xs"
              />
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold">Assigned Placements</span>
            <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
              {placements.map((p) => (
                <label key={p.key} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={editing.placements.includes(p.key)}
                    onChange={() => togglePlacement(p.key)}
                    className="accent-[#7C5CFC]"
                  />
                  <span>{p.label}</span>
                </label>
              ))}
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs font-semibold">
            <input
              type="checkbox"
              checked={editing.isActive}
              onChange={(e) => setEditing({ ...editing, isActive: e.target.checked })}
              className="accent-[#7C5CFC]"
            />
            <span>Banner Active</span>
          </label>

          <div className="flex items-center gap-4">
            <button
              type="submit"
              className="rounded-lg bg-[#7C5CFC] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#6A48EE]"
            >
              Publish Promotional Banner
            </button>
            {savedNotice && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                {savedNotice}
              </span>
            )}
          </div>
        </form>

        {/* Active Banners List & AdSense Settings */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-6">
            <h2 className="font-display text-lg font-bold text-[#171A3A] dark:text-white">
              Active Banners ({banners.length})
            </h2>
            <div className="mt-4 space-y-3">
              {banners.map((b) => (
                <div
                  key={b.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#E9EBF5] dark:border-slate-800 p-3 text-xs"
                >
                  <button
                    type="button"
                    onClick={() => setEditing(b)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <div className="truncate font-semibold text-[#171A3A] dark:text-white">{b.title}</div>
                    <div className="text-[#20233F]/60 dark:text-slate-400">
                      {b.isActive ? 'Active' : 'Paused'} · Priority {b.priority} · {b.placements.length} slots
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteBanner(b.id)}
                    aria-label="Delete banner"
                    className="text-rose-500 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#171A3A] dark:text-white">
              Google AdSense Readiness
            </h2>
            <p className="text-xs leading-relaxed text-[#20233F]/75 dark:text-slate-300">
              While waiting for AdSense approval, leave global AdSense disabled so all slots display your promotional e-commerce banners.
            </p>
            <div>
              <label className="block text-xs font-semibold">Publisher ID</label>
              <input
                type="text"
                placeholder="ca-pub-xxxxxxxxxxxxxxxx"
                value={adsense.publisherId}
                onChange={(e) => updateAdsense({ publisherId: e.target.value })}
                className="mt-1 w-full rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-3 py-2 font-mono text-xs"
              />
            </div>
            <label className="flex items-center gap-2 text-xs font-semibold">
              <input
                type="checkbox"
                checked={adsense.globalEnabled}
                onChange={(e) => updateAdsense({ globalEnabled: e.target.checked })}
                className="accent-[#7C5CFC]"
              />
              <span>Enable Approved AdSense Slots Globally</span>
            </label>

            <div className="space-y-2 border-t border-[#E9EBF5] dark:border-slate-800 pt-3">
              {placements.map((p) => (
                <div key={p.key} className="flex items-center justify-between gap-2 text-xs">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={p.adsenseEnabled}
                      onChange={(e) => updatePlacement(p.key, { adsenseEnabled: e.target.checked })}
                      className="accent-[#7C5CFC]"
                    />
                    <span className="truncate">{p.label}</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Slot ID"
                    value={p.adsenseSlotId}
                    onChange={(e) => updatePlacement(p.key, { adsenseSlotId: e.target.value })}
                    className="w-24 rounded border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-2 py-1 font-mono text-[11px]"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
