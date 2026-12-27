import type { LanguageCode, TranslationDictionary } from '../types';
import { getLanguageOption, SUPPORTED_LANGUAGES } from './languages';

export const VERIFIED_STORAGE_KEY = 'nslabz_lang_verified_v1';

export interface FlatEntry {
  path: string;
  value: string;
}

export type QualityIssueCode =
  | 'missing'
  | 'same_as_en'
  | 'email_mismatch'
  | 'number_mismatch'
  | 'length_anomaly'
  | 'script_warning';

export interface QualityEntryReport {
  path: string;
  section: string;
  english: string;
  malayalamRef: string;
  malayalamExplanation: string;
  baseValue: string;
  effectiveValue: string;
  isOverridden: boolean;
  isHumanVerified: boolean;
  isMissing: boolean;
  isSameAsEnglish: boolean;
  isAllowlistedEnglish: boolean;
  issues: QualityIssueCode[];
  issueMessages: string[];
}

export interface LanguageQualitySummary {
  code: LanguageCode;
  orderIndex: number;
  nativeName: string;
  englishName: string;
  dir: 'ltr' | 'rtl';
  totalKeys: number;
  translatedKeys: number;
  missingKeys: number;
  sameAsEnglishKeys: number;
  allowlistedEnglishKeys: number;
  issueKeys: number;
  overrideKeys: number;
  humanVerifiedKeys: number;
  completenessPct: number;
  humanVerifiedPct: number;
  entries: QualityEntryReport[];
}

/**
 * Values that are intentionally identical across languages (brand names,
 * developer identity, email addresses, short numeric markers, acronyms).
 */
const INTENTIONAL_ENGLISH_VALUES = new Set([
  'NS Labz.in',
  'NS LABZ',
  'NS LABZ · India',
  'WoodCut Pro',
  'Room Planner by NS LABZ',
  'Subramanian NR',
  'nslabz.india@gmail.com',
  'NS',
  'Web',
  'PENDING',
  'Status: PENDING',
  '1 / mo',
  '01',
  '02',
  '03',
  '01.',
  '02.',
  '03.',
  '04.',
]);

const INTENTIONAL_PATH_PATTERNS: RegExp[] = [
  /\.number$/,
  /^hero\.statCadenceValue$/,
  /^emblem\.reservedShort$/,
  /^meta\.siteTitle$/,
  /^categories\.items\.woodcut-pro\.name$/,
];

const SCRIPT_REGEX_BY_LANG: Partial<Record<LanguageCode, RegExp>> = {
  ml: /[\u0D00-\u0D7F]/,
  hi: /[\u0900-\u097F]/,
  ar: /[\u0600-\u06FF]/,
  ru: /[\u0400-\u04FF]/,
  ta: /[\u0B80-\u0BFF]/,
  te: /[\u0C00-\u0C7F]/,
  kn: /[\u0C80-\u0CFF]/,
  bn: /[\u0980-\u09FF]/,
  zh: /[\u4E00-\u9FFF]/,
  ja: /[\u3040-\u30FF\u4E00-\u9FFF]/,
  ko: /[\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F]/,
  th: /[\u0E00-\u0E7F]/,
};

const CJK_DENSE_LANGS = new Set<LanguageCode>(['zh', 'ja', 'ko']);

const CRITICAL_TOKENS = ['nslabz.india@gmail.com', '1–5', '5–10', '2027'];

export function flattenDictionary(obj: unknown, prefix = ''): FlatEntry[] {
  const out: FlatEntry[] = [];
  if (typeof obj === 'string') {
    out.push({ path: prefix, value: obj });
    return out;
  }
  if (Array.isArray(obj)) {
    obj.forEach((item, idx) => {
      const nextPath = prefix ? `${prefix}.${idx}` : String(idx);
      out.push(...flattenDictionary(item, nextPath));
    });
    return out;
  }
  if (obj && typeof obj === 'object') {
    for (const [key, val] of Object.entries(obj)) {
      const nextPath = prefix ? `${prefix}.${key}` : key;
      out.push(...flattenDictionary(val, nextPath));
    }
  }
  return out;
}

