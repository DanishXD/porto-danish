// UI copy for the English locale. `lib/i18n/id.ts` must implement the same
// shape; TypeScript enforces that through the `Dictionary` type.
export const en = {
  skipToContent: 'Skip to content',
  meta: {
    keywords: [
      'Danish Hafid Wibisono',
      'AI student',
      'IPB University',
      'machine learning',
      'data science',
      'IoT',
      'backend engineer',
      'portfolio',
    ],
  },
  nav: {
    primary: 'Primary',
    open: 'Open navigation',
    close: 'Close navigation',
    language: 'Language',
    switchToEnglish: 'Switch to English',
    switchToIndonesian: 'Switch to Indonesian',
    work: 'Work',
    results: 'Results',
    stack: 'Stack',
    about: 'About',
    contact: 'Contact',
  },
  hero: {
    availability: 'Availability',
    currently: 'Currently',
    links: 'Links',
    primaryCta: 'Read the case studies',
    secondaryCta: 'Email me',
    based: 'Based in',
  },
  work: {
    title: 'Selected work',
    intro:
      'Five projects where the numbers came from the work itself, not from a pitch deck. Each one names what it does, what it runs on, and what it measured.',
    viewRepo: 'Repository',
    metricLabel: 'Measured',
    shipped: 'Shipped',
  },
  index: {
    title: 'More builds',
    intro: 'Smaller projects and studies, kept for the record.',
  },
  achievements: {
    title: 'Results',
    intro:
      'Competition outcomes and certificates that have a document behind them. Placement is written exactly as awarded.',
    event: 'Event',
    team: 'Team',
    credential: 'Certificate',
    win: 'Win',
    rank: 'Rank',
    competition: 'Competition',
    certificate: 'Certificate',
    summary: '{count} documented results',
  },
  stack: {
    title: 'Stack',
    intro:
      'Grouped by where each tool does its work, from device firmware to the services it reports to.',
    count: '{count} tools across {layers} layers',
  },
  about: {
    title: 'About',
    name: 'Name',
    role: 'Role',
    based: 'Based in',
    email: 'Email',
    focus: 'Focus',
    focusValue: 'AI engineering, machine learning, cybersecurity, backend systems, embedded hardware',
  },
  footer: {
    title: 'Let us build something.',
    description:
      'I am looking for internships and junior roles in AI engineering, machine learning and cybersecurity. South Tangerang, Indonesia, happy to work remotely.',
    emailLabel: 'Email',
    githubLabel: 'GitHub',
    linkedinLabel: 'LinkedIn',
    availabilityLabel: 'Availability',
    rights: 'All rights reserved.',
    builtWith: 'Built with Next.js and TypeScript.',
    backToTop: 'Back to top',
  },
};

export type Dictionary = typeof en;
