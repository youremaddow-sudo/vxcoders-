import { useRef } from 'react';
import { FEATURED_APPS, LanguageCode, PageId, TRANSLATIONS } from '../data/content';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { HeroCanvas } from '../components/HeroCanvas';
import { ResilientImage } from '../components/ResilientImage';
import { TiltCard } from '../components/TiltCard';

interface HomeViewProps {
  language: LanguageCode;
  onNavigate: (page: PageId, options?: { appName?: string }) => void;
}

export function HomeView({ language, onNavigate }: HomeViewProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[language].home;

  const scrollTrack = (direction: 'prev' | 'next') => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: direction === 'prev' ? -460 : 460,
      behavior: 'smooth',
    });
  };

  return (
    <div className="flex-1">
      {/* Hero Section with Interactive 3D Three.js Sculpture */}
      <section className="relative min-h-[760px] lg:min-h-[860px] flex items-center overflow-hidden" id="home">
        {/* Ambient Luminescence */}
        <div className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-primary-container/25 blur-[120px]" />
        <div className="pointer-events-none absolute bottom-0 right-1/4 w-[28rem] h-[28rem] rounded-full bg-secondary-container/20 blur-[120px]" />

        {/* Interactive 3D Scene (Three.js_1) */}
        <HeroCanvas />

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-8 lg:px-16 py-20 md:py-28">
          <div className="max-w-3xl">
            <p className="font-label-sm text-tertiary uppercase tracking-widest mb-6">
              {t.eyebrow}
            </p>
            <h1 className="font-display-xl-mobile md:font-display-xl text-on-surface mb-6">
              {t.headlineLead}{' '}
              <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
                {t.headlineAccent}
              </span>
            </h1>
            <p className="font-body-lg text-on-surface-variant max-w-2xl mb-10">
              {t.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#featured-apps"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-gradient-to-r from-primary-container to-secondary-container text-on-primary-container font-label-lg hover:opacity-95 active:scale-95 transition-all duration-200 whitespace-nowrap shrink-0"
              >
                <span>{t.exploreCta}</span>
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('request')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-surface-container/85 border border-tertiary/60 text-tertiary font-label-lg hover:bg-tertiary/10 active:scale-95 transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{t.requestCta}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Counters Section */}
      <section className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-8 lg:px-16 -mt-10 mb-20 md:mb-24" id="impact-counters">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <button
            type="button"
            onClick={() => onNavigate('impact')}
            className="text-left p-6 md:p-8 rounded-xl bg-surface-container/75 backdrop-blur-xl border border-outline-variant/30 hover:border-tertiary/50 transition-colors duration-300 cursor-pointer"
          >
            <div className="flex items-baseline gap-1 mb-2">
              <AnimatedCounter
                target={100}
                className="font-headline-lg-mobile md:font-headline-lg text-on-surface"
              />
              <span className="font-headline-md text-tertiary">+</span>
            </div>
            <p className="font-label-sm text-on-surface-variant uppercase tracking-wider">
              {t.counters.problems}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('impact')}
            className="text-left p-6 md:p-8 rounded-xl bg-surface-container/75 backdrop-blur-xl border border-outline-variant/30 hover:border-tertiary/50 transition-colors duration-300 cursor-pointer"
          >
            <div className="flex items-baseline gap-1 mb-2">
              <AnimatedCounter
                target={5000}
                className="font-headline-lg-mobile md:font-headline-lg text-on-surface"
              />
              <span className="font-headline-md text-tertiary">+</span>
            </div>
            <p className="font-label-sm text-on-surface-variant uppercase tracking-wider">
              {t.counters.users}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('apps')}
            className="text-left p-6 md:p-8 rounded-xl bg-surface-container/75 backdrop-blur-xl border border-outline-variant/30 hover:border-tertiary/50 transition-colors duration-300 cursor-pointer"
          >
            <div className="flex items-baseline gap-1 mb-2">
              <AnimatedCounter
                target={11}
                className="font-headline-lg-mobile md:font-headline-lg text-on-surface"
              />
            </div>
            <p className="font-label-sm text-on-surface-variant uppercase tracking-wider">
              {t.counters.apps}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('cities')}
            className="text-left p-6 md:p-8 rounded-xl bg-surface-container/75 backdrop-blur-xl border border-outline-variant/30 hover:border-tertiary/50 transition-colors duration-300 cursor-pointer"
          >
            <div className="flex items-baseline gap-1 mb-2">
              <AnimatedCounter
                target={11}
                className="font-headline-lg-mobile md:font-headline-lg text-on-surface"
              />
            </div>
            <p className="font-label-sm text-on-surface-variant uppercase tracking-wider">
              {t.counters.cities}
            </p>
          </button>
        </div>
      </section>

      {/* Wide Sideways-Scrolling Showcase of Featured Apps */}
      <section className="relative py-16 md:py-24 overflow-hidden" id="featured-apps">
        <div className="w-full max-w-7xl mx-auto px-5 md:px-8 lg:px-16 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-label-sm text-tertiary uppercase tracking-widest block mb-3">
              {t.featuredEyebrow}
            </span>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-on-surface">
              {t.featuredTitle}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('apps')}
              className="px-4 py-2.5 rounded-lg border border-outline-variant/40 text-on-surface-variant hover:text-tertiary hover:border-tertiary/50 font-label-sm uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              View All 11 Apps
            </button>
            <button
              type="button"
              aria-label="Previous App"
              onClick={() => scrollTrack('prev')}
              className="w-11 h-11 rounded-lg bg-surface-container/75 border border-outline-variant/40 flex items-center justify-center text-on-surface hover:border-tertiary hover:text-tertiary transition-all duration-200 active:scale-95 cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <button
              type="button"
              aria-label="Next App"
              onClick={() => scrollTrack('next')}
              className="w-11 h-11 rounded-lg bg-surface-container/75 border border-outline-variant/40 flex items-center justify-center text-on-surface hover:border-tertiary hover:text-tertiary transition-all duration-200 active:scale-95 cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>

        {/* Horizontal Snap-Scrolling Track */}
        <div
          ref={trackRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar px-5 md:px-8 lg:px-16 pb-8"
        >
          {FEATURED_APPS.map((app) => (
            <TiltCard
              key={app.id}
              onClick={() => onNavigate('apps', { appName: app.relatedAppName })}
              className="snap-start shrink-0 w-[85vw] sm:w-[400px] md:w-[440px] rounded-xl bg-surface-container/70 backdrop-blur-xl border border-outline-variant/30 hover:border-tertiary/60 overflow-hidden flex flex-col group cursor-pointer"
            >
              <div className="relative h-60 w-full overflow-hidden">
                <ResilientImage
                  src={app.imageUrl}
                  alt={app.imageAlt}
                  fallbackTitle={app.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-surface-container/30 to-transparent" />
              </div>

              <div className="tilt-card-inner p-6 md:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="font-label-sm text-tertiary uppercase tracking-wider mb-2">
                    {app.category}
                  </p>
                  <h3 className="font-headline-sm text-on-surface mb-2 group-hover:text-tertiary transition-colors">
                    {app.name}
                  </h3>
                  <p className="font-body-md text-on-surface-variant mb-6">{app.description}</p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-outline-variant/20">
                  <span className="font-label-sm text-tertiary tabular-nums">{app.metric}</span>
                  <span
                    className="material-symbols-outlined text-on-surface-variant group-hover:text-tertiary group-hover:translate-x-1 transition-all duration-200"
                    aria-hidden="true"
                  >
                    arrow_outward
                  </span>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </section>
    </div>
  );
}
