import type { AppCategory, AppItem, BrandProfile, UpdateEntry } from '../types';
import { BRAND_STANDARD } from '../config/brandStandard';

export const BRAND_IMAGES = {
  heroWorkspace: '/src/assets/images/hero_engineering_workspace_1796914667934.jpg',
  aboutCraft: '/src/assets/images/about_precision_craft_1796914667848.jpg',
  woodcutPreview: '/src/assets/images/category_woodcut_preview_1796914668779.jpg',
  electronicsPreview: '/src/assets/images/category_electronics_preview_1796914669429.jpg',
} as const;

/**
 * Official NS Labz.in golden logo image displayed across the header, footer,
 * and admin preview with its original design, navy background, proportions,
 * and colours completely unchanged.
 */
export const OFFICIAL_EMBLEM_IMAGE_PATH: string | null = BRAND_STANDARD.officialLogoPath;

/**
 * Optional founder profile left blank intentionally so no names are invented.
 * Can be filled in here permanently or updated via the Admin Area preview.
 */
export const INITIAL_BRAND_PROFILE: BrandProfile = {
  founderName: '',
  founderNote: '',
};

export const INITIAL_CATEGORIES: AppCategory[] = [
  {
    id: 'woodcut-pro',
    slug: 'woodcut-pro',
    name: 'WoodCut Pro',
    description:
      'Dedicated woodworking calculator apps to plan plywood and board cuts accurately, account for saw blade thickness (kerf), and reduce material waste.',
    icon: 'saw',
    isChildFocused: false,
    featured: true,
    previewImage: BRAND_IMAGES.woodcutPreview,
    displayOrder: 1,
  },
  {
    id: 'woodworking-calculators',
    slug: 'woodworking-calculators',
    name: 'Woodworking & Wood Calculators',
    description:
      'Simple workshop calculators for wood volume (cubic feet and cubic meters), board-foot conversion, joinery measurements, and unit conversions.',
    icon: 'ruler',
    isChildFocused: false,
    displayOrder: 2,
  },
  {
    id: 'early-childhood',
    slug: 'early-childhood',
    name: 'Early Childhood Learning (Ages 1–5)',
    description:
      'Calm, simple learning apps that help toddlers and young children recognize colors, shapes, and basic sounds with parent guidance.',
    icon: 'blocks',
    isChildFocused: true,
    ageRange: '1–5',
    displayOrder: 3,
  },
  {
    id: 'kids-learning',
    slug: 'kids-learning',
    name: 'Kids Learning (Ages 5–10)',
    description:
      'Easy-to-follow practice apps that help school-age children build skills in math, reading, and logical thinking at their own pace.',
    icon: 'book',
    isChildFocused: true,
    ageRange: '5–10',
    displayOrder: 4,
  },
  {
    id: 'electronics-arduino',
    slug: 'electronics-arduino',
    name: 'Electronics & Arduino Projects',
    description:
      'Handy reference tools for Arduino board pinouts, resistor color codes, Ohm’s law, and everyday circuit calculations for students and makers.',
    icon: 'cpu',
    isChildFocused: false,
    previewImage: BRAND_IMAGES.electronicsPreview,
    displayOrder: 5,
  },
  {
    id: 'repair-troubleshooting',
    slug: 'repair-troubleshooting',
    name: 'Repair & Troubleshooting',
    description:
      'Clear step-by-step checklists to safely inspect common home appliances, tools, and devices and narrow down everyday faults.',
    icon: 'wrench',
    isChildFocused: false,
    displayOrder: 6,
  },
  {
    id: 'remote-utility',
    slug: 'remote-utility',
    name: 'Remote & Utility Applications',
    description:
      'Lightweight everyday tools such as unit converters, workshop timers, and practical utility apps built to save time and effort.',
    icon: 'sliders',
    isChildFocused: false,
    displayOrder: 7,
  },
  {
    id: 'other-useful',
    slug: 'other-useful',
    name: 'Other Useful Applications',
    description:
      'Helpful standalone apps designed for practical everyday needs that sit outside our main categories.',
    icon: 'grid',
    isChildFocused: false,
    displayOrder: 8,
  },
];

/**
 * Planned application catalog.
 * IMPORTANT: All initial entries are strictly marked "coming_soon" with empty
 * appUrl and downloadUrl so no unreleased app is presented as completed and no
 * fake download links are displayed.
 * To publish a tested monthly release, update status to "released" and supply a
 * verified https:// destination via this file or the connected database.
 */