function getValueAtPath(obj: unknown, path: string): string {
  const parts = path.split('.');
  let current: unknown = obj;
  for (const part of parts) {
    if (current == null || typeof current !== 'object') return '';
    if (Array.isArray(current)) {
      const idx = Number(part);
      current = Number.isInteger(idx) ? current[idx] : undefined;
    } else {
      current = (current as Record<string, unknown>)[part];
    }
  }
  return typeof current === 'string' ? current : '';
}

function setValueAtPath(target: Record<string, unknown>, path: string, value: string): void {
  const parts = path.split('.');
  let current: unknown = target;
  for (let i = 0; i < parts.length - 1; i++) {
    const part = parts[i];
    if (Array.isArray(current)) {
      const idx = Number(part);
      current = current[idx];
    } else if (current && typeof current === 'object') {
      current = (current as Record<string, unknown>)[part];
    } else {
      return;
    }
  }
  const last = parts[parts.length - 1];
  if (Array.isArray(current)) {
    const idx = Number(last);
    if (Number.isInteger(idx) && idx >= 0 && idx < current.length) {
      current[idx] = value;
    }
  } else if (current && typeof current === 'object') {
    (current as Record<string, unknown>)[last] = value;
  }
}

function cloneJson<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function applyOverrides(
  baseDict: TranslationDictionary,
  overrides?: Record<string, string>
): TranslationDictionary {
  if (!overrides || Object.keys(overrides).length === 0) return baseDict;
  const cloned = cloneJson(baseDict) as unknown as Record<string, unknown>;
  for (const [path, val] of Object.entries(overrides)) {
    if (typeof val === 'string') {
      setValueAtPath(cloned, path, val);
    }
  }
  return cloned as unknown as TranslationDictionary;
}

export function isIntentionallyEnglish(value: string, path: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (INTENTIONAL_ENGLISH_VALUES.has(trimmed)) return true;
  if (/^\d+([.,/–-]\d+)*\.?$/.test(trimmed)) return true;
  if (INTENTIONAL_PATH_PATTERNS.some((re) => re.test(path))) return true;
  return false;
}

const SECTION_ML_EXPLANATIONS: Record<string, string> = {
  meta: 'വെബ്സൈറ്റിന്റെ പേര്, ടാഗ്‌ലൈൻ, ഉത്ഭവ രാജ്യം, പകർപ്പവകാശ വിവരങ്ങൾ.',
  nav: 'മുകളിലെ നാവിഗേഷൻ മെനു, ഭാഷാ തിരഞ്ഞെടുപ്പ്, മൊബൈൽ മെനു ബട്ടണുകൾ.',
  emblem: 'ഔദ്യോഗിക NS Labz.in സ്വർണ്ണ ലോഗോയുമായി ബന്ധപ്പെട്ട വിവരണ കുറിപ്പുകൾ.',
  hero: 'ഹോം പേജിലെ പ്രധാന ബാനർ വാചകങ്ങളും സ്ഥിതിവിവര ലേബലുകളും.',
  about: 'NS Labz.in പരിചയപ്പെടുത്തുന്ന വിഭാഗവും നാല് പ്രധാന തത്വങ്ങളും.',
  categories: 'ആപ്ലിക്കേഷൻ വിഭാഗങ്ങളുടെ പേരുകളും ചുരുങ്ങിയ വിവരണങ്ങളും.',
  apps: 'ആപ്പ് കാർഡുകൾ, ബട്ടണുകൾ, സ്റ്റാറ്റസ് ലേബലുകൾ, വിശദാംശങ്ങൾ എന്നിവയുടെ വാചകങ്ങൾ.',
  updates: 'പുതിയ റിലീസുകൾ, ബഗ് പരിഹാരങ്ങൾ, അറിയിപ്പുകൾ എന്നിവയുടെ ഫിൽട്ടറുകളും തലക്കെട്ടുകളും.',
  feedback: 'അഭിപ്രായങ്ങൾ, ബഗ് റിപ്പോർട്ടുകൾ, നിർദ്ദേശങ്ങൾ സമർപ്പിക്കുന്ന ഫോമിലെ വാചകങ്ങൾ.',
  contact: 'ബന്ധപ്പെടൽ വിഭാഗത്തിലെ ലേബലുകൾ, ഇമെയിൽ അറിയിപ്പ്, ഫോം ബട്ടണുകൾ.',
  legal: 'സ്വകാര്യതാ നയവും നിബന്ധനകളും പേജിലെ തലക്കെട്ടുകളും അറിയിപ്പുകളും.',
  footer: 'വെബ്സൈറ്റിന്റെ അടിഭാഗത്തെ (ഫൂട്ടർ) ലിങ്കുകളും തലക്കെട്ടുകളും.',
  admin: 'അഡ്മിൻ വിഭാഗത്തിലെ പ്രിവ്യൂ അറിയിപ്പുകളും പ്രധാന ലേബലുകളും.',
  roomPlannerModal: 'Room Planner by NS LABZ ആപ്പിന്റെ വിശദാംശ മോഡലിലെ വിവരണങ്ങളും ഘട്ടങ്ങളും.',
};

