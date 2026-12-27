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

export type RouteView = 'main' | 'privacy' | 'terms' | 'admin';

export type AppStatus = 'coming_soon' | 'in_testing' | 'released';

export type MonetizationModel = 'free' | 'freemium' | 'premium' | 'ad_supported';

export type CategoryIconKey =
  | 'saw'
  | 'ruler'
  | 'blocks'
  | 'book'
  | 'cpu'
  | 'wrench'
  | 'sliders'
  | 'grid';

export type UpdateCategory =
  | 'new_release'
  | 'new_feature'
  | 'bug_fix'
  | 'version_update'
  | 'announcement';

export type FeedbackType = 'review' | 'bug' | 'suggestion' | 'general';

export type FeedbackStatus = 'pending' | 'approved' | 'rejected' | 'resolved' | 'planned';

export type BugSeverity = 'low' | 'medium' | 'high';

export interface AppCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: CategoryIconKey;
  isChildFocused: boolean;
  ageRange?: string;
  featured?: boolean;
  previewImage?: string;
  displayOrder: number;
}

export interface AppScreenshot {
  id: string;
  imageUrl?: string;
  caption: string;
  isConcept?: boolean;
}

/**
 * Prepared monetization schema for future releases.
 * No advertisements or checkout controls are rendered while enabled is false.
 */
export interface MonetizationConfig {
  model: MonetizationModel;
  adsEnabled: boolean;
  premiumEnabled: boolean;
  plannedNotes?: string;
}

export interface AppItem {
  id: string;
  name: string;
  categoryId: string;
  icon: CategoryIconKey;
  shortDescription: string;
  fullDescription: string;
  version: string;
  releaseDate: string; // ISO date string or '' when TBA
  status: AppStatus;
  features: string[];
  screenshots: AppScreenshot[];
  appUrl: string; // Real https:// destination only when released
  downloadUrl: string; // Real https:// download/store link only when released
  platforms: string[];
  isChildFocused: boolean;
  monetization: MonetizationConfig;
  updatedAt: string;
}

export interface UpdateEntry {
  id: string;
  type: UpdateCategory;
  title: string;
  summary: string;
  date: string;
  relatedAppId?: string;
  version?: string;
  isDemonstration: boolean;
}

export interface FeedbackItem {
  id: string;
  type: FeedbackType;
  status: FeedbackStatus;
  createdAt: string;
  appId?: string;
  categoryId?: string;
  isChildFocused: boolean;
  guardianConfirmed: boolean;
  authorName: string;
  authorEmail?: string;
  rating?: number;
  title: string;
  message: string;
  appVersion?: string;
  deviceInfo?: string;
  severity?: BugSeverity;
  stepsToReproduce?: string;
  adminNote?: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  status: 'recorded_locally' | 'reviewed';
}

export interface CategoryTranslation {
  name: string;
  description: string;
}

export interface BrandProfile {
  founderName: string;
  founderNote: string;
}

