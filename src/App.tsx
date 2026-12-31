/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { AdminDashboard } from './components/AdminDashboard';
import { AdSlot } from './components/AdSlot';
import { FeedbackSection } from './components/FeedbackContact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { LegalModal } from './components/LegalModal';
import {
  AppsSection,
  CategoriesSection,
  UpdatesSection,
} from './components/Sections';
import { SUPPORTED_LANGUAGES } from './config/site';
import { INITIAL_APPS, INITIAL_UPDATES } from './data/initialData';
import { getTranslations } from './data/translations';
import { auth, testFirestoreConnection } from './lib/firebase';
import {
  fetchApprovedFeedback,
  fetchAppsFromFirestore,
  fetchUpdatesFromFirestore,
  savePreferredLanguageIfSignedIn,
  submitFeedbackToFirestore,
} from './lib/firestoreService';
import { StudioStore } from './lib/storage';
import type {
  AdConfig,
  AppItem,
  CategoryId,
  FeedbackItem,
  LanguageCode,
  LegalDocType,
  NavSectionId,
  PublicFeedbackItem,
  UpdateItem,
} from './types/studio';

function isAdminEntryRequested(): boolean {
  const hash = window.location.hash.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  return hash === '#admin' || params.get('admin') === '1';
}

function getPreselectedFeedbackAppId(): string {
  const params = new URLSearchParams(window.location.search);
  const appParams = params.getAll('app');
  return appParams.length === 1 && appParams[0] === 'woodcut-pro-cnc'
    ? 'woodcut-pro-cnc'
    : 'general';
}

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>(() => StudioStore.getLanguage());
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [feedbackAppId, setFeedbackAppId] = useState<string>(() => getPreselectedFeedbackAppId());
  const [adminOpen, setAdminOpen] = useState<boolean>(() => isAdminEntryRequested());
  const [legalDoc, setLegalDoc] = useState<LegalDocType | null>(null);

  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState<boolean>(false);

  const [apps, setApps] = useState<AppItem[]>(INITIAL_APPS);
  const [updates, setUpdates] = useState<UpdateItem[]>(INITIAL_UPDATES);
  const [feedback, setFeedback] = useState<PublicFeedbackItem[]>([]);
  const [adConfig, setAdConfig] = useState<AdConfig>(() => StudioStore.getAdConfig());

  const t = useMemo(() => getTranslations(language), [language]);
  const currentLangOption = useMemo(
    () => SUPPORTED_LANGUAGES.find((item) => item.code === language) ?? SUPPORTED_LANGUAGES[0],
    [language]
  );
  const isRtl = currentLangOption.dir === 'rtl';

  const refreshPublicData = useCallback(async () => {
    const [cloudApps, cloudUpdates, cloudPublicFeedback] = await Promise.all([
      fetchAppsFromFirestore(50),
      fetchUpdatesFromFirestore(50),
      fetchApprovedFeedback(25),
    ]);
    if (cloudApps && cloudApps.length > 0) {
      setApps(cloudApps);
    }
    if (cloudUpdates && cloudUpdates.length > 0) {
      setUpdates(cloudUpdates);
    }
    // Strictly reads ONLY sanitized approved items from /publicFeedback (never private /feedback)
    setFeedback(cloudPublicFeedback);
  }, []);

  // Auth readiness gate + startup Firestore connectivity check
  useEffect(() => {
    void testFirestoreConnection();
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setAuthUser(user);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  // Load public approved feedback and catalog once auth state initializes
  useEffect(() => {
    if (!authReady) return;
    void refreshPublicData();
  }, [authReady, refreshPublicData]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = currentLangOption.dir;
    StudioStore.saveLanguage(language);
    if (authUser?.emailVerified) {
      void savePreferredLanguageIfSignedIn(language);
    }
  }, [language, currentLangOption.dir, authUser]);

  // Private admin access via #admin hash, ?admin=1 query param, or Ctrl+Shift+A / Cmd+Shift+A
  useEffect(() => {
    const handleHashChange = () => {
      if (isAdminEntryRequested()) {
        setAdminOpen(true);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      const isAKey = e.code === 'KeyA' || e.key.toLowerCase() === 'a';
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && !e.altKey && isAKey) {
        e.preventDefault();
        e.stopPropagation();
        setAdminOpen((prev) => !prev);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('keydown', handleKeyDown, { capture: true });
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('keydown', handleKeyDown, { capture: true });
    };
  }, []);

  useEffect(() => {
    const sections: NavSectionId[] = [
      'home',
      'categories',
      'apps',
      'updates',
      'feedback',
      'contact',
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as NavSectionId);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleCloseAdmin = () => {
    setAdminOpen(false);
    if (window.location.hash.toLowerCase() === '#admin') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  const scrollToSection = (section: NavSectionId) => {
    setActiveSection(section);
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCategory = (categoryId: CategoryId) => {
    setSelectedCategory(categoryId);
    scrollToSection('apps');
  };

  const handleGiveFeedbackForApp = (app: AppItem, _localizedName: string) => {
    setFeedbackAppId(app.id);
    scrollToSection('feedback');
  };

  const handleSubmitFeedback = async (
    payload: Omit<FeedbackItem, 'id' | 'status' | 'createdAt'>
  ): Promise<void> => {
    await submitFeedbackToFirestore(payload);
  };

  const handleUpdateAdConfig = (next: AdConfig) => {
    setAdConfig(next);
    StudioStore.saveAdConfig(next);
  };

  return (
    <div className="min-h-screen bg-[#060d1b] text-slate-100" dir={currentLangOption.dir}>
      <Header
        t={t}
        language={language}
        onLanguageChange={setLanguage}
        activeSection={activeSection}
        onNavigate={scrollToSection}
      />

      <main>
        <HeroSlider
          t={t}
          isRtl={isRtl}
          onExploreApps={() => scrollToSection('apps')}
          onBrowseCategories={() => scrollToSection('categories')}
          onSelectSlideCategory={handleSelectCategory}
        />

        <CategoriesSection
          t={t}
          isRtl={isRtl}
          apps={apps}
          onSelectCategory={handleSelectCategory}
        />

        <AppsSection
          t={t}
          apps={apps}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          onGiveFeedbackForApp={handleGiveFeedbackForApp}
        />

        <AdSlot config={adConfig} slotKey="belowApps" />

        <UpdatesSection t={t} updates={updates} />

        <AdSlot config={adConfig} slotKey="belowUpdates" />

        <FeedbackSection
          t={t}
          user={authUser}
          apps={apps}
          feedbackList={feedback}
          preselectedAppId={feedbackAppId}
          onSubmitFeedback={handleSubmitFeedback}
        />
      </main>

      <Footer
        t={t}
        onNavigate={scrollToSection}
        onOpenLegal={(doc) => setLegalDoc(doc)}
      />

      <LegalModal
        t={t}
        docType={legalDoc}
        onClose={() => setLegalDoc(null)}
        onSelectDoc={(doc) => setLegalDoc(doc)}
      />

      <AdminDashboard
        isOpen={adminOpen}
        onClose={handleCloseAdmin}
        t={t}
        user={authUser}
        authReady={authReady}
        apps={apps}
        updates={updates}
        adConfig={adConfig}
        onRefreshPublicData={refreshPublicData}
        onUpdateAdConfig={handleUpdateAdConfig}
      />
    </div>
  );
}
