import { LanguageCode, PageId, TRANSLATIONS } from '../data/content';

interface FooterProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  language: LanguageCode;
}

const FOOTER_PAGES: PageId[] = ['home', 'apps', 'impact', 'cities', 'services', 'about', 'request'];

export function Footer({ currentPage, onNavigate, language }: FooterProps) {
  const t = TRANSLATIONS[language];

  return (
    <footer className="w-full mt-auto bg-surface-container-low/75 backdrop-blur-xl border-t border-outline-variant/30 relative z-10">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-title-lg font-bold text-on-surface hover:text-tertiary transition-colors cursor-pointer"
          >
            VX Digital Design
          </button>
          <p className="font-body-sm text-on-surface-variant">{t.footer.copyright}</p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {FOOTER_PAGES.map((page) => {
            const active = currentPage === page;
            return (
              <button
                key={page}
                type="button"
                onClick={() => onNavigate(page)}
                className={`font-label-sm whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                  active ? 'text-tertiary' : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {t.nav[page]}
              </button>
            );
          })}
          <a
            href="mailto:hello@vxdigitaldesign.com"
            className="font-label-sm text-on-surface-variant hover:text-primary transition-colors duration-200 whitespace-nowrap"
          >
            hello@vxdigitaldesign.com
          </a>
        </nav>
      </div>
    </footer>
  );
}
