import type { HeroSlide, LanguageOption, AdConfig } from '../types/studio';

/**
 * Full-bleed HD Hero Carousel images (16:9). Category & App cards use crisp vector icons.
 * Old images a4_6c0dff1f.png, a12_74c7ab4f.png, and a11_b97f78d2.png are retained on disk as backups (unreferenced in HERO_SLIDES).
 */
export const OFFICIAL_ASSETS = {
  logo: '/assets/aistudio/1798693279975_a5005ba8.png',
  slide1Workspace: '/assets/aistudio/a1_1a73b12e.png',
  slide2WoodCutCnc: '/assets/aistudio/a2_5016cb70.png',
  slide3RoomPlanner: '/assets/aistudio/a3_c5fab62c.png',
  slide5ElectronicsGrid: '/assets/aistudio/a5_511b1dba.png',
  slideStemElectronics: '/assets/aistudio/a15_8b94dc77.png',
  slideScienceLab: '/assets/aistudio/a14_f3677fc7.png',
} as const;

export const SITE_CONFIG = {
  brandName: 'NS labz.in',
  domain: 'https://nslabz.in',
  email: 'nslabz.india@gmail.com',
  autoAdvanceMs: 5000,
  defaultLanguage: 'en' as const,
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    indexLabel: '01 / 06',
    image: OFFICIAL_ASSETS.slide2WoodCutCnc,
    alt: 'Woodworking CNC and plywood workshop representing WoodCut Pro',
    categoryId: 'woodcut-cnc',
  },
  {
    id: 'slide-2',
    indexLabel: '02 / 06',
    image: OFFICIAL_ASSETS.slideStemElectronics,
    alt: 'Two students learning Arduino electronics and STEM circuitry with a laptop',
    categoryId: 'kids-learning',
  },
  {
    id: 'slide-3',
    indexLabel: '03 / 06',
    image: OFFICIAL_ASSETS.slideScienceLab,
    alt: 'Two young students conducting a hands-on science lab experiment for Project 2027',
    categoryId: 'kids-learning',
  },
  {
    id: 'slide-4',
    indexLabel: '04 / 06',
    image: OFFICIAL_ASSETS.slide3RoomPlanner,
    alt: 'Modern wooden living room interior representing 3D Room Planner',
    categoryId: 'room-planner',
  },
  {
    id: 'slide-5',
    indexLabel: '05 / 06',
    image: OFFICIAL_ASSETS.slide5ElectronicsGrid,
    alt: 'Dark futuristic electronics and IC circuit grid representing smart systems',
    categoryId: 'smart-systems',
  },
  {
    id: 'slide-6',
    indexLabel: '06 / 06',
    image: OFFICIAL_ASSETS.slide1Workspace,
    alt: 'Dark studio desk with brass lamp and analytics laptop — everyday digital tools',
    categoryId: 'everyday-utility',
  },
];

/**
 * Responsive WebP variants for the 6 active hero slides (exact aspect ratio preserved).
 * Original PNGs in HERO_SLIDES remain untouched as safe <picture> fallbacks.
 */
export const HERO_SLIDE_MEDIA: Record<
  string,
  { srcSet: string; sizes: string; width: number; height: number }
> = {
  'slide-1': {
    srcSet:
      '/assets/aistudio/a2_5016cb70-opt-768w.webp 768w, /assets/aistudio/a2_5016cb70-opt-1024w.webp 1024w, /assets/aistudio/a2_5016cb70-opt-1344w.webp 1344w',
    sizes: '100vw',
    width: 1344,
    height: 756,
  },
  'slide-2': {
    srcSet:
      '/assets/aistudio/a15_8b94dc77-opt-768w.webp 768w, /assets/aistudio/a15_8b94dc77-opt-1024w.webp 1024w, /assets/aistudio/a15_8b94dc77-opt-1228w.webp 1228w',
    sizes: '100vw',
    width: 1228,
    height: 691,
  },
  'slide-3': {
    srcSet:
      '/assets/aistudio/a14_f3677fc7-opt-768w.webp 768w, /assets/aistudio/a14_f3677fc7-opt-1024w.webp 1024w, /assets/aistudio/a14_f3677fc7-opt-1228w.webp 1228w',
    sizes: '100vw',
    width: 1228,
    height: 691,
  },
  'slide-4': {
    srcSet:
      '/assets/aistudio/a3_c5fab62c-opt-768w.webp 768w, /assets/aistudio/a3_c5fab62c-opt-1024w.webp 1024w, /assets/aistudio/a3_c5fab62c-opt-1344w.webp 1344w',
    sizes: '100vw',
    width: 1344,
    height: 756,
  },
  'slide-5': {
    srcSet:
      '/assets/aistudio/a5_511b1dba-opt-768w.webp 768w, /assets/aistudio/a5_511b1dba-opt-1024w.webp 1024w, /assets/aistudio/a5_511b1dba-opt-1344w.webp 1344w',
    sizes: '100vw',
    width: 1344,
    height: 756,
  },
  'slide-6': {
    srcSet:
      '/assets/aistudio/a1_1a73b12e-opt-768w.webp 768w, /assets/aistudio/a1_1a73b12e-opt-1024w.webp 1024w, /assets/aistudio/a1_1a73b12e-opt-1245w.webp 1245w',
    sizes: '100vw',
    width: 1245,
    height: 700,
  },
};

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English', dir: 'ltr' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', dir: 'ltr' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', dir: 'ltr' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', dir: 'rtl' },
  { code: 'fr', name: 'French', nativeName: 'Français', dir: 'ltr' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', dir: 'ltr' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', dir: 'ltr' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', dir: 'ltr' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', dir: 'ltr' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', dir: 'ltr' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', dir: 'ltr' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', dir: 'ltr' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', dir: 'ltr' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', dir: 'ltr' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', dir: 'ltr' },
  { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia', dir: 'ltr' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', dir: 'ltr' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', dir: 'ltr' },
  { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt', dir: 'ltr' },
  { code: 'th', name: 'Thai', nativeName: 'ไทย', dir: 'ltr' },
];

export const DEFAULT_AD_CONFIG: AdConfig = {
  enabled: false,
  publisherId: '',
  slots: {
    belowApps: '',
    belowUpdates: '',
  },
};