const KEY_ML_EXPLANATIONS: Record<string, string> = {
  'meta.siteTitle': 'വെബ്സൈറ്റിന്റെ ഔദ്യോഗിക ബ്രാൻഡ് പേര് (മാറ്റം വരുത്തേണ്ടതില്ല: NS Labz.in).',
  'meta.tagline': 'ബ്രാൻഡിന്റെ പ്രധാന ടാഗ്‌ലൈൻ.',
  'meta.madeInIndia': 'രാജ്യ സൂചന (“Made in India.”).',
  'meta.copyright': 'ഫൂട്ടറിൽ കാണിക്കുന്ന പകർപ്പവകാശ വാചകം.',
  'apps.openApp': 'പ്രസിദ്ധീകരിച്ച ആപ്പ് പുതിയ ടാബിൽ തുറക്കാനുള്ള ബട്ടൺ ലേബൽ.',
  'apps.comingSoon': 'ഇതുവരെ പുറത്തിറക്കാത്ത ആപ്പുകളുടെ സ്റ്റാറ്റസ് ലേബൽ.',
  'apps.released': 'പ്രസിദ്ധീകരിച്ച ആപ്പുകളുടെ സ്റ്റാറ്റസ് ലേബൽ.',
  'apps.shortDescriptions.app-room-planner': 'Room Planner ആപ്പ് കാർഡിൽ കാണിക്കുന്ന ചുരുങ്ങിയ വിവരണം.',
  'apps.shortDescriptions.app-woodcut-pro': 'WoodCut Pro ആപ്പ് കാർഡിൽ കാണിക്കുന്ന ചുരുങ്ങിയ വിവരണം.',
  'roomPlannerModal.aboutHeading': 'Room Planner വിശദാംശ മോഡലിലെ “About” തലക്കെട്ട്.',
  'roomPlannerModal.description': 'Room Planner ആപ്പിനെക്കുറിച്ചുള്ള പ്രധാന വിവരണ പാരഗ്രാഫ്.',
  'roomPlannerModal.featuresHeading': 'പ്രധാന സവിശേഷതകളുടെ (Key Features) തലക്കെട്ട്.',
  'roomPlannerModal.howToUseHeading': 'ഉപയോഗിക്കേണ്ട വിധം (How to Use) എന്ന തലക്കെട്ട്.',
  'feedback.guardianCheckbox': 'കുട്ടികളുടെ ആപ്പുകൾക്ക് രക്ഷിതാവിന്റെ സമ്മതം ഉറപ്പാക്കുന്ന ചെക്ക്‌ബോക്സ് വാചകം.',
  'contact.deliveryNoticeBody': 'ഇമെയിൽ ഡെലിവറി അറിയിപ്പ് — ഔദ്യോഗിക ഇമെയിൽ വിലാസം ഉൾപ്പെടെ.',
};

