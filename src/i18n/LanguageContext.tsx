import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { LanguageCode, TranslationDictionary } from '../types';
import { DEFAULT_LANGUAGE, getLanguageOption, SUPPORTED_LANGUAGES } from './languages';
import { applyOverrides } from './quality';
import { en } from './locales/en';
import { ml, hi, ar } from './locales/ml_hi_ar';
import { fr, es, de } from './locales/fr_es_de';
import { zh, ja, pt } from './locales/zh_ja_pt';
import { ru, ta } from './locales/ru_ta';
import { te, kn } from './locales/te_kn';
import { bn, id } from './locales/bn_id';
import { ko, tr } from './locales/ko_tr';
import { vi, th } from './locales/vi_th';

const STORAGE_KEY = 'nslabz_language';
export const OVERRIDES_STORAGE_KEY = 'nslabz_lang_overrides_v1';

export type LanguageOverridesMap = Partial<Record<LanguageCode, Record<string, string>>>;

export const BASE_DICTIONARIES: Record<LanguageCode, TranslationDictionary> = {
  en,
  ml,
  hi,
  ar,
  fr,
  es,
  de,
  zh,
  ja,
  pt,
  ru,
  ta,
  te,
  kn,
  bn,
  id,
  ko,
  tr,
  vi,
  th,
};

interface LanguageContextValue {
  language: LanguageCode;
  dir: 'ltr' | 'rtl';
  setLanguage: (code: LanguageCode) => void;
  t: TranslationDictionary;
  overrides: LanguageOverridesMap;
  setTranslationOverride: (code: LanguageCode, keyPath: string, value: string) => void;
  clearTranslationOverride: (code: LanguageCode, keyPath: string) => void;
  resetLanguageOverrides: (code: LanguageCode) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function loadInitialLanguage(): LanguageCode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY) as LanguageCode | null;
    if (saved && SUPPORTED_LANGUAGES.some((item) => item.code === saved)) {
      return saved;
    }
  } catch {
    // Storage unavailable (private context)
  }
  return DEFAULT_LANGUAGE;
}

function loadInitialOverrides(): LanguageOverridesMap {
  try {
    const raw = window.localStorage.getItem(OVERRIDES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object') {
      return parsed as LanguageOverridesMap;
    }
  } catch {
    // Storage unavailable or invalid JSON
  }
  return {};
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<LanguageCode>(loadInitialLanguage);
  const [overrides, setOverrides] = useState<LanguageOverridesMap>(loadInitialOverrides);
  const option = useMemo(() => getLanguageOption(language), [language]);

  useEffect(() => {
    document.documentElement.lang = option.code;
    document.documentElement.dir = option.dir;
    try {
      window.localStorage.setItem(STORAGE_KEY, option.code);
    } catch {
      // Ignore storage quota or security restrictions
    }
  }, [option]);

  useEffect(() => {
    try {
      window.localStorage.setItem(OVERRIDES_STORAGE_KEY, JSON.stringify(overrides));
    } catch {
      // Ignore storage quota or security restrictions
    }
  }, [overrides]);

  const setLanguage = useCallback((code: LanguageCode) => {
    setLanguageState(code);
  }, []);

  const setTranslationOverride = useCallback((code: LanguageCode, keyPath: string, value: string) => {
    setOverrides((prev) => ({
      ...prev,
      [code]: {
        ...(prev[code] ?? {}),
        [keyPath]: value,
      },
    }));
  }, []);

  const clearTranslationOverride = useCallback((code: LanguageCode, keyPath: string) => {
    setOverrides((prev) => {
      const langMap = prev[code];
      if (!langMap || !(keyPath in langMap)) return prev;
      const nextLangMap = { ...langMap };
      delete nextLangMap[keyPath];
      const next = { ...prev };
      if (Object.keys(nextLangMap).length === 0) {
        delete next[code];
      } else {
        next[code] = nextLangMap;
      }
      return next;
    });
  }, []);

  const resetLanguageOverrides = useCallback((code: LanguageCode) => {
    setOverrides((prev) => {
      if (!(code in prev)) return prev;
      const next = { ...prev };
      delete next[code];
      return next;
    });
  }, []);

  const activeDictionary = useMemo(
    () => applyOverrides(BASE_DICTIONARIES[language], overrides[language]),
    [language, overrides]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      dir: option.dir,
      setLanguage,
      t: activeDictionary,
      overrides,
      setTranslationOverride,
      clearTranslationOverride,
      resetLanguageOverrides,
    }),
    [
      language,
      option.dir,
      setLanguage,
      activeDictionary,
      overrides,
      setTranslationOverride,
      clearTranslationOverride,
      resetLanguageOverrides,
    ]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
