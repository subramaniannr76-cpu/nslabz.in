import React, { useCallback, useEffect, useState } from 'react';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { StoreProvider } from './context/StoreContext';
import type { FeedbackType, RouteView } from './types';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { CategoriesSection } from './components/CategoriesSection';
import { AppsSection } from './components/AppsSection';
import { UpdatesSection } from './components/UpdatesSection';
import { FeedbackSection } from './components/FeedbackSection';
import { ContactSection } from './components/ContactSection';
import { LegalPages } from './components/LegalPages';
import { AdminDashboard } from './components/AdminDashboard';
import { Footer } from './components/Footer';

const MAIN_SECTIONS = ['home', 'about', 'categories', 'apps', 'updates', 'feedback', 'contact'];

function resolveHash(): { view: RouteView; section: string } {
  const raw = window.location.hash.replace(/^#/, '').trim().toLowerCase();
  if (raw === 'privacy') return { view: 'privacy', section: 'home' };
  if (raw === 'terms') return { view: 'terms', section: 'home' };
  if (raw === 'admin') return { view: 'admin', section: 'home' };
  if (MAIN_SECTIONS.includes(raw)) return { view: 'main', section: raw };
  return { view: 'main', section: 'home' };
}

const AppShell: React.FC = () => {
  const { t } = useLanguage();
  const initial = resolveHash();

  const [activeView, setActiveView] = useState<RouteView>(initial.view);
  const [activeSection, setActiveSection] = useState<string>(initial.section);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [feedbackPreset, setFeedbackPreset] = useState<{
    appId: string;
    type: FeedbackType;
    nonce: number;
  }>({ appId: '', type: 'review', nonce: 0 });

  const scrollToElement = useCallback((sectionId: string) => {
    window.requestAnimationFrame(() => {
      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, []);

  const navigateSection = useCallback(
    (sectionId: string) => {
      const switchingFromSubView = activeView !== 'main';
      setActiveView('main');
      setActiveSection(sectionId);
      if (window.location.hash !== `#${sectionId}`) {
        window.history.pushState(null, '', `#${sectionId}`);
      }
      if (switchingFromSubView) {
        window.setTimeout(() => scrollToElement(sectionId), 40);
      } else {
        scrollToElement(sectionId);
      }
    },
    [activeView, scrollToElement]
  );

  const navigateView = useCallback((view: RouteView) => {
    setActiveView(view);
    const targetHash = view === 'main' ? '#home' : `#${view}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleExploreCategory = useCallback(
    (categoryId: string) => {
      setSelectedCategoryId(categoryId);
      navigateSection('apps');
    },
    [navigateSection]
  );

  const handleStartFeedbackForApp = useCallback(
    (appId: string, type: FeedbackType) => {
      setFeedbackPreset((prev) => ({ appId, type, nonce: prev.nonce + 1 }));
      navigateSection('feedback');
    },
    [navigateSection]
  );

  // Sync with browser back/forward navigation
  useEffect(() => {
    const onHashChange = () => {
      const next = resolveHash();
      setActiveView(next.view);
      setActiveSection(next.section);
      if (next.view === 'main') {
        window.setTimeout(() => scrollToElement(next.section), 30);
      } else {
        window.scrollTo({ top: 0 });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [scrollToElement]);

  // Keep page document title aligned with active view
  useEffect(() => {
    if (activeView === 'privacy') {
      document.title = `${t.legal.privacyTitle} — NS LABZ`;
    } else if (activeView === 'terms') {
      document.title = `${t.legal.termsTitle} — NS LABZ`;
    } else if (activeView === 'admin') {
      document.title = `${t.admin.title} — NS LABZ`;
    } else {
      document.title = 'NS LABZ — Practical Digital Applications & Solutions';
    }
  }, [activeView, t]);

  // Scroll-spy for active navigation underline on the primary view
  useEffect(() => {
    if (activeView !== 'main') return;
    const elements = MAIN_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeView]);

  return (
    <div className="flex min-h-screen flex-col bg-[#EDF1F7] text-[#0F1D30]">
      <Header
        activeView={activeView}
        activeSection={activeSection}
        onNavigateSection={navigateSection}
        onNavigateView={navigateView}
      />

      <main className="flex-1">
        {activeView === 'main' && (
          <>
            <HeroSection onNavigateSection={navigateSection} />
            <AboutSection />
            <CategoriesSection onExploreCategory={handleExploreCategory} />
            <AppsSection
              selectedCategoryId={selectedCategoryId}
              onSelectCategory={setSelectedCategoryId}
              onStartFeedbackForApp={handleStartFeedbackForApp}
            />
            <UpdatesSection />
            <FeedbackSection
              presetAppId={feedbackPreset.appId}
              presetType={feedbackPreset.type}
              presetNonce={feedbackPreset.nonce}
            />
            <ContactSection />
          </>
        )}

        {activeView === 'privacy' && (
          <LegalPages mode="privacy" onBack={() => navigateSection('home')} />
        )}

        {activeView === 'terms' && (
          <LegalPages mode="terms" onBack={() => navigateSection('home')} />
        )}

        {activeView === 'admin' && (
          <AdminDashboard onBack={() => navigateSection('home')} />
        )}
      </main>

      <Footer onNavigateSection={navigateSection} onNavigateView={navigateView} />
    </div>
  );
};

export function App() {
  return (
    <LanguageProvider>
      <StoreProvider>
        <AppShell />
      </StoreProvider>
    </LanguageProvider>
  );
}

export default App;
