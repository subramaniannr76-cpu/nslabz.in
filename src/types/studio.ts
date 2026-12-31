export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export type LanguageCode =
  | 'en'
  | 'ml'
  | 'hi'
  | 'ar'
  | 'fr'
  | 'es'
  | 'de'
  | 'zh'
  | 'ja'
  | 'pt'
  | 'ru'
  | 'ta'
  | 'te'
  | 'kn'
  | 'bn'
  | 'id'
  | 'ko'
  | 'tr'
  | 'vi'
  | 'th';

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
}

export type AppReleaseStatus = 'live' | 'beta' | 'in_development' | 'planned';

export type CategoryId =
  | 'kids-learning'
  | 'everyday-utility'
  | 'room-planner'
  | 'woodcut-cnc'
  | 'smart-systems';

export interface HeroSlide {
  id: string;
  indexLabel: string;
  image: string;
  alt: string;
  categoryId: CategoryId;
}

export interface CategoryItem {
  id: CategoryId;
  accent: 'teal' | 'gold';
}

export interface AppItem {
  id: string;
  name: string;
  description: string;
  categoryId: CategoryId;
  url: string;
  status: AppReleaseStatus;
  version?: string;
  iconKey?: 'woodcut' | 'room' | 'kids' | 'family' | 'electronics' | 'default';
  isCustom?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateItem {
  id: string;
  title: string;
  summary: string;
  date: string;
  category: 'release' | 'platform' | 'roadmap';
  isCustom?: boolean;
}

export type FeedbackType = 'feedback' | 'idea' | 'bug';
export type FeedbackModerationStatus = 'pending' | 'approved' | 'archived';

export interface FeedbackItem {
  id: string;
  appId: string;
  appName: string;
  type: FeedbackType;
  rating: number;
  authorUid?: string;
  authorName: string;
  authorEmail?: string;
  message: string;
  status: FeedbackModerationStatus;
  createdAt: string;
}

export interface PublicFeedbackItem {
  id: string;
  appId: string;
  appName: string;
  rating: number;
  message: string;
  createdAt: string;
}

export interface AdConfig {
  enabled: boolean;
  publisherId: string;
  slots: {
    belowApps: string;
    belowUpdates: string;
  };
}

export type NavSectionId =
  | 'home'
  | 'categories'
  | 'apps'
  | 'updates'
  | 'feedback'
  | 'contact';

export type LegalDocType = 'privacy' | 'terms' | 'disclaimer' | 'cookies';

export interface StudioTranslations {
  nav: Record<NavSectionId, string> & {
    language: string;
    menu: string;
    close: string;
  };
  hero: {
    headline: string;
    headlineAccent: string;
    subheadline: string;
    exploreApps: string;
    browseCategories: string;
    previousSlide: string;
    nextSlide: string;
    pauseAuto: string;
    playAuto: string;
    slideLabel: string;
    slideAlts: Record<CategoryId, string>;
  };
  categories: {
    eyebrow: string;
    title: string;
    description: string;
    viewApps: string;
    toolSingular: string;
    toolPlural: string;
    items: Record<CategoryId, { name: string; desc: string }>;
  };
  apps: {
    eyebrow: string;
    title: string;
    description: string;
    searchPlaceholder: string;
    allCategories: string;
    allStatuses: string;
    openApp: string;
    giveFeedback: string;
    noResults: string;
    clearFilters: string;
    statuses: Record<AppReleaseStatus, string>;
    catalog: Record<string, { name: string; description: string }>;
  };
  updates: {
    eyebrow: string;
    title: string;
    description: string;
    types: Record<'release' | 'platform' | 'roadmap', string>;
    items: Record<string, { title: string; summary: string }>;
  };
  feedback: {
    eyebrow: string;
    title: string;
    description: string;
    targetApp: string;
    generalStudio: string;
    feedbackType: string;
    types: Record<FeedbackType, string>;
    rating: string;
    yourName: string;
    yourNamePlaceholder: string;
    yourEmail: string;
    yourEmailPlaceholder: string;
    message: string;
    messagePlaceholder: string;
    securityNote: string;
    submit: string;
    submittedTitle: string;
    submittedBody: string;
    submitAnother: string;
    recentTitle: string;
    emptyList: string;
    validationError: string;
  };
  contact: {
    eyebrow: string;
    officialEmailLabel: string;
    sendEmail: string;
    copyEmail: string;
    copiedEmail: string;
    quickSubject: string;
    inquiryDefaultSubject: string;
  };
  footer: {
    tagline: string;
    madeInIndia: string;
    exploreHeading: string;
    contactHeading: string;
    appsAndTools: string;
    privacyPolicy: string;
    termsConditions: string;
    disclaimer: string;
    cookieNotice: string;
    developerCredit: string;
    copyright: string;
  };
  legal: {
    titleSuffix: string;
    lastUpdated: string;
    closeAria: string;
    tabs: Record<LegalDocType, string>;
    docs: Record<LegalDocType, { heading: string; paragraphs: string[] }>;
  };
  admin: {
    title: string;
    gateTitle: string;
    gateBody: string;
    cloudStatusLabel: string;
    cloudConfigured: string;
    cloudNotConfigured: string;
    openLocalManager: string;
    lock: string;
    localBanner: string;
    tabs: {
      feedback: string;
      apps: string;
      updates: string;
      settings: string;
    };
    stats: {
      totalApps: string;
      pendingFeedback: string;
      approvedFeedback: string;
      updatesCount: string;
    };
    approve: string;
    archive: string;
    delete: string;
    addApp: string;
    addUpdate: string;
    cancel: string;
    appNamePlaceholder: string;
    appUrlPlaceholder: string;
    appDescPlaceholder: string;
    updateTitlePlaceholder: string;
    updateSummaryPlaceholder: string;
    adsHeading: string;
    adsNote: string;
    adsEnabledLabel: string;
    domainHeading: string;
    domainNote: string;
  };
}
