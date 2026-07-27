// ---------------------------------------------------------------------------
// SITE CONTENT
// Every real project and tech detail below comes from the brief. Anything
// that couldn't be known ahead of time (exact stat counts, project links,
// screenshots, social handles) is marked PLACEHOLDER — the site renders
// correctly with these in place, but swap them for the real thing before
// you ship it. Search this file for "PLACEHOLDER" to find every spot.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Danish Hafid Wibisono',
  role: 'AI Student, IPB University',
  tagline: 'Got a lot of interest in AI/ML, Data Science & Analytic, Cybsec, Building IoT systems, backend infrastructure, and ML pipelines.',
  // PLACEHOLDER — what are you actually heads-down on right now?
  status: 'Currently developing analytic predictive for Football in Top 5 League and for indonesia stock',
  // PLACEHOLDER — real contact + profile links.
  email: 'danish.hafid@gmail.com',
  socials: {
    github: 'https://github.com/DanishXD',
    linkedin: 'https://linkedin.com/in/danishafid',
  },
};

export type Stat = {
  label: string;
  value: number;
  suffix?: string;
};

// PLACEHOLDER — these are intentionally small, round, generic numbers so the
// stat bar isn't shipping fabricated precision. Replace `value` with your
// real counts (see the "what I still need from you" note at the end of chat).
export const stats: Stat[] = [
  { label: 'Projects shipped', value: 5, suffix: '+' },
  { label: 'Systems in production', value: 3, suffix: '' },
  { label: 'Competition submissions', value: 2, suffix: '' },
  { label: 'Public repos', value: 10, suffix: '+' },
];

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  visual: 'feeder' | 'learning' | 'kaggle' | 'log' | 'shade';
  link?: string; // omitted (no button renders) until a real URL is set
  status: string;
};

export const projects: Project[] = [
  {
    slug: 'ecosmart-feeder',
    title: 'EcoSmart Feeder',
    tagline: 'Automatic fish-feeding IoT system with mobile monitoring',
    description:
      'A full IoT stack from firmware to phone: an ESP32 feeder unit reports and takes commands over MQTT, a Fastify backend coordinates schedules and device state, and an Expo app gives live monitoring plus an AI chatbot for quick questions about feeding history.',
    tags: [
      'ESP32',
      'PlatformIO',
      'Node.js',
      'Fastify',
      'React Native',
      'Expo',
      'PostgreSQL',
      'Supabase',
      'InfluxDB Cloud',
      'HiveMQ / MQTT',
      'Redis',
      'Groq (Llama 3)',
    ],
    visual: 'feeder',
    status: 'Deployed — Render, Supabase, InfluxDB Cloud, HiveMQ, Groq',
    link: 'https://github.com/DanishXD/Ecosmart-Feeder',
  },
  {
    slug: 'study-ringkas',
    title: 'Study Ringkas',
    tagline: 'Web-based digital learning platform for IPB students',
    description:
      'A team course project: a full-stack learning platform with a dark green sidebar/navbar UI, built to give IPB students a lightweight place to organize course material.',
    tags: ['HTML/CSS/JS', 'Node.js', 'Express', 'MySQL'],
    visual: 'learning',
    status: 'Team course project',
    link: 'https://github.com/DanishXD/Study-Ringkas'
  },
  {
    slug: 'kaggle-wikipedia-navigation',
    title: 'Kaggle: Wikipedia Next-Click Prediction',
    tagline: 'Data science competition — LightGBM LambdaRank model',
    description:
      'Team competition entry predicting the next page a reader clicks while navigating Wikipedia. Built a LambdaRank model on LightGBM using graph-distance between pages, click-popularity signals, and category/title-similarity features.',
    tags: ['Python', 'LightGBM', 'LambdaRank', 'Feature Engineering'],
    visual: 'kaggle',
    status: 'Team competition entry',
  },
  {
    slug: 'log-integrity-monitor',
    title: 'Log Integrity Monitor',
    tagline: 'Python CLI that detects tampering in log files',
    description:
      'A security-focused command-line tool that hashes log files with SHA-256 and flags any tampering by comparing against known-good hashes.',
    tags: ['Python', 'SHA-256', 'CLI', 'Security'],
    visual: 'log',
    status: 'Personal project',
  },
  {
    slug: 'esp8266-shade-net-controller',
    title: 'ESP8266 Shade Net Controller',
    tagline: 'Embedded IoT controller for an automated shade net',
    description:
      'An embedded project that reads ambient conditions off a DHT11 sensor and drives a servo motor to open and close a shade net automatically.',
    tags: ['ESP8266', 'DHT11', 'Servo Motor', 'Embedded C++'],
    visual: 'shade',
    status: 'Personal project',
    link: 'https://github.com/DanishXD/IOT_PROJECTCODE'
  },
];

export type StackCategory = {
  category: string;
  items: string[];
};

export const stack: StackCategory[] = [
  { category: 'Embedded', items: ['ESP32', 'ESP8266', 'PlatformIO'] },
  { category: 'Backend', items: ['Node.js', 'Fastify', 'Express'] },
  { category: 'Frontend', items: ['Next.js', 'React Native'] },
  { category: 'Data', items: ['PostgreSQL', 'MySQL', 'InfluxDB', 'Redis'] },
  { category: 'ML / Data Science', items: ['Python', 'LightGBM', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'CatBoost', 'XGBoost'] },
  { category: 'Cloud', items: ['Supabase', 'Render', 'HiveMQ', 'Groq'] },
];

// PLACEHOLDER decorative data for the Markets panel — see component for the
// on-screen "simulated feed" label this is paired with.
export const marketTicker = [
  { symbol: 'BTC', price: '67,240.18', change: '+2.14%', up: true },
  { symbol: 'ETH', price: '3,481.62', change: '+1.32%', up: true },
  { symbol: 'NVDA', price: '118.44', change: '-0.86%', up: false },
  { symbol: 'AAPL', price: '221.09', change: '+0.41%', up: true },
  { symbol: 'SPX', price: '5,612.30', change: '+0.18%', up: true },
  { symbol: 'SOL', price: '178.92', change: '-1.05%', up: false },
];

export const about = {
  paragraphs: [
    "I'm an AI student at IPB University (Institut Pertanian Bogor), and most of what I build sits at the point where hardware, backend systems, and data meet. I like projects that don't stay theoretical — an ESP32 talking to a backend over MQTT, a model that has to work on real data instead of a clean benchmark.",
    "That range — embedded firmware one week, a LightGBM model the next, a Fastify API after that — is less about being a generalist for its own sake and more about wanting to see a system end to end, from a sensor reading up to the screen someone actually looks at.",
  ],
};
