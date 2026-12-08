import { useRef } from 'react';
import {
  ABOUT_PILLARS,
  ABOUT_STORY_IMAGE,
  LanguageCode,
  STUDIO_VALUES,
  TRANSLATIONS,
} from '../data/content';
import { ResilientImage } from '../components/ResilientImage';

interface AboutViewProps {
  language: LanguageCode;
}

export function AboutView({ language }: AboutViewProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[language].about;

  const scrollTrack = (direction: 'prev' | 'next') => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: direction === 'prev' ? -420 : 420,
      behavior: 'smooth',
    });
  };

  return (
    <div className="flex-1 relative overflow-hidden">
      {/* Editorial Luxury Story Section */}
      <section className="w-full max-w-7xl mx-auto px-5 md:px-8 lg:px-16 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-label-sm text-tertiary tracking-widest uppercase">{t.eyebrow}</p>
            <h1 className="font-display-xl-mobile md:font-display-xl text-on-surface tracking-tight">
              {t.headline}
            </h1>
            <p className="font-body-lg text-on-surface-variant max-w-2xl">{t.subtitle}</p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#pillars"
                className="px-6 py-3 rounded-lg bg-tertiary text-on-tertiary font-label-lg hover:bg-tertiary-fixed-dim transition-colors duration-200 active:scale-95 whitespace-nowrap shrink-0"
              >
                {t.explorePhilosophy}
              </a>
              <a
                href="#values"
                className="px-6 py-3 rounded-lg bg-surface-container-low/75 backdrop-blur-xl border border-outline-variant/30 text-on-surface font-label-lg hover:border-primary/50 transition-colors duration-200 active:scale-95 whitespace-nowrap shrink-0"
              >
                {t.meetStudio}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-xl overflow-hidden border border-outline-variant/30 bg-surface-container-low/75 backdrop-blur-xl p-2">
              <ResilientImage
                src={ABOUT_STORY_IMAGE}
                alt="An architectural, ultra-luxury modern design and software engineering studio in East Africa at dusk."
                fallbackTitle="VX Digital Design Studio · Horn of Africa"
                fallbackIcon="apartment"
                className="w-full h-[380px] md:h-[460px] object-cover rounded-lg"
              />
              <div className="absolute inset-x-6 bottom-6 p-4 rounded-xl bg-surface/85 backdrop-blur-xl border border-outline-variant/30 flex items-center justify-between">
                <div>
                  <p className="font-label-sm text-tertiary">HEADQUARTERS</p>
                  <p className="font-title-lg text-on-surface">Horn of Africa</p>
                </div>
                <span className="material-symbols-outlined text-primary text-[28px]" aria-hidden="true">
                  public
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Side-by-Side Glassmorphic Cards: Core Pillars */}
      <section className="w-full max-w-7xl mx-auto px-5 md:px-8 lg:px-16 py-12 md:py-20" id="pillars">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <span className="font-label-sm text-primary uppercase">Architectural Precision</span>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-on-surface">
              Four Pillars of VX Digital Design
            </h2>
          </div>
          <p className="font-body-md text-on-surface-variant max-w-md">
            Every product we ship balances quiet opulence in design with uncompromising systems engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ABOUT_PILLARS.map((pillar) => {
            const boxStyle =
              pillar.accent === 'secondary'
                ? 'bg-secondary-container/20 border-secondary/30 text-secondary'
                : pillar.accent === 'tertiary'
                ? 'bg-tertiary-container/20 border-tertiary/30 text-tertiary'
                : 'bg-primary-container/20 border-primary/30 text-primary';

            return (
              <article
                key={pillar.num}
                className="group rounded-xl bg-surface-container-low/75 backdrop-blur-xl border border-outline-variant/30 hover:border-tertiary/60 p-8 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-12 h-12 rounded-lg border flex items-center justify-center ${boxStyle}`}>
                    <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                      {pillar.icon}
                    </span>
                  </div>
                  <span className="font-label-sm text-on-surface-variant">{pillar.num}</span>
                </div>
                <h3 className="font-headline-sm text-on-surface mb-3">{pillar.title}</h3>
                <p className="font-body-md text-on-surface-variant leading-relaxed">
                  {pillar.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Wide Horizontal Team & Values Showcase */}
      <section className="relative w-full py-16 md:py-24 overflow-hidden" id="values">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[30rem] h-[30rem] rounded-full bg-primary-container/20 blur-[120px]" />
          <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[30rem] h-[30rem] rounded-full bg-secondary-container/20 blur-[120px]" />
        </div>

        <div className="w-full max-w-7xl mx-auto px-5 md:px-8 lg:px-16 mb-10 flex items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="font-label-sm text-secondary uppercase">Culture &amp; Collective</span>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-on-surface">
              The Studio &amp; Our Values
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous value"
              onClick={() => scrollTrack('prev')}
              className="w-11 h-11 rounded-lg bg-surface-container-low/80 border border-outline-variant/30 flex items-center justify-center text-on-surface hover:border-tertiary/60 transition-colors duration-200 active:scale-95 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <button
              type="button"
              aria-label="Next value"
              onClick={() => scrollTrack('next')}
              className="w-11 h-11 rounded-lg bg-surface-container-low/80 border border-outline-variant/30 flex items-center justify-center text-on-surface hover:border-tertiary/60 transition-colors duration-200 active:scale-95 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>

        {/* Snap-Scrolling Horizontal Track */}
        <div
          ref={trackRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar px-5 md:px-8 lg:px-16 pb-4"
        >
          {STUDIO_VALUES.map((val) => {
            const labelColor =
              val.accent === 'primary'
                ? 'text-primary'
                : val.accent === 'secondary'
                ? 'text-secondary'
                : 'text-tertiary';

            return (
              <article
                key={val.label}
                className="snap-start shrink-0 w-[85vw] sm:w-[420px] md:w-[460px] rounded-xl overflow-hidden bg-surface-container-low/75 backdrop-blur-xl border border-outline-variant/30 flex flex-col"
              >
                <div className="relative h-60 overflow-hidden">
                  <ResilientImage
                    src={val.imageUrl}
                    alt={val.imageAlt}
                    fallbackTitle={val.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-transparent to-transparent" />
                </div>
                <div className="p-6 space-y-2 flex-1">
                  <p className={`font-label-sm ${labelColor}`}>{val.label}</p>
                  <h3 className="font-headline-sm text-on-surface">{val.title}</h3>
                  <p className="font-body-md text-on-surface-variant">{val.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