export interface TranslationDictionary {
  meta: {
    siteTitle: string;
    tagline: string;
    madeInIndia: string;
    copyright: string;
  };
  nav: {
    home: string;
    about: string;
    apps: string;
    categories: string;
    updates: string;
    feedback: string;
    contact: string;
    privacy: string;
    terms: string;
    admin: string;
    menuOpen: string;
    menuClose: string;
    languageLabel: string;
    backToSite: string;
  };
  emblem: {
    reservedTitle: string;
    reservedShort: string;
    reservedHint: string;
  };
  hero: {
    kicker: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    statCategoriesLabel: string;
    statCategoriesDetail: string;
    statLanguagesLabel: string;
    statLanguagesDetail: string;
    statCadenceValue: string;
    statCadenceLabel: string;
    statCadenceDetail: string;
    statModerationLabel: string;
    statModerationDetail: string;
  };
  about: {
    kicker: string;
    heading: string;
    lead: string;
    body: string;
    imageAlt: string;
    taglineLabel: string;
    founderLabel: string;
    founderPlaceholder: string;
    principles: Array<{
      number: string;
      title: string;
      description: string;
    }>;
  };
  categories: {
    kicker: string;
    heading: string;
    subtitle: string;
    exploreBtn: string;
    childSafeNote: string;
    plannedLabel: string;
    releasedSingular: string;
    releasedPlural: string;
    items: Record<string, CategoryTranslation>;
  };
  apps: {
    kicker: string;
    heading: string;
    subtitle: string;
    honestyNotice: string;
    allCategories: string;
    searchPlaceholder: string;
    noResults: string;
    clearFilters: string;
    viewDetails: string;
    comingSoon: string;
    comingSoonBtn: string;
    inTesting: string;
    released: string;
    openApp: string;
    downloadApp: string;
    versionLabel: string;
    releaseDateLabel: string;
    statusLabel: string;
    categoryLabel: string;
    platformsLabel: string;
    featuresHeading: string;
    screenshotsHeading: string;
    conceptLabel: string;
    noScreenshots: string;
    tba: string;
    plannedVersion: string;
    suggestFeature: string;
    reportIssue: string;
    writeReview: string;
    reviewsHeading: string;
    noApprovedReviews: string;
    closeModal: string;
    childFocusedNotice: string;
    shortDescriptions: Record<string, string>;
  };
  updates: {
    kicker: string;
    heading: string;
    subtitle: string;
    demoBanner: string;
    demoTag: string;
    emptyState: string;
    filters: {
      all: string;
      new_release: string;
      new_feature: string;
      bug_fix: string;
      version_update: string;
      announcement: string;
    };
  };
  feedback: {
    kicker: string;
    heading: string;
    subtitle: string;
    moderationNotice: string;
    tabs: {
      review: string;
      bug: string;
      suggestion: string;
      general: string;
    };
    fields: {
      selectApp: string;
      selectAppPlaceholder: string;
      selectCategory: string;
      generalOption: string;
      rating: string;
      name: string;
      guardianName: string;
      email: string;
      emailOptional: string;
      emailGuardianOptional: string;
      title: string;
      reviewMessage: string;
      bugMessage: string;
      stepsToReproduce: string;
      deviceInfo: string;
      appVersion: string;
      severity: string;
      severityLow: string;
      severityMedium: string;
      severityHigh: string;
      suggestionTitle: string;
      suggestionMessage: string;
      generalTopic: string;
      generalMessage: string;
    };
    childPrivacyHeading: string;
    childPrivacyBody: string;
    guardianCheckbox: string;
    submitBtn: string;
    statusPendingLabel: string;
    confirmHeading: string;
    confirmBody: string;
    confirmRef: string;
    confirmStorageNote: string;
    submitAnother: string;
    errors: {
      required: string;
      invalidEmail: string;
      ratingRequired: string;
      guardianRequired: string;
      minLength: string;
    };
    publishedHeading: string;
    publishedEmpty: string;
    starsOutOfFive: string;
  };
  contact: {
    kicker: string;
    heading: string;
    subtitle: string;
    emailLabel: string;
    copyEmail: string;
    copied: string;
    locationLabel: string;
    locationValue: string;
    deliveryNoticeTitle: string;
    deliveryNoticeBody: string;
    formName: string;
    formEmail: string;
    formSubject: string;
    formMessage: string;
    sendBtn: string;
    confirmHeading: string;
    confirmBody: string;
    confirmRef: string;
    openEmailClient: string;
    sendAnother: string;
  };
  legal: {
    privacyTitle: string;
    privacyUpdated: string;
    termsTitle: string;
    termsUpdated: string;
    englishNotice: string;
  };
  footer: {
    navigationHeading: string;
    legalHeading: string;
    emailHeading: string;
    adminLink: string;
    backToTop: string;
  };
  admin: {
    title: string;
    subtitle: string;
    notConfiguredTitle: string;
    notConfiguredBody: string;
    authorizedEmailLabel: string;
    providerSignInBtn: string;
    openPreviewBtn: string;
    previewBanner: string;
    exitPreviewBtn: string;
  };
  roomPlannerModal: RoomPlannerModalTranslation;
}

export interface RoomPlannerModalTranslation {
  aboutHeading: string;
  description: string;
  platformWeb: string;
  previewHeading: string;
  previewAlt: string;
  previewCaption: string;
  featuresHeading: string;
  features: Array<{
    number: string;
    title: string;
    description: string;
  }>;
  howToUseHeading: string;
  steps: Array<{
    label: string;
    title: string;
    description: string;
  }>;
}