export function getMalayalamExplanation(path: string): string {
  if (KEY_ML_EXPLANATIONS[path]) return KEY_ML_EXPLANATIONS[path];
  if (path.startsWith('roomPlannerModal.features.')) {
    return 'Room Planner വിശദാംശ മോഡലിലെ പ്രധാന സവിശേഷതകളിലൊന്ന് (01–03).';
  }
  if (path.startsWith('roomPlannerModal.steps.')) {
    return 'Room Planner ഉപയോഗിക്കാനുള്ള ഘട്ടം-ഘട്ടമായ നിർദ്ദേശം (ഘട്ടം 1–3).';
  }
  if (path.startsWith('apps.shortDescriptions.')) {
    return 'ആപ്പ് കാർഡിൽ നേരിട്ട് കാണിക്കുന്ന ചുരുങ്ങിയ വിവരണം.';
  }
  if (path.startsWith('about.principles.')) {
    return 'About വിഭാഗത്തിലെ നാല് പ്രധാന തത്വങ്ങളിലൊന്ന്.';
  }
  if (path.startsWith('categories.items.')) {
    return 'ആപ്ലിക്കേഷൻ വിഭാഗത്തിന്റെ പേര് അല്ലെങ്കിൽ വിവരണം.';
  }
  const section = path.split('.')[0];
  return SECTION_ML_EXPLANATIONS[section] ?? 'വെബ്സൈറ്റിൽ കാണിക്കുന്ന ഭാഷാ വാചകം.';
}

export function loadVerifiedMap(): Partial<Record<LanguageCode, string[]>> {
  try {
    const raw = window.localStorage.getItem(VERIFIED_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object') {
      return parsed as Partial<Record<LanguageCode, string[]>>;
    }
  } catch {
    // Ignore storage read failures
  }
  return {};
}

