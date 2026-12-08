import { useRef } from 'react';
import {
  LanguageCode,
  PageId,
  PROCESS_PHASES,
  SERVICE_CAPABILITIES,
  TRANSLATIONS,
} from '../data/content';
import { TiltCard } from '../components/TiltCard';

interface ServicesViewProps {
  language: LanguageCode;
  onNavigate: (page: PageId, options?: { prefillIdea?: string }) => void;
}

export function ServicesView({ language, onNavigate }: ServicesViewProps) {
  const magneticRef = useRef<HTMLButtonElement>(null);
  const t = TRANSLATIONS[language].services;

  const handleMagneticMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = magneticRef.current;
    if (!btn) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = btn.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.2;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.2;
    btn.style.transform = `translate(${x}px, ${y}px)`;
  };

  const handleMagneticLeave = () => {
    if (magneticRef.current) {
      magneticRef.current.style.transform = 'translate(0px, 0px)';
    }
  };

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20 space-y-24 md:space-y-32">
      {/* Hero Section: Wide Editorial Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
        <div className="lg:col-span-8 space-y-6">
          <p className="font-label-sm text-tertiary tracking-widest uppercase">{t.eyebrow}</p>
          <h1 className="font-display-xl-mobile md:font-display-xl text-on-surface">
            {t.headlineLead}{' '}
            <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
              {t.headlineAccent}
            </span>{' '}
            {t.headlineEnd}
          </h1>
        </div>
        <div className="lg:col-span-4 space-y-6 pb-2">
          <p className="font-body-lg text-on-surface-variant">{t.subtitle}</p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#capabilities"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-surface-container-low/80 backdrop-blur-xl border border-outline-variant/40 text-on-surface font-label-lg hover:border-tertiary/60 hover:text-tertiary transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              <span>{t.exploreBtn}</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                south
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Core Capabilities: 5 Glassmorphic 3D Tilt Cards */}
      <section className="space-y-10" id="capabilities">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline-variant/30 pb-6">
          <div className="space-y-2">
            <span className="font-label-sm text-tertiary uppercase">01. Core Capabilities</span>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-on-surface">
              Five pillars of execution.
            </h2>
          </div>
          <p className="font-body-sm text-on-surface-variant max-w-md">
            Every engagement combines senior architectural rigor, bespoke visual systems, and measurable performance benchmarks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6">
          {SERVICE_CAPABILITIES.map((cap) => (
            <TiltCard
              key={cap.num}
              intensity={6}
              onClick={() =>
                onNavigate('request', {
                  prefillIdea: `We would like to engage VX Digital Design for ${cap.title} (${cap.tags.join(', ')}).`,
                })
              }
              className={`${cap.spanClass} relative rounded-xl bg-surface-container-low/75 backdrop-blur-xl border border-outline-variant/30 hover:border-tertiary/60 p-8 flex flex-col justify-between gap-8 overflow-hidden group cursor-pointer`}
            >
              {cap.glowClass && (
                <div
                  className={`absolute -top-24 -right-24 w-48 h-48 rounded-full ${cap.glowClass} blur-3xl group-hover:bg-tertiary-container/20 transition-colors duration-500`}
                />
              )}

              <div className="tilt-card-inner space-y-6 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-surface-container-high/80 border border-tertiary/30 flex items-center justify-center text-tertiary">
                    <span className="material-symbols-outlined text-[26px]" aria-hidden="true">
                      {cap.icon}
                    </span>
                  </div>
                  <span className="font-label-sm text-on-surface-variant tabular-nums">{cap.num}</span>
                </div>

                <div className="space-y-3">
                  <h3 className="font-headline-sm text-on-surface group-hover:text-tertiary transition-colors">
                    {cap.title}
                  </h3>
                  <p className="font-body-md text-on-surface-variant">{cap.description}</p>
                </div>
              </div>

              <div className="tilt-card-inner flex flex-wrap items-center gap-x-3 gap-y-1 pt-4 border-t border-outline-variant/20 relative z-10 font-label-sm text-on-surface-variant">
                {cap.tags.map((tag, idx) => (
                  <span key={tag} className="inline-flex items-center gap-3">
                    {idx > 0 && <span aria-hidden="true" className="text-outline">·</span>}
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* Process Timeline */}
      <section className="space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline-variant/30 pb-6">
          <div className="space-y-2">
            <span className="font-label-sm text-tertiary uppercase">02. Process Timeline</span>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-on-surface">
              From vision to velocity.
            </h2>
          </div>
          <p className="font-body-sm text-on-surface-variant max-w-md">
            A transparent, sprint-driven cadence engineered to ship flagship products without compromise.
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_PHASES.map((step) => {
            const labelColor =
              step.color === 'primary'
                ? 'text-primary'
                : step.color === 'secondary'
                ? 'text-secondary'
                : 'text-tertiary';
            return (
              <div
                key={step.phase}
                className="relative rounded-xl bg-surface-container-low/75 backdrop-blur-xl border border-outline-variant/30 p-6 space-y-4"
              >
                <span className={`block font-label-sm ${labelColor}`}>{step.phase}</span>
                <h3 className="font-title-lg text-on-surface">{step.title}</h3>
                <p className="font-body-sm text-on-surface-variant">{step.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Magnetic CTA Section */}
      <section className="relative rounded-xl bg-surface-container-low/80 backdrop-blur-xl border border-outline-variant/30 p-8 md:p-16 overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary-container/20 blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-tertiary-container/15 blur-[100px] pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <span className="font-label-sm text-tertiary uppercase">Ready to Build</span>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-on-surface">
              {t.ctaTitle}
            </h2>
            <p className="font-body-lg text-on-surface-variant">
              Let’s architect your next flagship mobile app, AI platform, or enterprise web ecosystem.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              ref={magneticRef}
              type="button"
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
              onClick={() => onNavigate('request')}
              className="magnetic-btn inline-flex items-center gap-3 px-7 py-4 rounded-lg bg-tertiary text-on-tertiary font-label-lg hover:shadow-[0_0_32px_rgba(233,195,73,0.4)] transition-all duration-200 active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{TRANSLATIONS[language].nav.request}</span>
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
