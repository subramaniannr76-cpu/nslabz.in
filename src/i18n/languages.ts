import type { LanguageCode } from '../types';
import { BRAND_STANDARD } from '../config/brandStandard';

export interface LanguageOption {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  shortLabel: string;
  dir: 'ltr' | 'rtl';
}

/**
 * Official NS Labz.in 20-language selector order.
 * English is ALWAYS first and default; Malayalam is ALWAYS second.
 */
export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', nativeName: 'English', englishName: 'English', shortLabel: 'EN', dir: 'ltr' },
  { code: 'ml', nativeName: 'മലയാളം', englishName: 'Malayalam', shortLabel: 'ML', dir: 'ltr' },
  { code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi', shortLabel: 'HI', dir: 'ltr' },
  { code: 'ar', nativeName: 'العربية', englishName: 'Arabic', shortLabel: 'AR', dir: 'rtl' },
  { code: 'fr', nativeName: 'Français', englishName: 'French', shortLabel: 'FR', dir: 'ltr' },
  { code: 'es', nativeName: 'Español', englishName: 'Spanish', shortLabel: 'ES', dir: 'ltr' },
  { code: 'de', nativeName: 'Deutsch', englishName: 'German', shortLabel: 'DE', dir: 'ltr' },
  { code: 'zh', nativeName: '中文', englishName: 'Chinese', shortLabel: 'ZH', dir: 'ltr' },
  { code: 'ja', nativeName: '日本語', englishName: 'Japanese', shortLabel: 'JA', dir: 'ltr' },
  { code: 'pt', nativeName: 'Português', englishName: 'Portuguese', shortLabel: 'PT', dir: 'ltr' },
  { code: 'ru', nativeName: 'Русский', englishName: 'Russian', shortLabel: 'RU', dir: 'ltr' },
  { code: 'ta', nativeName: 'தமிழ்', englishName: 'Tamil', shortLabel: 'TA', dir: 'ltr' },
  { code: 'te', nativeName: 'తెలుగు', englishName: 'Telugu', shortLabel: 'TE', dir: 'ltr' },
  { code: 'kn', nativeName: 'ಕನ್ನಡ', englishName: 'Kannada', shortLabel: 'KN', dir: 'ltr' },
  { code: 'bn', nativeName: 'বাংলা', englishName: 'Bengali', shortLabel: 'BN', dir: 'ltr' },
  { code: 'id', nativeName: 'Bahasa Indonesia', englishName: 'Indonesian', shortLabel: 'ID', dir: 'ltr' },
  { code: 'ko', nativeName: '한국어', englishName: 'Korean', shortLabel: 'KO', dir: 'ltr' },
  { code: 'tr', nativeName: 'Türkçe', englishName: 'Turkish', shortLabel: 'TR', dir: 'ltr' },
  { code: 'vi', nativeName: 'Tiếng Việt', englishName: 'Vietnamese', shortLabel: 'VI', dir: 'ltr' },
  { code: 'th', nativeName: 'ไทย', englishName: 'Thai', shortLabel: 'TH', dir: 'ltr' },
];

export const DEFAULT_LANGUAGE: LanguageCode = BRAND_STANDARD.defaultLanguage;

export function getLanguageOption(code: LanguageCode): LanguageOption {
  return SUPPORTED_LANGUAGES.find((lang) => lang.code === code) ?? SUPPORTED_LANGUAGES[0];
}
