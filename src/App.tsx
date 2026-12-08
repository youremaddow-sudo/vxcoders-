import { useEffect, useState } from 'react';
import { LanguageCode, PageId } from './data/content';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './views/HomeView';
import { AppsView } from './views/AppsView';
import { ImpactView } from './views/ImpactView';
import { CitiesView } from './views/CitiesView';
import { ServicesView } from './views/ServicesView';
import { AboutView } from './views/AboutView';
import { RequestView } from './views/RequestView';

const VALID_PAGES: PageId[] = ['home', 'apps', 'impact', 'cities', 'services', 'about', 'request'];

function getPageFromHash(): PageId {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace('#', '').toLowerCase() as PageId;
  return VALID_PAGES.includes(raw) ? raw : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getPageFromHash);
  const [language, setLanguage] = useState<LanguageCode>('EN');
  const [isDark, setIsDark] = useState(true);
  const [selectedAppName, setSelectedAppName] = useState<string | undefined>(undefined);
  const [prefillIdea, setPrefillIdea] = useState<string | undefined>(undefined);

  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = language.toLowerCase();
    html.dir = language === 'AR' ? 'rtl' : 'ltr';
  }, [language]);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (
    page: PageId,
    options?: { appName?: string; prefillIdea?: string }
  ) => {
    setSelectedAppName(options?.appName);
    setPrefillIdea(options?.prefillIdea);
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = `#${page}`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col relative overflow-x-hidden selection:bg-tertiary/30 selection:text-tertiary">
      {/* Ambient Atmospheric Glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div className="absolute -top-40 -left-32 w-[32rem] h-[32rem] rounded-full bg-primary-container/15 blur-[120px]" />
        <div className="absolute top-1/3 -right-36 w-[30rem] h-[30rem] rounded-full bg-secondary-container/15 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 w-[26rem] h-[26rem] rounded-full bg-tertiary/10 blur-[120px]" />
      </div>

      <Navbar
        currentPage={currentPage}
        onNavigate={(page) => handleNavigate(page)}
        language={language}
        onLanguageChange={setLanguage}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main className="flex-1 flex flex-col relative z-10">
        {currentPage === 'home' && <HomeView language={language} onNavigate={handleNavigate} />}
        {currentPage === 'apps' && (
          <AppsView
            language={language}
            initialAppName={selectedAppName}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'impact' && <ImpactView language={language} onNavigate={handleNavigate} />}
        {currentPage === 'cities' && <CitiesView language={language} />}
        {currentPage === 'services' && (
          <ServicesView language={language} onNavigate={handleNavigate} />
        )}
        {currentPage === 'about' && <AboutView language={language} />}
        {currentPage === 'request' && (
          <RequestView language={language} prefillIdea={prefillIdea} />
        )}
      </main>

      <Footer
        currentPage={currentPage}
        onNavigate={(page) => handleNavigate(page)}
        language={language}
      />
    </div>
  );
}
