import type { AppItem, CategoryItem, FeedbackItem, UpdateItem } from '../types/studio';

/**
 * Categories use minimalist dark-themed vector icons (zero duplicated hero photos).
 */
export const STUDIO_CATEGORIES: CategoryItem[] = [
  { id: 'kids-learning', accent: 'teal' },
  { id: 'everyday-utility', accent: 'teal' },
  { id: 'room-planner', accent: 'gold' },
  { id: 'woodcut-cnc', accent: 'gold' },
  { id: 'smart-systems', accent: 'teal' },
];

/**
 * Built-in catalog titles & descriptions resolve dynamically from `t.apps.catalog[app.id]`
 * so switching any of the 20 languages translates every card immediately.
 */
export const INITIAL_APPS: AppItem[] = [
  {
    id: 'woodcut-pro-cnc',
    name: 'WoodCut Pro & CNC',
    description:
      'Optimize plywood and timber cutting layouts, reduce sheet waste, and plan practical CNC cuts for modern workshops.',
    categoryId: 'woodcut-cnc',
    url: 'https://woodcut-pro-wheat.vercel.app',
    status: 'live',
    version: '1.0',
    iconKey: 'woodcut',
    createdAt: '2026-10-12',
    updatedAt: '2026-12-30',
  },
  {
    id: 'room-planner-3d',
    name: '3D Room Planner',
    description:
      'Plan, measure, and visualize living rooms, kitchens, and modular furniture layouts with safe practical spacing.',
    categoryId: 'room-planner',
    url: 'https://nslabz.in/#apps',
    status: 'beta',
    version: '0.9',
    iconKey: 'room',
    createdAt: '2026-11-01',
    updatedAt: '2026-12-30',
  },
  {
    id: 'kids-math-shapes',
    name: 'Kids Math & Shapes',
    description:
      'Interactive shapes, color matching, counting puzzles, and calm playful digital practice for young learners.',
    categoryId: 'kids-learning',
    url: 'https://nslabz.in/#apps',
    status: 'in_development',
    version: '0.5',
    iconKey: 'kids',
    createdAt: '2026-11-18',
    updatedAt: '2026-12-30',
  },
  {
    id: 'early-play-blocks',
    name: 'Family Learning Kit',
    description:
      'Guided building-block activities and early learning prompts designed for parents, siblings, and toddlers together.',
    categoryId: 'everyday-utility',
    url: 'https://nslabz.in/#apps',
    status: 'planned',
    version: '0.2',
    iconKey: 'family',
    createdAt: '2026-12-01',
    updatedAt: '2026-12-30',
  },
  {
    id: 'electronics-utility-hub',
    name: 'Electronics & Utility Hub',
    description:
      'Focused calculators, circuit helpers, and modular digital utilities engineered for everyday problem solving.',
    categoryId: 'smart-systems',
    url: 'https://nslabz.in/#apps',
    status: 'beta',
    version: '0.8',
    iconKey: 'electronics',
    createdAt: '2026-12-05',
    updatedAt: '2026-12-30',
  },
];

/**
 * Built-in updates resolve dynamically from `t.updates.items[item.id]`.
 */
export const INITIAL_UPDATES: UpdateItem[] = [
  {
    id: 'upd-1',
    title: 'Clean icon-based cards and HD hero showcase updated',
    summary:
      'Kept all five realistic scenes exclusively in the top HD hero slider while upgrading category and app cards to crisp vector icons.',
    date: '2026-12-30',
    category: 'platform',
  },
  {
    id: 'upd-2',
    title: 'Security hardening & full 20-language translation completed',
    summary:
      'Added strict XSS input sanitization, Content Security Policy headers, safe external links, hidden admin routing, and complete UI localization.',
    date: '2026-12-30',
    category: 'release',
  },
  {
    id: 'upd-3',
    title: 'Prepared for production deployment at https://nslabz.in',
    summary:
      'Configured dark-mode default theme, responsive layout, legal compliance pages, and Arabic right-to-left support.',
    date: '2026-12-28',
    category: 'roadmap',
  },
];

/**
 * No sample/mock comments are shown as real visitor feedback.
 * Verified visitor feedback should load from Firestore once Firebase is connected.
 */
export const INITIAL_FEEDBACK: FeedbackItem[] = [];
