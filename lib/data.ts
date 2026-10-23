// ---------------------------------------------------------------------------
// SITE CONTENT
// Every project and tech detail below is portfolio content. Keep status copy
// current — it also feeds the footer status line. Project records keep
// language-neutral facts (titles, tags, URLs, slugs) in one place.
//
// Copy is authored in two locales. Language-neutral facts (names, tech tags,
// URLs, slugs) live once; only prose is duplicated under `copy` blocks.
// ---------------------------------------------------------------------------

import type { Locale } from './i18n/types';

export const profileBase = {
  name: 'Danish Hafid Wibisono',
  email: 'danish.hafid@gmail.com',
  socials: {
    github: 'https://github.com/DanishXD',
    linkedin: 'https://linkedin.com/in/danishafid',
  },
};

type ProfileCopy = {
  role: string;
  tagline: string;
  status: string;
};

const profileCopy: Record<Locale, ProfileCopy> = {
  en: {
    role: 'AI Student, IPB University',
    tagline:
      'Interested in AI/ML, data science and analytics, cybersecurity, IoT systems, backend infrastructure, and ML pipelines.',
    // Keep current; shown in the footer status line.
    status:
      'Currently building predictive analytics for top-five league football and Indonesian equities.',
  },
  id: {
    role: 'Mahasiswa AI, IPB University',
    tagline:
      'Tertarik pada AI/ML, Data Science & Analytics, keamanan siber, pembangunan sistem IoT, infrastruktur backend, dan pipeline ML.',
    status:
      'Sedang mengembangkan analitik prediktif untuk sepak bola Liga Top 5 Eropa dan saham Indonesia.',
  },
};

export type Profile = typeof profileBase & ProfileCopy;

export function getProfile(locale: Locale): Profile {
  return { ...profileBase, ...profileCopy[locale] };
}

export type ProjectVisualVariant = 'feeder' | 'learning' | 'kaggle' | 'log' | 'shade';

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  visual: ProjectVisualVariant;
  link?: string; // omitted (no button renders) until a real URL is set
  status: string;
};

type ProjectCopy = {
  tagline: string;
  description: string;
  status: string;
};

type ProjectRecord = Omit<Project, 'tagline' | 'description' | 'status'> & {
  copy: Record<Locale, ProjectCopy>;
};

const projectRecords: ProjectRecord[] = [
  {
    slug: 'ecosmart-feeder',
    title: 'EcoSmart Feeder',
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
    link: 'https://github.com/DanishXD/Ecosmart-Feeder',
    copy: {
      en: {
        tagline: 'Automatic fish-feeding IoT system with mobile monitoring',
        description:
          'A full IoT stack from firmware to phone: an ESP32 feeder unit reports and takes commands over MQTT, a Fastify backend coordinates schedules and device state, and an Expo app gives live monitoring plus an AI chatbot for quick questions about feeding history.',
        status: 'Deployed — Render, Supabase, InfluxDB Cloud, HiveMQ, Groq',
      },
      id: {
        tagline: 'Sistem pemberian pakan ikan otomatis berbasis IoT dengan pemantauan lewat ponsel',
        description:
          'Stack IoT lengkap dari firmware sampai aplikasi ponsel: unit pemberi pakan ESP32 mengirim data dan menerima perintah lewat MQTT, backend Fastify mengatur jadwal serta status perangkat, dan aplikasi Expo menyediakan pemantauan langsung plus chatbot AI untuk pertanyaan cepat seputar riwayat pemberian pakan.',
        status: 'Ter-deploy — Render, Supabase, InfluxDB Cloud, HiveMQ, Groq',
      },
    },
  },
  {
    slug: 'study-ringkas',
    title: 'Study Ringkas',
    tags: ['HTML/CSS/JS', 'Node.js', 'Express', 'MySQL'],
    visual: 'learning',
    link: 'https://github.com/DanishXD/Study-Ringkas',
    copy: {
      en: {
        tagline: 'Web-based digital learning platform for IPB students',
        description:
          'A team course project: a full-stack learning platform with a dark green sidebar/navbar UI, built to give IPB students a lightweight place to organize course material.',
        status: 'Team course project',
      },
      id: {
        tagline: 'Platform belajar digital berbasis web untuk mahasiswa IPB',
        description:
          'Proyek mata kuliah berkelompok: platform pembelajaran full-stack dengan UI sidebar/navbar hijau gelap, dibuat agar mahasiswa IPB punya tempat ringan untuk mengelola materi kuliah.',
        status: 'Proyek mata kuliah berkelompok',
      },
    },
  },
  {
    slug: 'kaggle-wikipedia-navigation',
    title: 'Kaggle: Wikipedia Next-Click Prediction',
    tags: ['Python', 'LightGBM', 'LambdaRank', 'Feature Engineering'],
    visual: 'kaggle',
    copy: {
      en: {
        tagline: 'Data science competition — LightGBM LambdaRank model',
        description:
          'Team competition entry predicting the next page a reader clicks while navigating Wikipedia. Built a LambdaRank model on LightGBM using graph-distance between pages, click-popularity signals, and category/title-similarity features.',
        status: 'Team competition entry',
      },
      id: {
        tagline: 'Kompetisi data science — model LightGBM LambdaRank',
        description:
          'Entri kompetisi tim yang memprediksi halaman berikutnya yang diklik pembaca saat menjelajah Wikipedia. Membangun model LambdaRank di LightGBM menggunakan jarak graf antarhalaman, sinyal popularitas klik, serta fitur kemiripan kategori/judul.',
        status: 'Entri kompetisi tim',
      },
    },
  },
  {
    slug: 'log-integrity-monitor',
    title: 'Log Integrity Monitor',
    tags: ['Python', 'SHA-256', 'CLI', 'Security'],
    visual: 'log',
    copy: {
      en: {
        tagline: 'Python CLI that detects tampering in log files',
        description:
          'A security-focused command-line tool that hashes log files with SHA-256 and flags any tampering by comparing against known-good hashes.',
        status: 'Personal project',
      },
      id: {
        tagline: 'CLI Python untuk mendeteksi manipulasi pada file log',
        description:
          'Alat command-line berfokus keamanan yang melakukan hash file log dengan SHA-256 dan menandai manipulasi dengan membandingkannya terhadap hash acuan.',
        status: 'Proyek pribadi',
      },
    },
  },
  {
    slug: 'esp32-shade-net-controller',
    title: 'ESP32 Shade Net Controller',
    tags: ['ESP32', 'DHT11', 'Servo Motor', 'Embedded C++'],
    visual: 'shade',
    link: 'https://github.com/DanishXD/IOT_PROJECTCODE',
    copy: {
      en: {
        tagline: 'Embedded IoT controller for an automated shade net',
        description:
          'An embedded project that reads ambient conditions off a DHT11 sensor and drives a servo motor to open and close a shade net automatically.',
        status: 'Personal project',
      },
      id: {
        tagline: 'Kontroler IoT tertanam untuk paranet otomatis',
        description:
          'Proyek embedded yang membaca kondisi sekitar dari sensor DHT11 dan menggerakkan motor servo untuk membuka serta menutup paranet secara otomatis.',
        status: 'Proyek pribadi',
      },
    },
  },
];

