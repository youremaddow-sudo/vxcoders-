import { LanguageCode, PageId, RELIABILITY_METRICS, SECTOR_BREAKDOWN, TRANSLATIONS } from '../data/content';
import { AnimatedCounter } from '../components/AnimatedCounter';

interface ImpactViewProps {
  language: LanguageCode;
  onNavigate: (page: PageId) => void;
}

export function ImpactView({ language, onNavigate }: ImpactViewProps) {
  const t = TRANSLATIONS[language].impact;

  return (
    <div className="flex-1 relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20 space-y-16 md:space-y-24">
        {/* Hero Section with Large Animated Counters */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7 space-y-5">
            <p className="font-label-sm text-tertiary tracking-widest uppercase">{t.eyebrow}</p>
            <h1 className="font-display-xl-mobile md:font-display-xl text-on-surface">
              {t.headlineLead}{' '}
              <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
                {t.headlineAccent}
              </span>{' '}
              {t.headlineEnd}
            </h1>
            <p className="font-body-lg text-on-surface-variant max-w-2xl">{t.subtitle}</p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6">
            <div className="p-6 md:p-8 rounded-xl bg-surface-container/70 backdrop-blur-xl border border-outline-variant/30 hover:border-tertiary/50 transition-colors duration-300 relative overflow-hidden group">
              <div className="font-display-xl-mobile md:font-headline-lg text-tertiary flex items-baseline gap-1">
                <AnimatedCounter target={100} />
                <span>+</span>
              </div>
              <p className="mt-2 font-label-lg text-on-surface">Problems Solved</p>
              <p className="mt-1 font-body-sm text-on-surface-variant">
                Bespoke systems deployed across mission-critical sectors.
              </p>
            </div>

            <div className="p-6 md:p-8 rounded-xl bg-surface-container/70 backdrop-blur-xl border border-outline-variant/30 hover:border-tertiary/50 transition-colors duration-300 relative overflow-hidden group">
              <div className="font-display-xl-mobile md:font-headline-lg text-tertiary flex items-baseline gap-1">
                <AnimatedCounter target={5000} />
                <span>+</span>
              </div>
              <p className="mt-2 font-label-lg text-on-surface">Users Empowered</p>
              <p className="mt-1 font-body-sm text-on-surface-variant">
                Active daily operators, merchants, and citizens.
              </p>
            </div>
          </div>
        </section>

        {/* Side-by-Side Glassmorphic Data Visualization Cards */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Card 1: User Growth Across the Horn of Africa */}
          <div className="lg:col-span-7 p-6 md:p-8 rounded-xl bg-surface-container/70 backdrop-blur-xl border border-outline-variant/30 flex flex-col justify-between space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="font-label-sm text-tertiary uppercase">Regional Adoption</span>
                <h2 className="mt-1 font-headline-sm text-on-surface">
                  User Growth Across the Horn of Africa
                </h2>
              </div>
              <span className="font-label-sm text-primary tabular-nums whitespace-nowrap">
                +148% YoY
              </span>
            </div>

            {/* Animated SVG Line Chart */}
            <div className="relative w-full h-64 pt-4">
              <svg
                className="w-full h-full overflow-visible"
                preserveAspectRatio="none"
                viewBox="0 0 600 220"
                role="img"
                aria-label="User growth line chart from Q1 2024 to 2025 showing +148% YoY adoption"
              >
                <defs>
                  <linearGradient id="impactLineGrad" x1="0%" x2="100%" y1="0%" y2="0%">
                    <stop offset="0%" stopColor="#b7c4ff" />
                    <stop offset="50%" stopColor="#d2bbff" />
                    <stop offset="100%" stopColor="#e9c349" />
                  </linearGradient>
                  <linearGradient id="impactAreaGrad" x1="0%" x2="0%" y1="0%" y2="100%">
                    <stop offset="0%" stopColor="#e9c349" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#121318" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <line className="text-outline-variant/25" stroke="currentColor" strokeDasharray="4 4" x1="0" x2="600" y1="40" y2="40" />
                <line className="text-outline-variant/25" stroke="currentColor" strokeDasharray="4 4" x1="0" x2="600" y1="100" y2="100" />
                <line className="text-outline-variant/25" stroke="currentColor" strokeDasharray="4 4" x1="0" x2="600" y1="160" y2="160" />

                <path
                  d="M 0 185 C 100 175, 160 140, 240 120 C 320 100, 400 75, 480 48 C 530 32, 570 20, 600 15 L 600 200 L 0 200 Z"
                  fill="url(#impactAreaGrad)"
                />
                <path
                  className="animate-draw-line"
                  d="M 0 185 C 100 175, 160 140, 240 120 C 320 100, 400 75, 480 48 C 530 32, 570 20, 600 15"
                  fill="none"
                  stroke="url(#impactLineGrad)"
                  strokeLinecap="round"
                  strokeWidth="3.5"
                />

                <circle className="fill-primary stroke-surface stroke-2" cx="120" cy="162" r="5" />
                <circle className="fill-secondary stroke-surface stroke-2" cx="240" cy="120" r="5" />
                <circle className="fill-secondary stroke-surface stroke-2" cx="380" cy="80" r="5" />
                <circle className="fill-tertiary stroke-surface stroke-2" cx="480" cy="48" r="6" />
                <circle className="fill-tertiary stroke-surface stroke-2" cx="600" cy="15" r="7" />
              </svg>

              <div className="flex justify-between items-center mt-2 font-label-sm text-on-surface-variant">
                <span>Q1 2024</span>
                <span>Q2 2024</span>
                <span>Q3 2024</span>
                <span>Q4 2024</span>
                <span className="text-tertiary">2025</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-outline-variant/20">
              <div>
                <p className="font-body-sm text-on-surface-variant">Mogadishu</p>
                <p className="font-title-lg text-on-surface tabular-nums">1,850+</p>
              </div>
              <div>
                <p className="font-body-sm text-on-surface-variant">Addis Ababa</p>
                <p className="font-title-lg text-on-surface tabular-nums">1,620+</p>
              </div>
              <div>
                <p className="font-body-sm text-on-surface-variant">Nairobi &amp; Djibouti</p>
                <p className="font-title-lg text-on-surface tabular-nums">1,530+</p>
              </div>
            </div>
          </div>

          {/* Card 2: Sector Impact Breakdown */}
          <div className="lg:col-span-5 p-6 md:p-8 rounded-xl bg-surface-container/70 backdrop-blur-xl border border-outline-variant/30 flex flex-col justify-between space-y-6">
            <div>
              <span className="font-label-sm text-tertiary uppercase">Vertical Distribution</span>
              <h2 className="mt-1 font-headline-sm text-on-surface">Sector Impact Breakdown</h2>
            </div>

            <div className="grid grid-cols-5 gap-3 items-end h-52 pt-6 px-2">
              {SECTOR_BREAKDOWN.map((sector, idx) => (
                <div key={sector.label} className="flex flex-col items-center gap-2 h-full justify-end">
                  <span
                    className={`font-label-sm tabular-nums ${
                      sector.highlight ? 'text-tertiary' : 'text-on-surface'
                    }`}
                  >
                    {sector.percent}%
                  </span>
                  <div
                    className={`w-full rounded-t-lg animate-grow-bar ${
                      sector.gradient === 'neutral'
                        ? 'bg-surface-container-highest border border-outline-variant/40'
                        : `bg-gradient-to-t ${sector.gradient}`
                    }`}
                    style={{
                      height: sector.height,
                      animationDelay: `${idx * 0.1}s`,
                    }}
                  />
                  <span className="font-label-sm text-on-surface-variant text-center">{sector.label}</span>
                </div>
              ))}
            </div>

            <p className="font-body-sm text-on-surface-variant pt-4 border-t border-outline-variant/20">
              FinTech and cross-border Logistics account for 64% of all deployed enterprise platforms.
            </p>
          </div>
        </section>

        {/* Regional Reliability Metrics */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {RELIABILITY_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="p-6 md:p-8 rounded-xl bg-surface-container/70 backdrop-blur-xl border border-outline-variant/30 space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-label-sm text-tertiary uppercase">{metric.label}</span>
                <span className="font-title-lg text-on-surface tabular-nums">{metric.value}</span>
              </div>
              <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${metric.gradient} animate-grow-width`}
                  style={{ width: metric.width }}
                />
              </div>
              <p className="font-body-sm text-on-surface-variant">{metric.description}</p>
            </div>
          ))}
        </section>

        {/* Editorial CTA Banner */}
        <section className="p-8 md:p-12 rounded-xl bg-surface-container-low/85 backdrop-blur-xl border border-tertiary/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="font-label-sm text-tertiary uppercase">Partner With VX Digital Design</span>
            <h2 className="font-headline-md text-on-surface">{t.ctaTitle}</h2>
            <p className="font-body-md text-on-surface-variant">{t.ctaDesc}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('request')}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-tertiary text-on-tertiary font-label-lg hover:bg-tertiary-fixed-dim transition-all duration-200 active:scale-95 shrink-0 cursor-pointer whitespace-nowrap"
          >
            <span>{TRANSLATIONS[language].nav.request}</span>
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </section>
      </div>
    </div>
  );
}
