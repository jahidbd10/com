import React from 'react';
import { ExternalLink } from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { BannerPlacementKey } from '../../types/combo';

interface BannerSlotProps {
  placementKey: BannerPlacementKey;
  className?: string;
}

export const BannerSlot: React.FC<BannerSlotProps> = ({ placementKey, className = '' }) => {
  const { placements, adsense, getActiveBannerForPlacement, navigate } = useApp();
  const placement = placements.find((p) => p.key === placementKey);
  const banner = getActiveBannerForPlacement(placementKey);

  // If AdSense is approved & configured for this placement, render clean AdSense slot
  const useAdsense =
    adsense.globalEnabled &&
    Boolean(adsense.publisherId.trim()) &&
    Boolean(placement?.adsenseEnabled) &&
    Boolean(placement?.adsenseSlotId.trim());

  if (useAdsense && placement) {
    return (
      <aside
        aria-label={`Google AdSense Slot: ${placement.label}`}
        className={`rounded-xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-slate-900/70 p-4 text-center ${className}`}
      >
        <div className="text-[11px] font-medium text-[#20233F]/55 dark:text-slate-400">
          Advertisement · AdSense Slot {placement.adsenseSlotId}
        </div>
        <div className="mt-2 flex min-h-[90px] items-center justify-center rounded-lg border border-dashed border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-950/60 px-4 py-6 text-xs text-[#20233F]/60 dark:text-slate-400">
          Google AdSense ({adsense.publisherId}) active for {placement.label} ({placement.recommendedSize})
        </div>
      </aside>
    );
  }

  if (!banner) return null;

  const isSidebar = placementKey === 'blog_sidebar';

  const handleBannerClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (banner.destinationUrl.startsWith('/')) {
      e.preventDefault();
      navigate(banner.destinationUrl);
    } else if (banner.destinationUrl === '#promo-studio-offer') {
      e.preventDefault();
      navigate('/admin/banners');
    }
  };

  return (
    <aside
      aria-label={`Promotional Banner: ${banner.title}`}
      className={`overflow-hidden rounded-xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-slate-900/80 ${className}`}
    >
      <div className="flex items-center justify-between border-b border-[#E9EBF5] dark:border-slate-800 px-4 py-1.5 text-[11px] text-[#20233F]/60 dark:text-slate-400">
        <span>Promotional Offer · {banner.sizePreset === 'custom' ? `${banner.width}×${banner.height}` : banner.sizePreset}</span>
        <button
          type="button"
          onClick={() => navigate('/admin/banners')}
          className="hover:text-[#7C5CFC] dark:hover:text-[#55D6E8] transition-colors"
        >
          Manage Banners
        </button>
      </div>

      <a
        href={banner.destinationUrl}
        target={banner.destinationUrl.startsWith('http') ? '_blank' : undefined}
        rel={banner.destinationUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
        onClick={handleBannerClick}
        className={`group flex ${isSidebar ? 'flex-col' : 'flex-col sm:flex-row items-stretch'} transition-colors hover:bg-[#F5F6FC]/70 dark:hover:bg-slate-800/50`}
      >
        <div
          className={`relative overflow-hidden bg-[#E9EBF5] dark:bg-slate-800 ${
            isSidebar ? 'aspect-[4/3] w-full' : 'aspect-[16/9] sm:aspect-auto sm:w-56 md:w-72 shrink-0'
          }`}
        >
          <picture>
            <source media="(max-width: 639px)" srcSet={banner.mobileImageUrl || banner.desktopImageUrl} />
            <img
              src={banner.desktopImageUrl}
              alt={banner.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </picture>
        </div>

        <div className="flex flex-1 flex-col justify-center gap-2 p-4 sm:p-5">
          <h3 className="font-display text-base font-semibold text-[#171A3A] dark:text-white group-hover:text-[#7C5CFC] dark:group-hover:text-[#55D6E8] transition-colors">
            {banner.title}
          </h3>
          <p className="text-xs sm:text-sm leading-relaxed text-[#20233F]/75 dark:text-slate-300">
            {banner.subtitle}
          </p>
          <div className="pt-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7C5CFC] dark:text-[#55D6E8]">
              <span>{banner.ctaLabel || 'Explore Offer'}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </a>
    </aside>
  );
};
