import { useEffect, useRef, useState } from 'react';
import { LANGUAGE_OPTIONS, LanguageCode, PageId, TRANSLATIONS } from '../data/content';
import { VxLogo } from './VxLogo';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_PAGES: PageId[] = ['home', 'apps', 'impact', 'cities', 'services', 'about'];

export function Navbar({
  currentPage,
  onNavigate,
  language,
  onLanguageChange,
  isDark,
  onToggleTheme,
}: NavbarProps) {
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[language];

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('click', handleOutside);
    return () => document.removeEventListener('click', handleOutside);
  }, []);

  return (
    <header className="sticky top-0 w-full z-50 bg-surface/75 backdrop-blur-xl border-b border-outline-variant/25">
      <div className="flex items-center justify-between w-full max-w-7xl mx-auto px-4 md:px-8 py-3.5 gap-6">
        {/* Zone 1: Brand Wordmark + Animated VX SVG */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-3 shrink-0 group cursor-pointer focus-visible:outline-2 focus-visible:outline-tertiary rounded-lg"
        >
          <VxLogo className="w-8 h-8 shrink-0" />
          <span className="font-headline-md font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent tracking-tight whitespace-nowrap shrink-0">
            VX
          </span>
        </button>

        {/* Zone 2: Horizontal Scrolling Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="flex items-center gap-5 lg:gap-6 overflow-x-auto no-scrollbar py-1"
        >
          {NAV_PAGES.map((page) => {
            const active = currentPage === page;
            return (
              <button
                key={page}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => onNavigate(page)}
                className={`font-label-sm whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer pb-1 border-b-2 focus-visible:outline-2 focus-visible:outline-tertiary ${
                  active
                    ? 'text-tertiary border-tertiary'
                    : 'text-on-surface-variant border-transparent hover:text-on-surface'
                }`}
              >
                {t.nav[page]}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher, Dark/Light Toggle & Primary Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="relative" ref={langRef}>
            <button
              type="button"
              aria-label="Switch Language"
              aria-expanded={langOpen}
              onClick={(e) => {
                e.stopPropagation();
                setLangOpen((prev) => !prev);
              }}
              className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-surface-container/80 border border-outline-variant/40 text-on-surface-variant hover:text-on-surface hover:border-tertiary/50 transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                translate
              </span>
              <span className="font-label-sm">{language}</span>
            </button>
            {langOpen && (
              <div className="absolute right-0 mt-2 w-36 rounded-xl bg-surface-container-high/95 backdrop-blur-xl border border-outline-variant/40 py-1.5 shadow-xl z-50">
                {LANGUAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => {
                      onLanguageChange(opt.code);
                      setLangOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-2 font-label-sm transition-colors cursor-pointer ${
                      language === opt.code
                        ? 'text-tertiary bg-tertiary/10'
                        : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-bright/40'
                    }`}
                  >
                    {opt.fullName}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={onToggleTheme}
            className="p-2 rounded-lg bg-surface-container/80 border border-outline-variant/40 text-on-surface-variant hover:text-tertiary hover:border-tertiary/50 transition-all duration-200 cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {isDark ? 'dark_mode' : 'light_mode'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('request')}
            className={`hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg font-label-sm whitespace-nowrap shrink-0 transition-all duration-200 active:scale-95 cursor-pointer ${
              currentPage === 'request'
                ? 'bg-tertiary text-on-tertiary'
                : 'bg-gradient-to-r from-primary-container to-secondary-container text-on-primary-container hover:opacity-90'
            }`}
          >
            <span>{t.nav.request}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
