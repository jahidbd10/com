import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { BannerSlot } from '../banners/BannerSlot';

export const Footer: React.FC = () => {
  const { navigate, stats, theme, toggleTheme } = useApp();

  return (
    <footer className="border-t border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#0B0D1F] no-print">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-10">
          <BannerSlot placementKey="footer_promo" />
        </div>

        <div className="grid grid-cols-1 gap-10 border-b border-[#E9EBF5] dark:border-slate-800 pb-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="font-display text-lg font-bold tracking-tight text-[#171A3A] dark:text-white"
            >
              Combo Editor
            </button>
            <p className="text-sm leading-relaxed text-[#20233F]/75 dark:text-slate-400">
              Everything You Need, All in One Place. Fast, privacy-focused Photo, CV, and PDF utilities running directly inside your browser.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E9EBF5] dark:border-slate-800 bg-[#F5F6FC] dark:bg-slate-900 px-3 py-2 text-xs font-medium text-[#20233F] dark:text-slate-200 transition-colors hover:border-[#7C5CFC]/40"
              >
                {theme === 'light' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
                <span>{theme === 'light' ? 'Switch to Dark Theme' : 'Switch to Light Theme'}</span>
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#171A3A] dark:text-white">Tool Suites</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#20233F]/75 dark:text-slate-400">
              <li>
                <button type="button" onClick={() => navigate('/photo-tools')} className="hover:text-[#7C5CFC] dark:hover:text-[#55D6E8]">
                  Photo & Image Tools
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/cv-tools')} className="hover:text-[#7C5CFC] dark:hover:text-[#55D6E8]">
                  CV & Career Builders
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/pdf-tools')} className="hover:text-[#7C5CFC] dark:hover:text-[#55D6E8]">
                  PDF & Document Tools
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/blog')} className="hover:text-[#7C5CFC] dark:hover:text-[#55D6E8]">
                  Guides & Blog
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#171A3A] dark:text-white">Platform & Management</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#20233F]/75 dark:text-slate-400">
              <li>
                <button type="button" onClick={() => navigate('/about')} className="hover:text-[#7C5CFC] dark:hover:text-[#55D6E8]">
                  About Us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/contact')} className="hover:text-[#7C5CFC] dark:hover:text-[#55D6E8]">
                  Contact Us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/developer')} className="hover:text-[#7C5CFC] dark:hover:text-[#55D6E8]">
                  Developer Profile
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/admin/banners')} className="hover:text-[#7C5CFC] dark:hover:text-[#55D6E8]">
                  Promotional Banner & Admin
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#171A3A] dark:text-white">Legal & Transparency</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#20233F]/75 dark:text-slate-400">
              <li>
                <button type="button" onClick={() => navigate('/privacy-policy')} className="hover:text-[#7C5CFC] dark:hover:text-[#55D6E8]">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/terms')} className="hover:text-[#7C5CFC] dark:hover:text-[#55D6E8]">
                  Terms & Conditions
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/cookie-policy')} className="hover:text-[#7C5CFC] dark:hover:text-[#55D6E8]">
                  Cookie Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/disclaimer')} className="hover:text-[#7C5CFC] dark:hover:text-[#55D6E8]">
                  Disclaimer
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 text-xs text-[#20233F]/70 dark:text-slate-400 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <span>© {new Date().getFullYear()} Combo Editor. Built by Asraful Islam.</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums font-medium text-[#171A3A] dark:text-slate-200">
              Total Visitors: {stats.totalVisitors.toLocaleString()}
            </span>
          </div>
          <div>
            <span>Browser-first processing · Zero account required</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