export const INITIAL_APPS: AppItem[] = [
  {
    id: 'app-woodcut-pro',
    name: 'WoodCut Pro',
    categoryId: 'woodcut-pro',
    icon: 'saw',
    shortDescription:
      'Sheet-goods cut-list planner and blade-kerf optimizer tailored for plywood, MDF, and workshop panels.',
    fullDescription:
      'WoodCut Pro is designed to help woodworkers, cabinetmakers, and DIY builders plan accurate panel cuts while factoring in saw blade kerf, grain orientation, and reusable offcuts. Always verify measurements before cutting real timber.',
    version: '',
    releaseDate: '',
    status: 'released',
    features: [
      'Sheet dimension entry supporting millimeters, centimeters, and inches',
      'Configurable saw blade kerf allowance and edge trimming margin',
      'Optional wood-grain direction lock for veneer and plywood panels',
      'Clear waste percentage and leftover offcut summary',
      'Printable cut list layout planned for workshop benches',
    ],
    screenshots: [
      {
        id: 'shot-woodcut-1',
        imageUrl: BRAND_IMAGES.woodcutPreview,
        caption: 'Concept visual — application interface screenshots will appear after testing.',
        isConcept: true,
      },
    ],
    appUrl: 'https://woodcut-pro-wheat.vercel.app/',
    downloadUrl: '',
    platforms: ['Web', 'Android (Planned)'],
    isChildFocused: false,
    monetization: {
      model: 'freemium',
      adsEnabled: false,
      premiumEnabled: false,
      plannedNotes: 'Monetization disabled prior to stable release.',
    },
    updatedAt: '2027-01-05',
  },
  {
    id: 'app-room-planner',
    name: 'Room Planner by NS LABZ',
    categoryId: 'other-useful',
    icon: 'grid',
    shortDescription:
      'Plan room layouts, furniture placement, and space measurements cleanly in your browser.',
    fullDescription:
      'Room Planner by NS LABZ helps you map out room dimensions, organize furniture placement, and explore practical interior layouts directly in your browser. Verify physical measurements before purchasing furniture or making renovations.',
    version: '',
    releaseDate: '',
    status: 'released',
    features: [
      'Browser-based room layout planning',
      'Clear spatial organization for furniture and floor plans',
      'Practical reference for home and workspace setups',
    ],
    screenshots: [],
    appUrl: 'https://room-planner-by-ns-labz.ai.studio',
    downloadUrl: '',
    platforms: ['Web'],
    isChildFocused: false,
    monetization: {
      model: 'free',
      adsEnabled: false,
      premiumEnabled: false,
    },
    updatedAt: '2026-12-21',
  },
  {
    id: 'app-timber-volume',
    name: 'Timber & Board Calculator',
    categoryId: 'woodworking-calculators',
    icon: 'ruler',
    shortDescription:
      'Quick cubic feet, cubic meter, and board-foot estimator for lumber purchasing and rough sizing.',
    fullDescription:
      'A focused calculator for converting sawn timber dimensions into cubic feet (CFT), cubic meters (CBM), and board feet so workshop orders stay clear and consistent.',
    version: '',
    releaseDate: '',
    status: 'coming_soon',
    features: [
      'CFT, CBM, and board-foot conversion in one view',
      'Multi-piece tally list with running total',
      'Metric and imperial unit switching',
      'Offline-ready lightweight interface planned',
    ],
    screenshots: [],
    appUrl: '',
    downloadUrl: '',
    platforms: ['Web', 'Mobile (Planned)'],
    isChildFocused: false,
    monetization: {
      model: 'free',
      adsEnabled: false,
      premiumEnabled: false,
    },
    updatedAt: '2027-01-05',
  },
  {
    id: 'app-early-discovery',
    name: 'First Shapes & Colors',
    categoryId: 'early-childhood',
    icon: 'blocks',
    shortDescription:
      'Gentle, distraction-free recognition cards built for ages 1–5 with parent guidance and zero child tracking.',
    fullDescription:
      'Planned as a calm early-learning companion focusing on shapes, colors, and everyday sounds. Designed without intrusive prompts or direct personal data collection from children.',
    version: '',
    releaseDate: '',
    status: 'coming_soon',
    features: [
      'Large touch-friendly targets suited for toddlers',
      'Calm, high-contrast color palettes and simple prompts',
      'Parent-gated settings and feedback links',
      'No personal data collection directly from children',
    ],
    screenshots: [
      {
        id: 'shot-early-1',
        imageUrl: BRAND_IMAGES.aboutCraft,
        caption: 'Concept visual — classroom-friendly screens under design.',
        isConcept: true,
      },
    ],
    appUrl: '',
    downloadUrl: '',
    platforms: ['Web', 'Tablet (Planned)'],
    isChildFocused: true,
    monetization: {
      model: 'free',
      adsEnabled: false,
      premiumEnabled: false,
    },
    updatedAt: '2027-01-05',
  },
  {
    id: 'app-kids-math-steps',
    name: 'Step-by-Step Math Practice',
    categoryId: 'kids-learning',
    icon: 'book',
    shortDescription:
      'Self-paced arithmetic, multiplication tables, and logic exercises created for learners aged 5–10.',
    fullDescription:
      'Helps elementary learners build steady confidence with addition, subtraction, multiplication, division, and simple pattern questions at a calm pace overseen by parents or teachers.',
    version: '',
    releaseDate: '',
    status: 'coming_soon',
    features: [
      'Adjustable difficulty aligned with ages 5–10',
      'Clear hints focused on understanding instead of timers',
      'Progress saved locally on device without student accounts',
      'Parent-only feedback channel',
    ],
    screenshots: [],
    appUrl: '',
    downloadUrl: '',
    platforms: ['Web', 'Android (Planned)'],
    isChildFocused: true,
    monetization: {
      model: 'free',
      adsEnabled: false,
      premiumEnabled: false,
    },
    updatedAt: '2027-01-05',
  },
  {
    id: 'app-arduino-bench',
    name: 'Electronics & Arduino Helper',
    categoryId: 'electronics-arduino',
    icon: 'cpu',
    shortDescription:
      'Bench companion for resistor color bands, LED series resistors, Ohm’s law, and common board pinouts.',
    fullDescription:
      'Designed to cut down repetitive datasheet lookups during breadboarding and Arduino prototyping. Double-check voltage and current ratings before energizing any circuit.',
    version: '',
    releaseDate: '',
    status: 'coming_soon',
    features: [
      '4-band and 5-band resistor color-code decoder',
      'LED current-limiting resistor and power rating calculator',
      'Ohm’s law & voltage divider calculators',
      'Quick pinout notes for popular microcontroller boards',
    ],
    screenshots: [
      {
        id: 'shot-elec-1',
        imageUrl: BRAND_IMAGES.electronicsPreview,
        caption: 'Concept visual — workbench reference screens in planning.',
        isConcept: true,
      },
    ],
    appUrl: '',
    downloadUrl: '',
    platforms: ['Web', 'Android (Planned)'],
    isChildFocused: false,
    monetization: {
      model: 'free',
      adsEnabled: false,
      premiumEnabled: false,
    },
    updatedAt: '2027-01-05',
  },
  {
    id: 'app-repair-check',
    name: 'Repair Diagnostic Checklist',
    categoryId: 'repair-troubleshooting',
    icon: 'wrench',
    shortDescription:
      'Structured fault-isolation checklists and safety reminders for common household and workshop tools.',
    fullDescription:
      'Guides users through safe visual inspection and step-by-step troubleshooting notes so recurring issues can be recorded clearly before calling a qualified technician.',
    version: '',
    releaseDate: '',
    status: 'coming_soon',
    features: [
      'Safety-first pre-inspection checklist items',
      'Custom symptom log exportable for service visits',
      'Structured maintenance interval reminders (planned)',
    ],
    screenshots: [],
    appUrl: '',
    downloadUrl: '',
    platforms: ['Web'],
    isChildFocused: false,
    monetization: {
      model: 'free',
      adsEnabled: false,
      premiumEnabled: false,
    },
    updatedAt: '2027-01-05',
  },
  {
    id: 'app-utility-toolbox',
    name: 'Everyday Utility & Remote Suite',
    categoryId: 'remote-utility',
    icon: 'sliders',
    shortDescription:
      'Clean unit conversion, precision timer, and local utility tools with zero unnecessary permissions.',
    fullDescription:
      'A dependable set of lightweight daily helpers focused on fast load times, clear typography, and practical ergonomics on both mobile and desktop screens.',
    version: '',
    releaseDate: '',
    status: 'coming_soon',
    features: [
      'Length, weight, area, temperature, and volume conversions',
      'Workshop stopwatch and interval timer',
      'Lightweight browser-first design with offline goal',
    ],
    screenshots: [],
    appUrl: '',
    downloadUrl: '',
    platforms: ['Web'],
    isChildFocused: false,
    monetization: {
      model: 'free',
      adsEnabled: false,
      premiumEnabled: false,
    },
    updatedAt: '2027-01-05',
  },
];

