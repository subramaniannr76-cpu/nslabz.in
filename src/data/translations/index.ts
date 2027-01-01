import type { DeepPartial, LanguageCode, StudioTranslations } from '../../types/studio';
import { en } from './en';
import { hi } from './hi';
import { ml } from './ml';
import { ar } from './ar';
import { ta, te, kn, bn } from './indian';
import { fr, es, de, pt, ru, tr } from './european';
import { zh, ja, ko, id, vi, th } from './asian';

const PARTIALS: Record<LanguageCode, DeepPartial<StudioTranslations>> = {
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

function mergeObj<T extends object>(base: T, override?: DeepPartial<T>): T {
  if (!override) return base;
  return { ...base, ...override } as T;
}

export function getTranslations(lang: LanguageCode): StudioTranslations {
  if (lang === 'en') return en;
  const p = PARTIALS[lang] || {};
  return {
    nav: mergeObj(en.nav, p.nav),
    hero: {
      ...mergeObj(en.hero, p.hero),
      slideAlts: mergeObj(en.hero.slideAlts, p.hero?.slideAlts),
    },
    categories: {
      ...mergeObj(en.categories, p.categories),
      items: {
        'kids-learning': mergeObj(en.categories.items['kids-learning'], p.categories?.items?.['kids-learning']),
        'everyday-utility': mergeObj(en.categories.items['everyday-utility'], p.categories?.items?.['everyday-utility']),
        'room-planner': mergeObj(en.categories.items['room-planner'], p.categories?.items?.['room-planner']),
        'woodcut-cnc': mergeObj(en.categories.items['woodcut-cnc'], p.categories?.items?.['woodcut-cnc']),
        'smart-systems': mergeObj(en.categories.items['smart-systems'], p.categories?.items?.['smart-systems']),
      },
    },
    apps: {
      ...mergeObj(en.apps, p.apps),
      statuses: mergeObj(en.apps.statuses, p.apps?.statuses),
      catalog: {
        'woodcut-pro-cnc': mergeObj(en.apps.catalog['woodcut-pro-cnc'], p.apps?.catalog?.['woodcut-pro-cnc']),
        'room-planner-3d': mergeObj(en.apps.catalog['room-planner-3d'], p.apps?.catalog?.['room-planner-3d']),
        'kids-math-shapes': mergeObj(en.apps.catalog['kids-math-shapes'], p.apps?.catalog?.['kids-math-shapes']),
        'early-play-blocks': mergeObj(en.apps.catalog['early-play-blocks'], p.apps?.catalog?.['early-play-blocks']),
        'electronics-utility-hub': mergeObj(en.apps.catalog['electronics-utility-hub'], p.apps?.catalog?.['electronics-utility-hub']),
      },
    },
    updates: {
      ...mergeObj(en.updates, p.updates),
      types: mergeObj(en.updates.types, p.updates?.types),
      items: {
        'upd-1': mergeObj(en.updates.items['upd-1'], p.updates?.items?.['upd-1']),
        'upd-2': mergeObj(en.updates.items['upd-2'], p.updates?.items?.['upd-2']),
        'upd-3': mergeObj(en.updates.items['upd-3'], p.updates?.items?.['upd-3']),
      },
    },
    feedback: {
      ...mergeObj(en.feedback, p.feedback),
      types: mergeObj(en.feedback.types, p.feedback?.types),
    },
    contact: mergeObj(en.contact, p.contact),
    footer: mergeObj(en.footer, p.footer),
    legal: {
      ...mergeObj(en.legal, p.legal),
      tabs: mergeObj(en.legal.tabs, p.legal?.tabs),
      docs: {
        privacy: mergeObj(en.legal.docs.privacy, p.legal?.docs?.privacy),
        terms: mergeObj(en.legal.docs.terms, p.legal?.docs?.terms),
        disclaimer: mergeObj(en.legal.docs.disclaimer, p.legal?.docs?.disclaimer),
        cookies: mergeObj(en.legal.docs.cookies, p.legal?.docs?.cookies),
      },
    },
    admin: {
      ...mergeObj(en.admin, p.admin),
      tabs: mergeObj(en.admin.tabs, p.admin?.tabs),
      stats: mergeObj(en.admin.stats, p.admin?.stats),
    },
  };
}
