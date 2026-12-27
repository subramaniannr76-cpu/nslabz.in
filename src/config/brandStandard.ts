import type { LanguageCode } from '../types';

/**
 * Reusable official branding and multilingual standard for NS Labz.in
 * and future applications (WoodCut Pro, Room Planner, Timber Calculator, etc.).
 * Do not modify separate published application repositories from this config.
 */
export const BRAND_STANDARD = {
  brandName: 'NS Labz.in',
  developer: 'Subramanian NR',
  officialEmail: 'nslabz.india@gmail.com',
  tagline: 'Small Ideas. Meaningful Solutions. A Better Tomorrow.',
  origin: 'Made in India.',
  officialLogoPath: '/assets/aistudio/8fe0e9f3-32e0-4054-a780-62ae7c5417a0_cd27f335.jpg',
  theme: {
    navy: '#071426',
    navySurface: '#0C1F3A',
    gold: '#D4AF62',
    goldHover: '#E0C27D',
  },
  defaultLanguage: 'en' as LanguageCode,
  languageOrder: [
    'en',
    'ml',
    'hi',
    'ar',
    'fr',
    'es',
    'de',
    'zh',
    'ja',
    'pt',
    'ru',
    'ta',
    'te',
    'kn',
    'bn',
    'id',
    'ko',
    'tr',
    'vi',
    'th',
  ] as const satisfies readonly LanguageCode[],
  standardAppliesTo: ['WoodCut Pro', 'Room Planner', 'Timber Calculator'] as const,
} as const;
