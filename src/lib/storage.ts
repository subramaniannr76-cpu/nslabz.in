import { DEFAULT_AD_CONFIG, SUPPORTED_LANGUAGES } from '../config/site';
import { INITIAL_APPS, INITIAL_FEEDBACK, INITIAL_UPDATES } from '../data/initialData';
import type { AdConfig, AppItem, FeedbackItem, LanguageCode, UpdateItem } from '../types/studio';

const VALID_LANG_CODES = new Set<string>(SUPPORTED_LANGUAGES.map((l) => l.code));

const STORAGE_KEYS = {
  apps: 'nslabz_apps_v1',
  updates: 'nslabz_updates_v1',
  feedback: 'nslabz_feedback_v2',
  ads: 'nslabz_ads_v1',
  lang: 'nslabz_lang_v1',
} as const;

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export const StudioStore = {
  getApps: (): AppItem[] => readJson<AppItem[]>(STORAGE_KEYS.apps, INITIAL_APPS),
  saveApps: (apps: AppItem[]): void => writeJson(STORAGE_KEYS.apps, apps),

  getUpdates: (): UpdateItem[] => readJson<UpdateItem[]>(STORAGE_KEYS.updates, INITIAL_UPDATES),
  saveUpdates: (updates: UpdateItem[]): void => writeJson(STORAGE_KEYS.updates, updates),

  getFeedback: (): FeedbackItem[] => readJson<FeedbackItem[]>(STORAGE_KEYS.feedback, INITIAL_FEEDBACK),
  saveFeedback: (items: FeedbackItem[]): void => writeJson(STORAGE_KEYS.feedback, items),

  getAdConfig: (): AdConfig => readJson<AdConfig>(STORAGE_KEYS.ads, DEFAULT_AD_CONFIG),
  saveAdConfig: (config: AdConfig): void => writeJson(STORAGE_KEYS.ads, config),

  getLanguage: (): LanguageCode => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEYS.lang);
      if (stored && VALID_LANG_CODES.has(stored)) {
        return stored as LanguageCode;
      }
      return 'en';
    } catch {
      return 'en';
    }
  },
  saveLanguage: (lang: LanguageCode): void => {
    try {
      if (VALID_LANG_CODES.has(lang)) {
        window.localStorage.setItem(STORAGE_KEYS.lang, lang);
      }
    } catch {
      // Ignore storage error
    }
  },
};
