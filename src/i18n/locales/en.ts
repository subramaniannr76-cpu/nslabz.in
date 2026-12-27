import type { TranslationDictionary } from '../../types';

export const en: TranslationDictionary = {
  meta: {
    siteTitle: 'NS Labz.in',
    tagline: 'Small Ideas. Meaningful Solutions. A Better Tomorrow.',
    madeInIndia: 'Made in India.',
    copyright: '© 2027 NS Labz.in. All Rights Reserved.',
  },
  nav: {
    home: 'Home',
    about: 'About',
    apps: 'Apps',
    categories: 'Categories',
    updates: 'Updates',
    feedback: 'Feedback',
    contact: 'Contact',
    privacy: 'Privacy Policy',
    terms: 'Terms and Conditions',
    admin: 'Admin',
    menuOpen: 'Open navigation menu',
    menuClose: 'Close navigation menu',
    languageLabel: 'Select language',
    backToSite: 'Back to website',
  },
  emblem: {
    reservedTitle: 'Official NS Labz.in Golden Logo',
    reservedShort: 'NS',
    reservedHint: 'Official NS Labz.in golden logo.',
  },
  hero: {
    kicker: 'NS LABZ · India',
    subtitle:
      'We build practical digital applications that help people save time, reduce everyday effort, and solve real problems—designed to be simple, dependable, and accessible around the world.',
    primaryCta: 'Explore Applications',
    secondaryCta: 'Browse Categories',
    imageAlt: 'Refined software design desk with laptop geometric blueprint lines, brass caliper, and drafting notebook',
    statCategoriesLabel: 'App Categories',
    statCategoriesDetail: 'Including dedicated WoodCut Pro',
    statLanguagesLabel: 'Languages',
    statLanguagesDetail: 'With full Arabic RTL support',
    statCadenceValue: '1 / mo',
    statCadenceLabel: 'Release Goal',
    statCadenceDetail: 'One tested app planned monthly',
    statModerationLabel: 'Moderated Feedback',
    statModerationDetail: 'Reviewed prior to publication',
  },
  about: {
    kicker: 'About NS LABZ',
    heading: 'Practical digital tools built for everyday work and learning.',
    lead:
      'NS LABZ develops practical digital solutions that help people save time, reduce effort, and solve everyday problems.',
    body:
      'Our goal is to make useful technology simple and accessible to people around the world—whether planning accurate wood cuts in a workshop, supporting early childhood learning with parent-safe apps, checking an Arduino circuit, or troubleshooting a home repair. Every application is released only after testing, and tools still in development remain clearly marked as Coming Soon.',
    imageAlt: 'Walnut brass woodworking square, matte navy microcontroller board, and natural wooden learning blocks arranged cleanly on stone',
    taglineLabel: 'Guiding principle',
    founderLabel: 'Founder',
    founderPlaceholder: 'Optional — can be added later',
    principles: [
      {
        number: '01.',
        title: 'Practical and simple by design',
        description:
          'We build practical solutions for real-life needs—simple applications focused on everyday tasks without unnecessary complexity.',
      },
      {
        number: '02.',
        title: 'Tested monthly releases',
        description:
          'We aim to release approximately one tested application each month, publishing tools only after careful checks and stability review.',
      },
      {
        number: '03.',
        title: 'Accessible across devices and languages',
        description:
          'Clear, easy-to-use layouts across mobile, tablet, and desktop, with support for twenty languages including right-to-left Arabic.',
      },
      {
        number: '04.',
        title: 'Privacy and children’s safety',
        description:
          'We respect user privacy, moderate public feedback before publishing, and never collect personal information directly from children.',
      },
    ],
  },
  categories: {
    kicker: 'App Categories',
    heading: 'Focused areas we are building for.',
    subtitle:
      'Explore each category below. Applications currently in planning or development are marked clearly as Coming Soon.',
    exploreBtn: 'Explore',
    childSafeNote: 'Parent or guardian feedback only',
    plannedLabel: 'planned',
    releasedSingular: 'released',
    releasedPlural: 'released',
    items: {
      'woodcut-pro': {
        name: 'WoodCut Pro',
        description:
          'Dedicated woodworking calculator apps to plan plywood and board cuts accurately, account for saw blade thickness (kerf), and reduce material waste.',
      },
      'woodworking-calculators': {
        name: 'Woodworking & Wood Calculators',
        description:
          'Simple workshop calculators for wood volume (cubic feet and cubic meters), board-foot conversion, joinery measurements, and unit conversions.',
      },
      'early-childhood': {
        name: 'Early Childhood Learning (Ages 1–5)',
        description:
          'Calm, simple learning apps that help toddlers and young children recognize colors, shapes, and basic sounds with parent guidance.',
      },
      'kids-learning': {
        name: 'Kids Learning (Ages 5–10)',
        description:
          'Easy-to-follow practice apps that help school-age children build skills in math, reading, and logical thinking at their own pace.',
      },
      'electronics-arduino': {
        name: 'Electronics & Arduino Projects',
        description:
          'Handy reference tools for Arduino board pinouts, resistor color codes, Ohm’s law, and everyday circuit calculations for students and makers.',
      },
      'repair-troubleshooting': {
        name: 'Repair & Troubleshooting',
        description:
          'Clear step-by-step checklists to safely inspect common home appliances, tools, and devices and narrow down everyday faults.',
      },
      'remote-utility': {
        name: 'Remote & Utility Applications',
        description:
          'Lightweight everyday tools such as unit converters, workshop timers, and practical utility apps built to save time and effort.',
      },
      'other-useful': {
        name: 'Other Useful Applications',
        description:
          'Helpful standalone apps designed for practical everyday needs that sit outside our main categories.',
      },
    },
  },
  apps: {
    kicker: 'Apps & Solutions',
    heading: 'Application catalog and roadmap.',
    subtitle:
      'Inspect planned specifications, core features, and release status. Download or launch buttons appear only when a verified destination is live.',
    honestyNotice:
      'All entries listed below are currently marked Coming Soon while in preparation and testing. No unreleased app is presented as completed, and no placeholder download links are shown.',
    allCategories: 'All Categories',
    searchPlaceholder: 'Search applications…',
    noResults: 'No applications match your current filter.',
    clearFilters: 'Show all applications',
    viewDetails: 'View Details',
    comingSoon: 'Coming Soon',
    comingSoonBtn: 'Coming Soon — Not Yet Available',
    inTesting: 'In Testing',
    released: 'Released',
    openApp: 'Open App',
    downloadApp: 'Download',
    versionLabel: 'Version',
    releaseDateLabel: 'Release Date',
    statusLabel: 'Status',
    categoryLabel: 'Category',
    platformsLabel: 'Target Platforms',
    featuresHeading: 'Planned & core features',
    screenshotsHeading: 'Previews & screenshots',
    conceptLabel: 'Development preview',
    noScreenshots: 'Interface screenshots will be published once testing builds are finalized.',
    tba: 'To be announced',
    plannedVersion: 'Planned',
    suggestFeature: 'Suggest a feature',
    reportIssue: 'Report a bug',
    writeReview: 'Write a review',
    reviewsHeading: 'Approved reviews',
    noApprovedReviews: 'No approved public reviews yet. Reviews appear here only after administrator approval.',
    closeModal: 'Close details',
    childFocusedNotice:
      'Children-focused application. NS LABZ does not collect personal data directly from children; parents or guardians may share feedback.',
    shortDescriptions: {
      'app-woodcut-pro':
        'Sheet-goods cut-list planner and blade-kerf optimizer tailored for plywood, MDF, and workshop panels.',
      'app-room-planner':
        'Plan room layouts, furniture placement, and space measurements cleanly in your browser.',
      'app-timber-volume':
        'Quick cubic feet, cubic meter, and board-foot estimator for lumber purchasing and rough sizing.',
      'app-early-discovery':
        'Gentle, distraction-free recognition cards built for ages 1–5 with parent guidance and zero child tracking.',
      'app-kids-math-steps':
        'Self-paced arithmetic, multiplication tables, and logic exercises created for learners aged 5–10.',
      'app-arduino-bench':
        'Bench companion for resistor color bands, LED series resistors, Ohm’s law, and common board pinouts.',
      'app-repair-check':
        'Structured fault-isolation checklists and safety reminders for common household and workshop tools.',
      'app-utility-toolbox':
        'Clean unit conversion, precision timer, and local utility tools with zero unnecessary permissions.',
    },
  },
  updates: {
    kicker: 'Latest Updates',
    heading: 'Releases, refinements, and notices.',
    subtitle:
      'Follow new application launches, feature improvements, bug fixes, version updates, and official announcements.',
    demoBanner:
      'The initial entries below are clearly marked Demonstration Content showing how updates appear once live publishing begins.',
    demoTag: 'Demonstration Content',
    emptyState: 'No updates published in this category yet.',
    filters: {
      all: 'All Updates',
      new_release: 'New Releases',
      new_feature: 'New Features',
      bug_fix: 'Bug Fixes',
      version_update: 'Version Updates',
      announcement: 'Announcements',
    },
  },
  feedback: {
    kicker: 'Feedback & Suggestions',
    heading: 'Help shape practical tools.',
    subtitle:
      'Choose the appropriate form below to submit an app review, report a bug, suggest an improvement, or leave general feedback.',
    moderationNotice:
      'Moderation policy: Every submission starts with PENDING status and is never published automatically. An administrator reviews all entries before publication.',
    tabs: {
      review: 'App Reviews',
      bug: 'Bug Reports',
      suggestion: 'Suggestions',
      general: 'General Feedback',
    },
    fields: {
      selectApp: 'Application',
      selectAppPlaceholder: 'Choose an application',
      selectCategory: 'Related Category',
      generalOption: 'General / Website',
      rating: 'Rating',
      name: 'Your Name',
      guardianName: 'Parent or Guardian Name',
      email: 'Email Address',
      emailOptional: 'Email Address (optional)',
      emailGuardianOptional: 'Parent / Guardian Email (optional, for reply only)',
      title: 'Summary Title',
      reviewMessage: 'Your Review',
      bugMessage: 'What went wrong?',
      stepsToReproduce: 'Steps to reproduce (optional)',
      deviceInfo: 'Device & browser (optional)',
      appVersion: 'App version (optional)',
      severity: 'Impact level',
      severityLow: 'Low — minor inconvenience',
      severityMedium: 'Medium — feature partially affected',
      severityHigh: 'High — blocks core use',
      suggestionTitle: 'Suggestion Title',
      suggestionMessage: 'Describe the idea and how it helps',
      generalTopic: 'Topic',
      generalMessage: 'Message',
    },
    childPrivacyHeading: 'Parent or guardian confirmation required',
    childPrivacyBody:
      'The selected item is designed for children. NS LABZ does not knowingly collect personal information directly from children. Only a parent or legal guardian should submit feedback below.',
    guardianCheckbox: 'I confirm that I am a parent or legal guardian submitting this feedback, and I am not including a child’s personal details.',
    submitBtn: 'Submit for Review',
    statusPendingLabel: 'Status: PENDING',
    confirmHeading: 'Submission received for review.',
    confirmBody:
      'Thank you for writing to NS LABZ. Your entry has been queued with PENDING status and will remain private until reviewed by the administrator.',
    confirmRef: 'Reference ID',
    confirmStorageNote:
      'Preview notice: Live cloud database storage is not yet configured in this build, so this entry is saved only in your current browser for testing and moderation preview.',
    submitAnother: 'Submit another entry',
    errors: {
      required: 'This field is required.',
      invalidEmail: 'Please enter a valid email address.',
      ratingRequired: 'Please choose a rating from 1 to 5.',
      guardianRequired: 'Parent or guardian confirmation is required for children-focused applications.',
      minLength: 'Please provide at least 10 characters so your note is actionable.',
    },
    publishedHeading: 'Published app reviews',
    publishedEmpty:
      'No public reviews have been published yet. Approved reviews from the administrator queue will appear here.',
    starsOutOfFive: 'out of 5',
  },
  contact: {
    kicker: 'Contact',
    heading: 'Get in touch with NS LABZ.',
    subtitle:
      'Questions, partnership inquiries, support messages, or privacy requests can be sent directly by email or drafted using the form.',
    emailLabel: 'Official Email',
    copyEmail: 'Copy address',
    copied: 'Copied',
    locationLabel: 'Origin',
    locationValue: 'India',
    deliveryNoticeTitle: 'Email delivery notice',
    deliveryNoticeBody:
      'Automated email notifications are optional and are not connected to a backend mail provider yet. Submitting this form validates and records your inquiry locally in this browser preview—or use the email app button afterward to send directly to nslabz.india@gmail.com.',
    formName: 'Full Name',
    formEmail: 'Email Address',
    formSubject: 'Subject',
    formMessage: 'Message',
    sendBtn: 'Submit Inquiry',
    confirmHeading: 'Inquiry validated and recorded.',
    confirmBody:
      'Your message has been logged in this browser preview. Because an external email notification service is not yet configured, no automatic email has been transmitted.',
    confirmRef: 'Reference ID',
    openEmailClient: 'Send via your email app',
    sendAnother: 'Write another message',
  },
  legal: {
    privacyTitle: 'Privacy Policy',
    privacyUpdated: 'Last updated: January 2027',
    termsTitle: 'Terms and Conditions',
    termsUpdated: 'Last updated: January 2027',
    englishNotice:
      'The complete legal text below is provided in English for accuracy and clarity. For clarification in another language, email nslabz.india@gmail.com.',
  },
  footer: {
    navigationHeading: 'Explore',
    legalHeading: 'Legal & Access',
    emailHeading: 'Direct Contact',
    adminLink: 'Administrator Area',
    backToTop: 'Back to top',
  },
  admin: {
    title: 'Administrator Area',
    subtitle: 'Manage applications, versions, categories, updates, and pending feedback submissions.',
    notConfiguredTitle: 'Live authentication & cloud database are not configured yet',
    notConfiguredBody:
      'No administrator password is stored in frontend code, and browser-only checks are never treated as real security. To enable live protected administration, connect Firebase Authentication (restricted to the verified email below), enable Cloud Firestore, set the environment variables in .env.example, and deploy the prepared firestore.rules file.',
    authorizedEmailLabel: 'Authorized administrator email',
    providerSignInBtn: 'Sign In with Provider (Requires Setup)',
    openPreviewBtn: 'Open Local Interface Preview',
    previewBanner:
      'Local browser preview active — no server authentication or cloud database is connected. Changes persist only in this browser.',
    exitPreviewBtn: 'Exit Preview',
  },
  roomPlannerModal: {
    aboutHeading: 'About',
    description:
      'Room Planner by NS LABZ is a free, browser-based room planning tool that helps homeowners and carpenters plan room layouts easily before buying furniture or starting renovations. Measure your room, arrange furniture, and check available walking space before making decisions. It helps prevent wasted space and avoidable mistakes, saving time, effort, and money.',
    platformWeb: 'Web',
    previewHeading: 'Preview & Screenshots',
    previewAlt:
      'Before and After room arrangement comparison showing how rearranging furniture opens up walking space, natural light, and clear room flow.',
    previewCaption:
      'Before & After room arrangement comparison — see how thoughtful furniture placement improves walking space, comfort, and daily flow.',
    featuresHeading: 'Key Features',
    features: [
      {
        number: '01',
        title: 'Plan Both New & Existing Rooms',
        description:
          'Enter accurate room measurements using Rectangle, L-Shape, or Custom Walls. Position doors and windows accurately to match your actual room.',
      },
      {
        number: '02',
        title: 'Arrange Furniture Visually',
        description:
          'Drag, drop, and rotate beds, wardrobes, and tables to see how they fit. Check walking space and create a comfortable, practical room layout.',
      },
      {
        number: '03',
        title: 'Save & Share Floor Plans',
        description:
          'Use the application directly in your mobile or PC browser without installing software. Save your room layout or export it to share with your family or carpenter.',
      },
    ],
    howToUseHeading: 'How to Use',
    steps: [
      {
        label: 'Step 1',
        title: 'Enter Room Measurements',
        description:
          'Enter your room’s exact length, width, and the positions of doors and windows.',
      },
      {
        label: 'Step 2',
        title: 'Arrange Your Furniture',
        description:
          'Add furniture and move or rotate each item until the room layout feels open and practical.',
      },
      {
        label: 'Step 3',
        title: 'Check and Save Your Plan',
        description:
          'Check the final measurements and walking space, then save or export your floor plan.',
      },
    ],
  },
};
