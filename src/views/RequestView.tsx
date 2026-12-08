import { FormEvent, useEffect, useRef, useState } from 'react';
import { LanguageCode, TRANSLATIONS } from '../data/content';

interface RequestViewProps {
  language: LanguageCode;
  prefillIdea?: string;
}

interface SubmittedRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  idea: string;
  submittedAt: string;
}

const STORAGE_KEY = 'vxcoders_submitted_requests';

export function RequestView({ language, prefillIdea }: RequestViewProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [idea, setIdea] = useState(prefillIdea || '');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [recentBriefs, setRecentBriefs] = useState<SubmittedRequest[]>([]);

  const magneticRef = useRef<HTMLButtonElement>(null);
  const t = TRANSLATIONS[language].request;

  useEffect(() => {
    if (prefillIdea) {
      setIdea(prefillIdea);
      setSubmittedName(null);
    }
  }, [prefillIdea]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setRecentBriefs(JSON.parse(saved));
      }
    } catch {
      // Ignore storage read failures
    }
  }, []);

  const handleMagneticMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = magneticRef.current;
    if (!btn) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
  };

  const handleMagneticLeave = () => {
    if (magneticRef.current) {
      magneticRef.current.style.transform = 'translate(0px, 0px)';
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedIdea = idea.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!trimmedName || !trimmedPhone || !emailValid || !trimmedIdea) {
      setErrorMsg('Please complete all fields with a valid email address before sending.');
      return;
    }

    setErrorMsg('');
    const newEntry: SubmittedRequest = {
      id: `${Date.now()}`,
      name: trimmedName,
      phone: trimmedPhone,
      email: trimmedEmail,
      idea: trimmedIdea,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    const updated = [newEntry, ...recentBriefs].slice(0, 3);
    setRecentBriefs(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage write failures
    }

    setSubmittedName(trimmedName);
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setEmail('');
    setIdea('');
    setErrorMsg('');
    setSubmittedName(null);
  };

  return (
    <div className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-5 md:px-8 xl:px-16 py-12 md:py-20">
      {/* Editorial Header */}
      <div className="max-w-3xl mb-12 md:mb-16">
        <p className="font-label-sm text-tertiary tracking-widest uppercase mb-5">{t.eyebrow}</p>
        <h1 className="font-display-xl-mobile md:font-display-xl text-on-surface mb-6">
          {t.headlineLead}{' '}
          <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
            {t.headlineAccent}
          </span>
        </h1>
        <p className="font-body-lg text-on-surface-variant max-w-2xl">{t.subtitle}</p>
      </div>

      {/* 12-Column Side-by-Side Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column (7 cols): Ultra-Luxury Glassmorphic Intake Form */}
        <section className="lg:col-span-7 relative space-y-6">
          <div className="relative rounded-xl bg-surface-container-low/75 backdrop-blur-xl border border-outline-variant/40 p-6 sm:p-8 md:p-10 overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

            {submittedName === null ? (
              <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block font-label-sm text-on-surface-variant" htmlFor="client-name">
                      Full Name
                    </label>
                    <input
                      id="client-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Amina Hassan"
                      className="w-full rounded-lg bg-surface-container-lowest/85 border border-outline-variant/50 px-4 py-3.5 font-body-md text-on-surface placeholder:text-outline/60 focus:outline-none focus:border-tertiary focus:ring-1 focus:ring-tertiary/50 transition-all duration-200"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block font-label-sm text-on-surface-variant" htmlFor="client-phone">
                      Phone Number
                    </label>
                    <input
                      id="client-phone"
                      name="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+252 61 500 0000"
                      className="w-full rounded-lg bg-surface-container-lowest/85 border border-outline-variant/50 px-4 py-3.5 font-body-md text-on-surface placeholder:text-outline/60 focus:outline-none focus:border-tertiary focus:ring-1 focus:ring-tertiary/50 transition-all duration-200"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block font-label-sm text-on-surface-variant" htmlFor="client-email">
                    Email Address
                  </label>
                  <input
                    id="client-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="amina@enterprise.io"
                    className="w-full rounded-lg bg-surface-container-lowest/85 border border-outline-variant/50 px-4 py-3.5 font-body-md text-on-surface placeholder:text-outline/60 focus:outline-none focus:border-tertiary focus:ring-1 focus:ring-tertiary/50 transition-all duration-200"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block font-label-sm text-on-surface-variant" htmlFor="client-idea">
                    App Idea &amp; Scope
                  </label>
                  <textarea
                    id="client-idea"
                    name="idea"
                    rows={5}
                    required
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                    placeholder="Describe your product vision, target audience, key platforms (iOS, Android, Web), and desired launch window..."
                    className="w-full rounded-lg bg-surface-container-lowest/85 border border-outline-variant/50 px-4 py-3.5 font-body-md text-on-surface placeholder:text-outline/60 focus:outline-none focus:border-tertiary focus:ring-1 focus:ring-tertiary/50 transition-all duration-200 resize-y"
                  />
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-lg bg-error-container/60 border border-error/40 px-4 py-3 text-on-error-container font-body-sm flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[18px] text-error" aria-hidden="true">
                      error
                    </span>
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="font-body-sm text-on-surface-variant">{t.ndaNote}</p>
                  <button
                    ref={magneticRef}
                    type="submit"
                    onMouseMove={handleMagneticMove}
                    onMouseLeave={handleMagneticLeave}
                    className="magnetic-btn relative inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-lg bg-tertiary text-on-tertiary font-label-lg font-semibold hover:bg-tertiary-container active:scale-95 transition-transform duration-200 shadow-lg shadow-tertiary/10 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>{t.sendBtn}</span>
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="py-10 text-center space-y-6">
                <div className="w-16 h-16 mx-auto rounded-full bg-tertiary/15 border border-tertiary/50 flex items-center justify-center text-tertiary">
                  <span className="material-symbols-outlined text-[32px]" aria-hidden="true">
                    check_circle
                  </span>
                </div>
                <div className="space-y-2 max-w-md mx-auto">
                  <h2 className="font-headline-sm text-on-surface">Request Dispatched</h2>
                  <p className="font-body-md text-on-surface-variant">
                    Thank you, <span className="text-on-surface font-semibold">{submittedName}</span>. Your brief has been routed to{' '}
                    <span className="text-tertiary">hello@vxdigitaldesign.com</span>.
                  </p>
                </div>
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-surface-container-high/80 border border-outline-variant/50 text-on-surface font-label-sm hover:border-tertiary/50 hover:text-tertiary transition-colors duration-200 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      refresh
                    </span>
                    <span>Submit Another Request</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {recentBriefs.length > 0 && (
            <div className="rounded-xl bg-surface-container-low/65 border border-outline-variant/30 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-label-sm text-tertiary uppercase">Recent Briefs Submitted</span>
                <span className="font-label-sm text-on-surface-variant tabular-nums">
                  {recentBriefs.length} saved locally
                </span>
              </div>
              <div className="divide-y divide-outline-variant/25">
                {recentBriefs.map((brief) => (
                  <div key={brief.id} className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-title-lg text-on-surface truncate">{brief.name}</p>
                      <p className="font-body-sm text-on-surface-variant line-clamp-1">{brief.idea}</p>
                    </div>
                    <span className="font-label-sm text-on-surface-variant shrink-0 tabular-nums">
                      {brief.submittedAt}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Right Column (5 cols): Direct Contact Details & Expected Response Timeline */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="rounded-xl bg-surface-container-low/75 backdrop-blur-xl border border-outline-variant/40 p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-tertiary">Direct Concierge</span>
              <span className="material-symbols-outlined text-primary text-[22px]" aria-hidden="true">
                mail
              </span>
            </div>
            <div className="space-y-2">
              <h2 className="font-headline-sm text-on-surface">Prefer Direct Email?</h2>
              <p className="font-body-md text-on-surface-variant">
                Reach our partner desk directly for RFP documents, enterprise architecture reviews, or confidential briefings.
              </p>
            </div>
            <a
              href="mailto:hello@vxdigitaldesign.com"
              className="group flex items-center justify-between p-4 rounded-lg bg-surface-container-lowest/80 border border-outline-variant/40 hover:border-tertiary/60 transition-colors duration-200"
            >
              <div>
                <span className="block font-label-sm text-on-surface-variant">Studio Email</span>
                <span className="font-title-lg text-on-surface group-hover:text-tertiary transition-colors duration-200">
                  hello@vxdigitaldesign.com
                </span>
              </div>
              <span
                className="material-symbols-outlined text-on-surface-variant group-hover:text-tertiary group-hover:translate-x-1 transition-all duration-200"
                aria-hidden="true"
              >
                arrow_outward
              </span>
            </a>
          </div>

          <div className="rounded-xl bg-surface-container-low/75 backdrop-blur-xl border border-outline-variant/40 p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-primary">Expected Response Timeline</span>
              <span className="material-symbols-outlined text-secondary text-[22px]" aria-hidden="true">
                schedule
              </span>
            </div>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/15 border border-primary/40 flex items-center justify-center shrink-0 font-label-sm text-primary tabular-nums">
                  01
                </div>
                <div>
                  <h3 className="font-title-lg text-on-surface">Within 24 Hours</h3>
                  <p className="font-body-sm text-on-surface-variant">
                    Initial technical review &amp; NDA confirmation from a Lead Architect.
                  </p>
                </div>
              </div>

              <div className="h-px bg-outline-variant/30" />

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-secondary/15 border border-secondary/40 flex items-center justify-center shrink-0 font-label-sm text-secondary tabular-nums">
                  02
                </div>
                <div>
                  <h3 className="font-title-lg text-on-surface">48–72 Hours</h3>
                  <p className="font-body-sm text-on-surface-variant">
                    Discovery call to align on product scope, design system, and milestones.
                  </p>
                </div>
              </div>

              <div className="h-px bg-outline-variant/30" />

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-tertiary/15 border border-tertiary/40 flex items-center justify-center shrink-0 font-label-sm text-tertiary tabular-nums">
                  03
                </div>
                <div>
                  <h3 className="font-title-lg text-on-surface">Day 5</h3>
                  <p className="font-body-sm text-on-surface-variant">
                    Bespoke roadmap, fixed-sprint investment proposal, and kickoff.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