export function getProjects(locale: Locale): Project[] {
  return projectRecords.map(({ copy, ...base }) => ({ ...base, ...copy[locale] }));
}

export type StackCategory = {
  category: string;
  items: string[];
};

export const stack: StackCategory[] = [
  { category: 'Embedded', items: ['ESP32', 'ESP8266', 'PlatformIO'] },
  { category: 'Backend', items: ['Node.js', 'Fastify', 'Express'] },
  { category: 'Frontend', items: ['Next.js', 'React Native'] },
  { category: 'Data', items: ['PostgreSQL', 'MySQL', 'InfluxDB', 'Redis'] },
  {
    category: 'ML / Data Science',
    items: ['Python', 'LightGBM', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'CatBoost', 'XGBoost'],
  },
  { category: 'Cloud', items: ['Supabase', 'Render', 'HiveMQ', 'Groq'] },
];

type AboutCopy = {
  paragraphs: string[];
};

const aboutCopy: Record<Locale, AboutCopy> = {
  en: {
    paragraphs: [
      "I'm an AI student at IPB University (Institut Pertanian Bogor), and most of what I build sits at the point where hardware, backend systems, and data meet. I like projects that don't stay theoretical — an ESP32 talking to a backend over MQTT, a model that has to work on real data instead of a clean benchmark.",
      'That range — embedded firmware one week, a LightGBM model the next, a Fastify API after that — is less about being a generalist for its own sake and more about wanting to see a system end to end, from a sensor reading up to the screen someone actually looks at.',
    ],
  },
  id: {
    paragraphs: [
      'Saya mahasiswa AI di IPB University (Institut Pertanian Bogor), dan sebagian besar yang saya bangun berada di titik temu antara hardware, sistem backend, dan data. Saya menyukai proyek yang tidak berhenti di tataran teori — ESP32 yang berbicara dengan backend lewat MQTT, model yang harus bekerja pada data nyata alih-alih benchmark yang bersih.',
      'Rentang itu — firmware embedded satu pekan, model LightGBM pekan berikutnya, lalu API Fastify — bukan soal menjadi generalis demi generalisme, melainkan keinginan melihat sebuah sistem secara utuh, dari bacaan sensor sampai layar yang benar-benar dilihat orang.',
    ],
  },
};

export function getAbout(locale: Locale): AboutCopy {
  return aboutCopy[locale];
}
