import { useEffect, useState } from 'react';
import { ALL_APPS, AppItem, LanguageCode, PageId, TRANSLATIONS } from '../data/content';
import { TiltCard } from '../components/TiltCard';

interface AppsViewProps {
  language: LanguageCode;
  initialAppName?: string;
  onNavigate: (page: PageId, options?: { prefillIdea?: string }) => void;
}

const CATEGORIES = ['All', 'FinTech', 'Logistics', 'HealthTech', 'Civic', 'EdTech'] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

export function AppsView({ language, initialAppName, onNavigate }: AppsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [selectedApp, setSelectedApp] = useState<AppItem | null>(null);
  const t = TRANSLATIONS[language].apps;

  useEffect(() => {
    if (initialAppName) {
      const match = ALL_APPS.find((a) => a.name.toLowerCase() === initialAppName.toLowerCase());
      if (match) {
        setSelectedApp(match);
      }
    }
  }, [initialAppName]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedApp(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const filteredApps =
    selectedCategory === 'All'
      ? ALL_APPS
      : ALL_APPS.filter((app) => app.category === selectedCategory);

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
      {/* Hero Header */}
      <section className="mb-12">
        <p className="font-label-sm uppercase tracking-wider text-tertiary mb-4">{t.eyebrow}</p>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <h1 className="font-display-xl-mobile md:font-display-xl text-on-surface mb-4">
              {t.headlineLead}{' '}
              <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
                {t.headlineAccent}
              </span>
            </h1>
            <p className="font-body-lg text-on-surface-variant max-w-2xl">{t.subtitle}</p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="px-5 py-4 rounded-xl bg-surface-container-low/80 backdrop-blur-xl border border-outline-variant/30 flex items-center gap-5">
              <div>
                <p className="font-headline-md text-tertiary tabular-nums">11</p>
                <p className="font-label-sm uppercase text-on-surface-variant">{t.platformsLabel}</p>
              </div>
              <div className="h-10 w-px bg-outline-variant/40" />
              <div>
                <p className="font-headline-md text-primary tabular-nums">24.8K+</p>
                <p className="font-label-sm uppercase text-on-surface-variant">{t.usersLabel}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Category Filter Bar */}
      <section className="mb-10">
        <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-2" role="tablist" aria-label="Filter applications by category">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 rounded-lg font-label-sm uppercase tracking-wider border transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-tertiary text-tertiary bg-tertiary/10'
                    : 'border-outline-variant/40 text-on-surface-variant bg-surface-container-low/75 hover:text-on-surface hover:border-outline'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* Grid of 11 Distinct Apps */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredApps.map((app) => (
          <TiltCard
            key={app.name}
            intensity={6}
            className="group relative rounded-xl bg-surface-container-low/75 backdrop-blur-xl border border-outline-variant/30 hover:border-tertiary/55 p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-3 font-label-sm">
                <span className="text-tertiary uppercase tracking-wider">{app.category}</span>
                <span className="text-primary tabular-nums">{app.users}</span>
              </div>
              <h2 className="font-headline-sm text-on-surface mb-2 group-hover:text-tertiary transition-colors">
                {app.name}
              </h2>
              <p className="font-body-sm text-on-surface-variant mb-6 leading-relaxed">
                {app.description}
              </p>
            </div>

            <div className="pt-4 border-t border-outline-variant/25 flex items-center justify-between gap-3">
              <span className="font-label-sm text-on-surface-variant">{app.city}</span>
              <button
                type="button"
                onClick={() => setSelectedApp(app)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-surface-container-high/80 hover:bg-primary-container text-on-surface hover:text-on-primary-container font-label-sm uppercase tracking-wider transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{t.viewDetails}</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </TiltCard>
        ))}
      </section>

      {/* Rich Detail View Modal */}
      {selectedApp && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-app-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedApp(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface-container-lowest/80 backdrop-blur-md"
        >
          <div className="relative w-full max-w-2xl rounded-xl bg-surface-container/95 backdrop-blur-xl border border-outline-variant/50 p-6 md:p-8 shadow-2xl">
            <button
              type="button"
              aria-label="Close detail view"
              onClick={() => setSelectedApp(null)}
              className="absolute top-5 right-5 p-2 rounded-lg bg-surface-container-high/80 text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                close
              </span>
            </button>

            <div className="flex items-center gap-3 mb-3 font-label-sm">
              <span className="uppercase tracking-wider text-tertiary">{selectedApp.category}</span>
              <span aria-hidden="true" className="text-outline">·</span>
              <span className="text-primary tabular-nums">{selectedApp.users}</span>
            </div>

            <h2 id="modal-app-title" className="font-headline-lg-mobile md:font-headline-md text-on-surface mb-3">
              {selectedApp.name}
            </h2>
            <p className="font-body-md text-on-surface-variant mb-6">{selectedApp.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="p-4 rounded-xl bg-surface-container-low/80 border border-outline-variant/30">
                <p className="font-label-sm uppercase text-on-surface-variant mb-1">Primary Hub</p>
                <p className="font-title-lg text-on-surface">{selectedApp.city}</p>
              </div>
              <div className="p-4 rounded-xl bg-surface-container-low/80 border border-outline-variant/30">
                <p className="font-label-sm uppercase text-on-surface-variant mb-1">Core Architecture</p>
                <p className="font-title-lg text-primary">{selectedApp.stack}</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-surface-container-low/65 border border-outline-variant/30 mb-6">
              <p className="font-label-sm uppercase text-tertiary mb-2">Regional Impact</p>
              <p className="font-body-sm text-on-surface-variant">{selectedApp.impact}</p>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedApp(null)}
                className="px-5 py-2.5 rounded-lg border border-outline-variant/50 text-on-surface-variant hover:text-on-surface font-label-sm uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const appName = selectedApp.name;
                  setSelectedApp(null);
                  onNavigate('request', {
                    prefillIdea: `Interested in commissioning a platform similar to ${appName} (${selectedApp.category}) tailored for our regional operations.`,
                  });
                }}
                className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-primary-container to-secondary-container text-on-primary-container font-label-sm uppercase tracking-wider hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
              >
                {t.requestSimilar}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
