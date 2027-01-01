import type { StudioTranslations } from '../../types/studio';

export const en: StudioTranslations = {
  nav: {
    home: 'Home',
    categories: 'Categories',
    apps: 'Apps',
    updates: 'Updates',
    feedback: 'Feedback',
    contact: 'Contact',
    language: 'Language',
    menu: 'Menu',
    close: 'Close',
  },
  hero: {
    headline: 'Small Ideas. Meaningful Solutions.',
    headlineAccent: 'A Better Tomorrow.',
    subheadline:
      'NS labz.in builds practical digital applications that simplify everyday work, empower workshops and classrooms, and stay reliable across devices and languages.',
    exploreApps: 'Explore Apps',
    browseCategories: 'Browse Categories',
    previousSlide: 'Previous slide',
    nextSlide: 'Next slide',
    pauseAuto: 'Pause slideshow',
    playAuto: 'Play slideshow',
    slideLabel: 'Slide',
    slideAlts: {
      'everyday-utility': 'Dark studio desk with brass lamp and analytics laptop representing everyday digital tools',
      'kids-learning': 'Girls and toddler learning together with colorful wooden building blocks',
      'room-planner': 'Modern wooden living room interior representing 3D Room Planner',
      'woodcut-cnc': 'Woodworking CNC and plywood workshop representing WoodCut Pro',
      'smart-systems': 'Dark futuristic electronics and smart tech grid representing smart systems',
    },
  },
  categories: {
    eyebrow: 'Categories',
    title: 'Explore solutions by domain',
    description: 'Select any category to filter matching applications and upcoming releases.',
    viewApps: 'View apps',
    toolSingular: 'Tool',
    toolPlural: 'Tools',
    items: {
      'kids-learning': {
        name: 'Kids Learning',
        desc: 'Interactive educational tools, shapes, colors, and playful math apps for young minds.',
      },
      'everyday-utility': {
        name: 'Everyday Utility',
        desc: 'Family learning kits, home checklists, and quick practical problem solvers.',
      },
      'room-planner': {
        name: '3D Room Planner',
        desc: 'Interactive floor planning, furniture layout visualization, and modular space design.',
      },
      'woodcut-cnc': {
        name: 'WoodCut Pro & CNC',
        desc: 'Sheet cutting optimizers, material waste reducers, and workshop calculation tools.',
      },
      'smart-systems': {
        name: 'Smart Systems',
        desc: 'Focused calculators, electronics helpers, and modular digital utilities.',
      },
    },
  },
  apps: {
    eyebrow: 'Applications',
    title: 'Studio apps & tools',
    description: 'Browse active tools, beta releases, and upcoming builds.',
    searchPlaceholder: 'Search apps...',
    allCategories: 'All Categories',
    allStatuses: 'All Statuses',
    openApp: 'Open App',
    giveFeedback: 'Give Feedback',
    noResults: 'No applications match your current filter.',
    clearFilters: 'Clear filters',
    statuses: {
      live: 'Live',
      beta: 'Beta',
      in_development: 'In Development',
      planned: 'Planned',
    },
    catalog: {
      'woodcut-pro-cnc': {
        name: 'WoodCut Pro & CNC',
        description:
          'Optimize plywood and timber cutting layouts, reduce sheet waste, and plan practical CNC cuts for modern workshops.',
      },
      'room-planner-3d': {
        name: '3D Room Planner',
        description:
          'Plan, measure, and visualize living rooms, kitchens, and modular furniture layouts with safe practical spacing.',
      },
      'kids-math-shapes': {
        name: 'Kids Math & Shapes',
        description:
          'Interactive shapes, color matching, counting puzzles, and calm playful digital practice for young learners.',
      },
      'early-play-blocks': {
        name: 'Family Learning Kit',
        description:
          'Guided building-block activities and early learning prompts designed for parents, siblings, and toddlers together.',
      },
      'electronics-utility-hub': {
        name: 'Electronics & Utility Hub',
        description:
          'Focused calculators, circuit helpers, and modular digital utilities engineered for everyday problem solving.',
      },
    },
  },
  updates: {
    eyebrow: 'Updates',
    title: 'Latest releases & studio milestones',
    description: 'Follow platform improvements, upcoming launches, and product updates from NS labz.in.',
    types: {
      release: 'Release',
      platform: 'Platform',
      roadmap: 'Roadmap',
    },
    items: {
      'upd-1': {
        title: 'Clean icon-based cards and HD hero showcase updated',
        summary:
          'Kept all five realistic scenes exclusively in the top HD hero slider while upgrading category and app cards to crisp vector icons.',
      },
      'upd-2': {
        title: 'Security hardening & full 20-language translation completed',
        summary:
          'Added strict XSS input sanitization, Content Security Policy headers, safe external links, hidden admin routing, and complete UI localization.',
      },
      'upd-3': {
        title: 'Prepared for production deployment at https://nslabz.in',
        summary:
          'Configured dark-mode default theme, responsive layout, legal compliance pages, and Arabic right-to-left support.',
      },
    },
  },
  feedback: {
    eyebrow: 'Feedback',
    title: 'Share feedback & new ideas',
    description: 'Send suggestions, report issues, or propose new apps for any NS labz.in product.',
    targetApp: 'Application',
    generalStudio: 'General NS labz.in Feedback',
    feedbackType: 'Type',
    types: {
      feedback: 'General Feedback',
      idea: 'Feature Idea',
      bug: 'Bug Report',
    },
    rating: 'Experience rating',
    yourName: 'Your name',
    yourNamePlaceholder: 'Enter your name',
    yourEmail: 'Email (optional)',
    yourEmailPlaceholder: 'you@example.com',
    message: 'Your message',
    messagePlaceholder: 'Tell us what worked well or what we should build next...',
    securityNote: 'Inputs are sanitized for security.',
    submit: 'Submit Feedback',
    submittedTitle: 'Thank you for your feedback',
    submittedBody: 'Your submission has been recorded and queued for review.',
    submitAnother: 'Submit another response',
    recentTitle: 'Reviewed community feedback',
    emptyList: 'No approved feedback yet. Be the first to share an idea.',
    validationError: 'Please enter your name and a message between 10 and 1,000 characters.',
  },
  contact: {
    eyebrow: 'Contact',
    officialEmailLabel: 'Official Email',
    sendEmail: 'Send Email',
    copyEmail: 'Copy Email',
    copiedEmail: 'Copied',
    quickSubject: 'Subject',
    inquiryDefaultSubject: 'NS labz.in Inquiry',
  },
  footer: {
    tagline: 'Small ideas. Meaningful solutions.',
    madeInIndia: 'Made in India',
    exploreHeading: 'Explore',
    contactHeading: 'Contact & Info',
    appsAndTools: 'Apps & Tools',
    privacyPolicy: 'Privacy Policy',
    termsConditions: 'Terms & Conditions',
    disclaimer: 'Disclaimer',
    cookieNotice: 'Cookie & Data Notice',
    developerCredit: 'Dev: Subramanian NR',
    copyright: '© 2027 NS labz.in. All rights reserved.',
  },
  legal: {
    titleSuffix: 'Legal Information',
    lastUpdated: 'Last updated: December 30, 2026',
    closeAria: 'Close legal dialog',
    tabs: {
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      disclaimer: 'Disclaimer',
      cookies: 'Cookie & Data Notice',
    },
    docs: {
      privacy: {
        heading: 'Privacy Policy',
        paragraphs: [
          'NS labz.in (https://nslabz.in) respects your privacy. We do not sell, rent, or trade personal information to third parties.',
          'Language preferences, feedback submissions, and local draft items stay strictly inside your browser storage unless a cloud backend is explicitly enabled in production.',
          'Emails sent to nslabz.india@gmail.com are used solely to respond to your inquiry.',
        ],
      },
      terms: {
        heading: 'Terms & Conditions',
        paragraphs: [
          'By using https://nslabz.in, you agree to use the site lawfully and respectfully and never attempt unauthorized access or script injection.',
          'All NS labz.in branding, logo artwork, and original software concepts remain the property of NS labz.in.',
        ],
      },
      disclaimer: {
        heading: 'Disclaimer',
        paragraphs: [
          'Applications, calculators, planning utilities, and learning tools on https://nslabz.in are provided as-is for informational and productivity assistance.',
          'For woodworking/CNC cutting sheets, interior layouts, or electronics utilities, verify measurements and safety standards independently before starting work.',
        ],
      },
      cookies: {
        heading: 'Cookie & Data Notice',
        paragraphs: [
          'NS labz.in uses minimal local browser storage solely to remember your selected language (including Arabic RTL layout) and local items.',
          'No third-party advertising cookies are active by default.',
        ],
      },
    },
  },
  admin: {
    title: 'Admin Dashboard',
    gateTitle: 'Secure Admin Access',
    gateBody:
      'Admin controls are strictly locked. Access requires verified Firebase Authentication for one of the two authorized NS labz.in admin emails. Local browser bypass has been disabled for security.',
    cloudStatusLabel: 'Cloud Auth Status',
    cloudConfigured: 'Environment variables detected (SDK setup pending)',
    cloudNotConfigured: 'Not connected — Firebase setup required before sign-in',
    openLocalManager: 'Locked',
    lock: 'Lock',
    localBanner:
      'Admin actions require verified Firebase Authentication.',
    tabs: {
      feedback: 'Feedback',
      apps: 'Apps',
      updates: 'Updates',
      settings: 'Ads & Domain',
    },
    stats: {
      totalApps: 'Total Apps',
      pendingFeedback: 'Pending Review',
      approvedFeedback: 'Approved',
      updatesCount: 'Updates',
    },
    approve: 'Approve',
    archive: 'Archive',
    delete: 'Delete',
    addApp: 'Add New App',
    addUpdate: 'Add Update',
    cancel: 'Cancel',
    appNamePlaceholder: 'App Name',
    appUrlPlaceholder: 'https://nslabz.in/#apps',
    appDescPlaceholder: 'Short description (min 10 chars)...',
    updateTitlePlaceholder: 'Update Title',
    updateSummaryPlaceholder: 'Summary (min 10 chars)...',
    adsHeading: 'Google AdSense Integration (Optional)',
    adsNote: 'Disabled by default. Enable slots later once approved.',
    adsEnabledLabel: 'Enable ad slot placeholders',
    domainHeading: 'Domain & Hosting (https://nslabz.in)',
    domainNote: 'Hosting headers, HTTPS, and CSP are configured for production deployment.',
  },
};