/**
 * Initial updates are explicitly flagged isDemonstration: true so visitors can
 * always distinguish sample layout records from published announcements.
 */
export const INITIAL_UPDATES: UpdateEntry[] = [
  {
    id: 'upd-demo-1',
    type: 'announcement',
    title: 'Welcome to the official NS LABZ digital platform',
    summary:
      'This sample announcement illustrates where official company news, release milestones, and service notices will appear. Our roadmap targets approximately one tested application per month.',
    date: '2027-01-10',
    isDemonstration: true,
  },
  {
    id: 'upd-demo-2',
    type: 'new_release',
    title: 'WoodCut Pro enters structured design and calculation verification',
    summary:
      'Sample roadmap update: We are validating sheet cut-list math, kerf tolerances, and metric/imperial formatting ahead of our first public testing release.',
    date: '2027-01-06',
    relatedAppId: 'app-woodcut-pro',
    version: 'Planned',
    isDemonstration: true,
  },
  {
    id: 'upd-demo-3',
    type: 'new_feature',
    title: 'Ten-language interface with right-to-left Arabic layout',
    summary:
      'Sample platform note: Visitors can switch between Malayalam, English, Hindi, Arabic (RTL), French, Spanish, German, Chinese, Japanese, and Portuguese, with their preference remembered locally.',
    date: '2027-01-02',
    isDemonstration: true,
  },
];