export function saveVerifiedMap(map: Partial<Record<LanguageCode, string[]>>): void {
  try {
    window.localStorage.setItem(VERIFIED_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage write failures
  }
}

export function analyzeLanguageQuality(
  code: LanguageCode,
  enDict: TranslationDictionary,
  mlDict: TranslationDictionary,
  baseDict: TranslationDictionary,
  overrides?: Record<string, string>,
  verifiedPaths: string[] = []
): LanguageQualitySummary {
  const option = getLanguageOption(code);
  const orderIndex = SUPPORTED_LANGUAGES.findIndex((l) => l.code === code) + 1;
  const effectiveDict = applyOverrides(baseDict, overrides);
  const verifiedSet = new Set(verifiedPaths);
  const enEntries = flattenDictionary(enDict);
  const scriptRegex = SCRIPT_REGEX_BY_LANG[code];

  let translatedKeys = 0;
  let missingKeys = 0;
  let sameAsEnglishKeys = 0;
  let allowlistedEnglishKeys = 0;
  let issueKeys = 0;
  let overrideKeys = 0;
  let humanVerifiedKeys = 0;

  const entries: QualityEntryReport[] = enEntries.map(({ path, value: english }) => {
    const section = path.split('.')[0];
    const baseValue = getValueAtPath(baseDict, path);
    const effectiveValue = getValueAtPath(effectiveDict, path);
    const mlRef = getValueAtPath(mlDict, path);
    const isOverridden = Boolean(overrides && Object.prototype.hasOwnProperty.call(overrides, path));
    const isHumanVerified = code === 'en' || verifiedSet.has(path);

    if (isOverridden) overrideKeys++;
    if (isHumanVerified) humanVerifiedKeys++;

    const trimmed = effectiveValue.trim();
    const isMissing = trimmed.length === 0;
    const isAllowlistedEnglish = isIntentionallyEnglish(english, path);
    const isSameAsEnglish = code !== 'en' && !isMissing && trimmed === english.trim();

    const issues: QualityIssueCode[] = [];
    const issueMessages: string[] = [];

    if (isMissing) {
      missingKeys++;
      issues.push('missing');
      issueMessages.push('Missing translation (empty value).');
    } else {
      translatedKeys++;
      if (isSameAsEnglish) {
        if (isAllowlistedEnglish) {
          allowlistedEnglishKeys++;
        } else {
          sameAsEnglishKeys++;
          issues.push('same_as_en');
          issueMessages.push('Matches English source text — review whether it should be translated.');
        }
      }

      // Check critical tokens (official email & important ranges/years)
      for (const token of CRITICAL_TOKENS) {
        if (english.includes(token) && !trimmed.includes(token)) {
          if (token.includes('@')) {
            issues.push('email_mismatch');
            issueMessages.push(`Official email "${token}" is missing from translation.`);
          } else {
            // Allow localized digits for Indic/Arabic scripts by skipping harsh false positives for age ranges/years only if no ASCII digits remain
            const hasAsciiMatch = trimmed.includes(token);
            if (!hasAsciiMatch && !['ar', 'hi', 'bn', 'ta', 'te', 'kn', 'ml'].includes(code)) {
              issues.push('number_mismatch');
              issueMessages.push(`Reference value "${token}" not found in translation.`);
            }
          }
        }
      }

      // Length anomaly check (skip very short labels & allow denser CJK scripts)
      if (code !== 'en' && english.length >= 24 && !isAllowlistedEnglish) {
        const ratio = trimmed.length / english.length;
        const minRatio = CJK_DENSE_LANGS.has(code) ? 0.14 : 0.28;
        const maxRatio = 3.2;
        if (ratio < minRatio || ratio > maxRatio) {
          issues.push('length_anomaly');
          issueMessages.push(
            `Unusual length ratio (${ratio.toFixed(2)}× vs English) — verify nothing was truncated or duplicated.`
          );
        }
      }

      // Script check for non-Latin languages on longer non-allowlisted strings
      if (scriptRegex && !isAllowlistedEnglish && !isSameAsEnglish && english.length >= 8) {
        if (!scriptRegex.test(trimmed)) {
          issues.push('script_warning');
          issueMessages.push(
            `No native ${option.englishName} script characters detected in this string.`
          );
        }
      }
    }

    if (issues.length > 0) issueKeys++;

    return {
      path,
      section,
      english,
      malayalamRef: mlRef,
      malayalamExplanation: getMalayalamExplanation(path),
      baseValue,
      effectiveValue,
      isOverridden,
      isHumanVerified,
      isMissing,
      isSameAsEnglish,
      isAllowlistedEnglish,
      issues,
      issueMessages,
    };
  });

  const totalKeys = enEntries.length || 1;
  return {
    code,
    orderIndex,
    nativeName: option.nativeName,
    englishName: option.englishName,
    dir: option.dir,
    totalKeys: enEntries.length,
    translatedKeys,
    missingKeys,
    sameAsEnglishKeys,
    allowlistedEnglishKeys,
    issueKeys,
    overrideKeys,
    humanVerifiedKeys,
    completenessPct: Math.round((translatedKeys / totalKeys) * 100),
    humanVerifiedPct: Math.round((humanVerifiedKeys / totalKeys) * 100),
    entries,
  };
}

export function buildQualityReport(summaries: LanguageQualitySummary[]) {
  return {
    brand: 'NS Labz.in',
    generatedAt: new Date().toISOString(),
    disclaimer:
      'Automated checks measure key completeness, empty strings, identical-to-English strings, critical tokens, length ratios, and script presence. Automated checks do NOT replace native-speaker human verification of tone, grammar, or cultural accuracy.',
    totalLanguages: summaries.length,
    languages: summaries.map((s) => ({
      order: s.orderIndex,
      code: s.code,
      englishName: s.englishName,
      nativeName: s.nativeName,
      direction: s.dir,
      automatedChecks: {
        totalKeys: s.totalKeys,
        translatedKeys: s.translatedKeys,
        missingKeys: s.missingKeys,
        completenessPct: s.completenessPct,
        sameAsEnglishFlagged: s.sameAsEnglishKeys,
        allowlistedEnglishKept: s.allowlistedEnglishKeys,
        flaggedIssueKeys: s.issueKeys,
        adminOverridesApplied: s.overrideKeys,
      },
      humanVerification: {
        humanVerifiedKeys: s.humanVerifiedKeys,
        humanVerifiedPct: s.humanVerifiedPct,
        status:
          s.code === 'en'
            ? 'source_language'
            : s.humanVerifiedKeys === s.totalKeys
              ? 'fully_human_verified'
              : s.humanVerifiedKeys > 0
                ? 'partially_human_verified'
                : 'awaiting_native_review',
      },
      flaggedItems: s.entries
        .filter((e) => e.issues.length > 0)
        .map((e) => ({
          path: e.path,
          issues: e.issues,
          messages: e.issueMessages,
          english: e.english,
          currentTranslation: e.effectiveValue,
        })),
    })),
  };
}
