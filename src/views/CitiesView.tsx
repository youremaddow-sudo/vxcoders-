import { useState } from 'react';
import { CITIES, CityNode, LanguageCode, TRANSLATIONS } from '../data/content';
import { CitiesGlobeCanvas } from '../components/CitiesGlobeCanvas';

interface CitiesViewProps {
  language: LanguageCode;
}

export function CitiesView({ language }: CitiesViewProps) {
  const [activeCity, setActiveCity] = useState<CityNode>(CITIES[0]);
  const t = TRANSLATIONS[language].cities;

  const workedInCities = CITIES.filter((c) => c.hub);
  const nowServingCities = CITIES.filter((c) => !c.hub);
  const mapPinnedCities = CITIES.filter((c) => c.mapLeft && c.mapTop);

  return (
    <div className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-16 flex flex-col gap-12 md:gap-16">
      {/* Hero Section: Interactive 3D Map / Network Visualization */}
      <section className="relative rounded-xl overflow-hidden bg-surface-container-low/75 backdrop-blur-xl border border-outline-variant/30 p-6 md:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-5 flex flex-col gap-5 z-10">
            <p className="font-label-sm text-tertiary tracking-widest uppercase">{t.eyebrow}</p>
            <h1 className="font-display-xl-mobile md:font-display-xl text-on-surface">
              {t.headlineLead}{' '}
              <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
                {t.headlineAccent}
              </span>{' '}
              {t.headlineEnd}
            </h1>
            <p className="font-body-lg text-on-surface-variant">{t.subtitle}</p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface-container/75 border border-outline-variant/30">
                <span className="w-2.5 h-2.5 rounded-full bg-tertiary" aria-hidden="true" />
                <span className="font-label-sm text-on-surface tabular-nums">3 {t.workedIn}</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface-container/75 border border-outline-variant/30">
                <span className="w-2.5 h-2.5 rounded-full bg-primary" aria-hidden="true" />
                <span className="font-label-sm text-on-surface tabular-nums">8 {t.nowServing}</span>
              </div>
            </div>
          </div>

          {/* Right Interactive 3D Network Globe Visualization */}
          <div className="lg:col-span-7 relative h-[380px] md:h-[440px] rounded-xl bg-surface-container-lowest/95 border border-outline-variant/30 overflow-hidden flex items-center justify-center">
            {/* Three.js 3D Horn of Africa Globe */}
            <CitiesGlobeCanvas activeCityId={activeCity.id} />

            {/* 3D Perspective Grid Floor */}
            <div className="absolute inset-0 perspective-grid opacity-55 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-surface-container-lowest/60 pointer-events-none" />

            {/* Interactive City Nodes + Live Readout */}
            <div className="relative w-full h-full max-w-[540px] max-h-[380px] pointer-events-none">
              {/* Active Node Readout (solid rgba without backdrop-blur over WebGL) */}
              <div className="absolute top-4 left-4 z-20 px-4 py-2.5 rounded-lg bg-surface-container/92 border border-outline-variant/50 pointer-events-auto max-w-[260px]">
                <p className="font-label-sm text-tertiary">{activeCity.statusLabel}</p>
                <p className="font-title-lg text-on-surface">{activeCity.name}</p>
                <p className="font-body-sm text-on-surface-variant">{activeCity.shortDesc}</p>
              </div>

              {mapPinnedCities.map((city) => {
                const isSelected = activeCity.id === city.id;
                if (city.hub) {
                  return (
                    <button
                      key={city.id}
                      type="button"
                      onMouseEnter={() => setActiveCity(city)}
                      onClick={() => setActiveCity(city)}
                      style={{ left: city.mapLeft, top: city.mapTop }}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 z-10 focus-visible:outline-2 focus-visible:outline-tertiary pointer-events-auto cursor-pointer"
                    >
                      <span className="absolute inset-0 rounded-full bg-tertiary/40 node-pulse" />
                      <span
                        className={`relative flex items-center justify-center w-5 h-5 rounded-full bg-tertiary text-on-tertiary shadow-lg ring-4 transition-transform ${
                          isSelected ? 'scale-125 ring-tertiary/45' : 'ring-tertiary/20 group-hover:scale-125'
                        }`}
                      >
                        <span className="w-2 h-2 rounded-full bg-on-tertiary" />
                      </span>
                      <span className="mt-1.5 block font-label-sm text-tertiary whitespace-nowrap">
                        {city.name}
                      </span>
                    </button>
                  );
                }

                const dotColor =
                  city.nodeColor === 'secondary'
                    ? 'bg-secondary ring-secondary/25'
                    : 'bg-primary ring-primary/25';

                return (
                  <button
                    key={city.id}
                    type="button"
                    onMouseEnter={() => setActiveCity(city)}
                    onClick={() => setActiveCity(city)}
                    style={{ left: city.mapLeft, top: city.mapTop }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 z-10 float-node focus-visible:outline-2 focus-visible:outline-primary pointer-events-auto cursor-pointer"
                  >
                    <span
                      className={`relative flex items-center justify-center w-3.5 h-3.5 rounded-full ring-4 transition-transform ${dotColor} ${
                        isSelected ? 'scale-135' : 'group-hover:scale-125'
                      }`}
                    />
                    <span
                      className={`mt-1 block font-label-sm whitespace-nowrap ${
                        isSelected ? 'text-tertiary' : 'text-on-surface-variant group-hover:text-on-surface'
                      }`}
                    >
                      {city.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Two Wide Side-by-Side Glassmorphic Sections */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        {/* Left Section: Worked In */}
        <div className="rounded-xl bg-surface-container-low/75 backdrop-blur-xl border border-outline-variant/30 p-6 md:p-8 flex flex-col gap-6">
          <div className="flex items-center justify-between gap-4 border-b border-outline-variant/20 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-tertiary/15 border border-tertiary/40 flex items-center justify-center text-tertiary shrink-0">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">
                  location_on
                </span>
              </div>
              <div>
                <h2 className="font-headline-sm text-on-surface">{t.workedIn}</h2>
                <p className="font-body-sm text-on-surface-variant">
                  Foundational hubs with delivered deployments
                </p>
              </div>
            </div>
            <span className="font-label-sm text-tertiary tabular-nums whitespace-nowrap">3 CITIES</span>
          </div>

          <div className="flex flex-col gap-4">
            {workedInCities.map((city) => {
              const selected = activeCity.id === city.id;
              return (
                <button
                  key={city.id}
                  type="button"
                  onMouseEnter={() => setActiveCity(city)}
                  onClick={() => setActiveCity(city)}
                  className={`text-left group rounded-xl p-5 border transition-all duration-200 cursor-pointer ${
                    selected
                      ? 'bg-surface-container/95 border-tertiary/60'
                      : 'bg-surface-container/60 hover:bg-surface-container/90 border-outline-variant/30 hover:border-tertiary/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <span
                        className="material-symbols-outlined text-tertiary mt-0.5 shrink-0"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                        aria-hidden="true"
                      >
                        location_on
                      </span>
                      <div>
                        <h3 className="font-title-lg text-on-surface group-hover:text-tertiary transition-colors">
                          {city.name}
                        </h3>
                        <p className="font-body-sm text-on-surface-variant mt-1">{city.fullDesc}</p>
                      </div>
                    </div>
                    <span className="font-label-sm text-tertiary shrink-0">{city.tag}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Section: Now Serving */}
        <div className="rounded-xl bg-surface-container-low/75 backdrop-blur-xl border border-outline-variant/30 p-6 md:p-8 flex flex-col gap-6">
          <div className="flex items-center justify-between gap-4 border-b border-outline-variant/20 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/15 border border-primary/40 flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined" aria-hidden="true">
                  hub
                </span>
              </div>
              <div>
                <h2 className="font-headline-sm text-on-surface">{t.nowServing}</h2>
                <p className="font-body-sm text-on-surface-variant">
                  Hover or select any node for regional deployment focus
                </p>
              </div>
            </div>
            <span className="font-label-sm text-primary tabular-nums whitespace-nowrap">8 CITIES</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {nowServingCities.map((city) => {
              const selected = activeCity.id === city.id;
              const dotClass =
                city.nodeColor === 'secondary'
                  ? 'bg-secondary ring-secondary/20'
                  : 'bg-primary ring-primary/20';

              return (
                <button
                  key={city.id}
                  type="button"
                  onMouseEnter={() => setActiveCity(city)}
                  onClick={() => setActiveCity(city)}
                  className={`text-left group relative rounded-xl p-4 border transition-all duration-200 cursor-pointer ${
                    selected
                      ? 'bg-surface-container/95 border-primary/65'
                      : 'bg-surface-container/60 hover:bg-surface-container/90 border-outline-variant/30 hover:border-primary/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-3 h-3 rounded-full ring-4 shrink-0 ${dotClass}`} aria-hidden="true" />
                    <h3 className="font-title-lg text-on-surface group-hover:text-primary transition-colors">
                      {city.name}
                    </h3>
                  </div>
                  <p className="font-body-sm text-on-surface-variant mt-2 opacity-85 group-hover:opacity-100 transition-opacity">
                    {city.fullDesc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
