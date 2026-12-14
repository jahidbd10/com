import React, { useState } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useApp } from '../../store/AppContext';

export const Header: React.FC = () => {
  const { currentPath, navigate, theme, toggleTheme } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Photo Tools', path: '/photo-tools' },
    { label: 'CV & Career', path: '/cv-tools' },
    { label: 'PDF Tools', path: '/pdf-tools' },
    { label: 'Blog', path: '/blog' }
  ];

  const handleNav = (path: string) => {
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E9EBF5] dark:border-slate-800/90 bg-white/95 dark:bg-[#0D0F24]/95 backdrop-blur-md no-print">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('/')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFC]"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="28" height="28" rx="7" fill="#171A3A" />
            <rect x="6" y="6" width="9" height="9" rx="2.5" fill="#7C5CFC" />
            <rect x="13" y="13" width="9" height="9" rx="2.5" fill="#55D6E8" />
          </svg>
          <span className="font-display text-lg font-bold tracking-tight text-[#171A3A] dark:text-white">
            Combo Editor
          </span>
        </button>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => {
            const active =
              item.path === '/'
                ? currentPath === '/'
                : currentPath === item.path || currentPath.startsWith(`${item.path}/`);
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNav(item.path)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFC] ${
                  active
                    ? 'text-[#7C5CFC] dark:text-[#55D6E8]'
                    : 'text-[#20233F]/80 dark:text-slate-300 hover:text-[#171A3A] dark:hover:text-white'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[15px] h-0.5 bg-[#7C5CFC] dark:bg-[#55D6E8]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action (+ Mobile Menu Button below lg) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('/photo-tools/image-resizer')}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#7C5CFC] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#6A48EE] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFC]"
          >
            Open Studio
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#E9EBF5] dark:border-slate-800 text-[#20233F] dark:text-slate-200 hover:bg-[#F5F6FC] dark:hover:bg-slate-800"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#0D0F24] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {[
              ...navItems,
              { label: 'About', path: '/about' },
              { label: 'Contact', path: '/contact' },
              { label: 'Developer', path: '/developer' },
              { label: 'Banner Manager', path: '/admin/banners' }
            ].map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNav(item.path)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                  currentPath === item.path
                    ? 'bg-[#7C5CFC]/10 text-[#7C5CFC] dark:text-[#55D6E8]'
                    : 'text-[#20233F] dark:text-slate-200 hover:bg-[#F5F6FC] dark:hover:bg-slate-800/70'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-[#E9EBF5] dark:border-slate-800 pt-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E9EBF5] dark:border-slate-800 px-3 py-2 text-xs font-medium text-[#20233F] dark:text-slate-200"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('/photo-tools/image-resizer')}
              className="rounded-lg bg-[#7C5CFC] px-4 py-2 text-xs font-semibold text-white"
            >
              Open Studio
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
