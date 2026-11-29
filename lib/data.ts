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

export type ProjectVisualVariant =
  | 'feeder'
  | 'learning'
  | 'kaggle'
  | 'log'
  | 'shade'
  | 'fintech'
  | 'pitch'
  | 'dashboard'
  | 'village';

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
  {
    slug: 'football-predictive-analysis',
    title: 'Football Predictive Analysis',
    tags: ['Python', 'XGBoost', 'scikit-learn', 'penaltyblog', 'Streamlit', 'pytest'],
    visual: 'kaggle',
    link: 'https://github.com/DanishXD/predictive-analysis-football',
    copy: {
      en: {
        tagline: 'End-to-end EPL match prediction pipeline, reported against a baseline',
        description:
          'Ten seasons of Premier League data (~3,800 matches) through a leakage-safe pipeline: point-in-time form, head-to-head, table and Elo features; Poisson, Dixon-Coles and Elo on the statistical track; logistic regression, random forest and XGBoost on the ML track. Best out-of-sample RPS 0.211, draw recall reported as an accepted limitation rather than hidden, plus a Streamlit app and a pytest suite.',
        status: 'Personal project — RPS 0.211 out of sample',
      },
      id: {
        tagline: 'Pipeline prediksi pertandingan EPL end-to-end, dilaporkan terhadap baseline',
        description:
          'Sepuluh musim data Premier League (~3.800 pertandingan) melewati pipeline anti-leakage: fitur form point-in-time, head-to-head, klasemen, dan Elo; Poisson, Dixon-Coles, serta Elo untuk jalur statistik; logistic regression, random forest, dan XGBoost untuk jalur ML. RPS out-of-sample terbaik 0.211, dengan recall kelas draw dicatat sebagai keterbatasan yang diterima, bukan disembunyikan, plus aplikasi Streamlit dan suite pytest.',
        status: 'Proyek pribadi — RPS 0.211 out of sample',
      },
    },
  },
  {
    slug: 'celengan',
    title: 'Celengan',
    tags: ['FastAPI', 'SQLite', 'React', 'Vite', 'Docker', 'pytest', 'Recharts'],
    visual: 'fintech',
    link: 'https://danishxd.github.io/celengan/',
    copy: {
      en: {
        tagline: 'Agentic personal finance assistant for the 2026 Shenzhen FinTech Competition',
        description:
          'International Track, Topic A entry that turns bank statements into finished tasks instead of dashboards. Leak Radar ranks subscription creep, duplicate charges and silent price increases by monthly impact; Future Oracle projects cash flow and doom days; Action Desk executes fixes through a strict permission ladder with hard caps, instant undo and an append-only audit trail. A deterministic engine, never the LLM, governs money movement; 44 pytest cases cover the policy ladder and API flows.',
        status: 'Competition entry — live static demo',
      },
      id: {
        tagline: 'Asisten keuangan pribadi agentic untuk Shenzhen FinTech Competition 2026',
        description:
          'Entri International Track, Topik A yang mengubah mutasi rekening menjadi tugas selesai, bukan sekadar dashboard. Leak Radar memberi peringkat subscription creep, tagihan ganda, dan kenaikan harga diam-diam berdasarkan dampak bulanan; Future Oracle memproyeksikan arus kas dan doom day; Action Desk mengeksekusi perbaikan lewat permission ladder ketat dengan batas keras, undo instan, dan audit trail append-only. Mesin deterministik, bukan LLM, yang mengatur pergerakan uang; 44 kasus pytest mencakup policy ladder dan alur API.',
        status: 'Entri kompetisi — demo statis aktif',
      },
    },
  },
  {
    slug: 'beeonic-triage',
    title: 'Beeonic Mini Case — Ultrasound Triage',
    tags: ['TensorFlow/Keras', 'Grad-CAM', 'Computer Vision', 'Transfer Learning', 'Python'],
    visual: 'pitch',
    copy: {
      en: {
        tagline: 'Third winner of Beeonic 2026 — breast-ultrasound queue reordering',
        description:
          'A triage layer that does not diagnose, it re-orders: an ensemble of ten ImageNet models scores each scan while radiologists still read every image. The threshold was locked on out-of-fold predictions from 663 images, folds were built duplicate-aware, and the held-out run reached 0.872 accuracy with 0.807 malignant precision and recall, putting 90% of cancers in the top 30% of the queue. Grad-CAM and a published limitations table sit next to the numbers.',
        status: '3rd place — Beeonic Mini Case 2026',
      },
      id: {
        tagline: 'Juara ketiga Beeonic 2026 — penjadwalan ulang antrean USG payudara',
        description:
          'Lapisan triase yang tidak mendiagnosis, tetapi menyusun ulang prioritas: ensemble sepuluh model ImageNet memberi skor setiap citra, sementara radiolog tetap membaca 100% gambar. Threshold dikunci dari prediksi out-of-fold 663 citra, lipatan validasi dibangun duplicate-aware, dan run held-out mencapai akurasi 0.872 dengan presisi dan recall malignan 0.807, menempatkan 90% kasus kanker di 30% teratas antrean. Grad-CAM dan tabel keterbatasan terbit bersama angkanya.',
        status: 'Juara 3 — Beeonic Mini Case 2026',
      },
    },
  },
  {
    slug: 'artesion-finance-dashboard',
    title: 'ARTESION Finance Dashboard',
    tags: ['React 19', 'Vite', 'Tailwind 4', 'Supabase', 'Auth + RLS', 'pdfjs-dist'],
    visual: 'dashboard',
    copy: {
      en: {
        tagline: 'Internal finance dashboard used by the ARTESION fund division',
        description:
          'The dashboard the organization actually uses to record income, expenses and sales across seven products. Imports GoPay CSV exports and parses Bank Jago PDF statements, auto-classifies transactions from payment terms, tracks payments per product and instalment, and reconciles per batch. Supabase Auth with row-level security and realtime sync means every treasurer sees the same data, and saves only send the rows that changed.',
        status: 'Deployed — Supabase Auth, RLS, Realtime',
      },
      id: {
        tagline: 'Dashboard keuangan internal yang dipakai divisi dana ARTESION',
        description:
          'Dashboard yang benar-benar dipakai organisasi untuk mencatat kas masuk, keluar, dan penjualan tujuh produk. Mengimpor CSV GoPay dan membaca mutasi PDF Bank Jago, mengklasifikasi transaksi dari termin pembayaran, melacak pembayaran per produk dan termin, lalu merekonsiliasi per batch. Supabase Auth dengan row-level security serta sinkronisasi realtime membuat semua bendahara melihat data yang sama, dan setiap simpan hanya mengirim baris yang berubah.',
        status: 'Ter-deploy — Supabase Auth, RLS, Realtime',
      },
    },
  },
  {
    slug: 'digidesa-clone',
    title: 'DigiDesa Clone',
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind 4'],
    visual: 'village',
    copy: {
      en: {
        tagline: 'UI reconstruction of a village digital platform',
        description:
          'A side-by-side reconstruction of DigiDesa across village, innovator, innovation, auth and API routes, built to practice matching an existing product pixel for pixel from runtime observation rather than guesswork. The reference screenshots live next to the clone so every difference is visible.',
        status: 'Personal project — UI study',
      },
      id: {
        tagline: 'Rekonstruksi UI platform digital desa',
        description:
          'Rekonstruksi DigiDesa berdampingan di rute village, innovator, innovation, auth, dan API, dibuat untuk melatih peniruan produk yang sudah ada secara piksel demi piksel dari observasi runtime, bukan tebakan. Screenshot referensi disimpan bersama hasil clone agar setiap perbedaan terlihat.',
        status: 'Proyek pribadi — studi UI',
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

export type AchievementKind = 'win' | 'rank' | 'competition' | 'certificate';

export type Achievement = {
  id: string;
  year: string;
  kind: AchievementKind;
  title: string;
  detail: string;
  result: string;
  /** Language-neutral facts: event or issuer name, team, and certificate id. */
  event: string;
  team?: string;
  credential?: string;
};

type AchievementCopy = {
  title: string;
  detail: string;
  result: string;
};

type AchievementRecord = Omit<Achievement, 'title' | 'detail' | 'result'> & {
  copy: Record<Locale, AchievementCopy>;
};

const achievementRecords: AchievementRecord[] = [
  {
    id: 'beeonic-2026',
    year: '2026',
    kind: 'win',
    event: 'Beeonic 2026 — ASBE UI',
    team: 'Tim apa aja asal menang x',
    credential: '015/EKS/EVENT/ASBE/XI/2026',
    copy: {
      en: {
        title: '3rd winner, Beeonic Mini Case Competition',
        detail:
          'National case competition under the theme "Deciphering Diagnostics: Empowering Clinical Precision through Computer Vision". Our breast-ultrasound triage model ranked third against the full field.',
        result: '3rd place',
      },
      id: {
        title: 'Juara 3, Beeonic Mini Case Competition',
        detail:
          'Kompetisi case nasional bertema "Deciphering Diagnostics: Empowering Clinical Precision through Computer Vision". Model triase USG payudara kami meraih juara ketiga dari seluruh peserta.',
        result: 'Juara 3',
      },
    },
  },
  {
    id: 'it-today-2026',
    year: '2026',
    kind: 'rank',
    event: 'IT Today 2026 Data Mining',
    copy: {
      en: {
        title: '8th of 43 teams',
        detail:
          'Recommender-system competition scored on NDCG@5: predict which learning module an Indonesian student should take next from chat histories and a self-assessment. Ranked 8th from 43 teams.',
        result: '8 / 43',
      },
      id: {
        title: 'Peringkat 8 dari 43 tim',
        detail:
          'Kompetisi sistem rekomendasi dengan metrik NDCG@5: memprediksi modul belajar berikutnya dari riwayat chat dan asesmen mandiri. Meraih peringkat 8 dari 43 tim.',
        result: '8 / 43',
      },
    },
  },
  {
    id: 'shenzhen-fintech-2026',
    year: '2026',
    kind: 'competition',
    event: 'Shenzhen International FinTech Competition 2026',
    team: 'Team Celengan Labs',
    copy: {
      en: {
        title: 'International Track, Topic A — submitted',
        detail:
          'Built Celengan, an agentic personal finance assistant, for the Personal Finance Assistant topic. Submitted as Team Celengan Labs; the live static demo runs the same policy engine in the browser.',
        result: 'Submitted',
      },
      id: {
        title: 'International Track, Topik A — submitted',
        detail:
          'Membangun Celengan, asisten keuangan pribadi agentic, untuk topik Personal Finance Assistant. Dikirim sebagai Team Celengan Labs; demo statis yang aktif menjalankan policy engine yang sama di browser.',
        result: 'Terkirim',
      },
    },
  },
  {
    id: 'kaggle-datathon-2026',
    year: '2026',
    kind: 'competition',
    event: 'Kaggle Datathon 2026',
    team: 'Bismillah Marmer Sebungkus',
    copy: {
      en: {
        title: 'Team entry — tabular ML',
        detail:
          'Four-class student-performance prediction on Kaggle, best confirmed leaderboard score 0.59583.',
        result: 'Team entry',
      },
      id: {
        title: 'Entri tim — ML tabular',
        detail:
          'Prediksi performa mahasiswa empat kelas di Kaggle, skor leaderboard terkonfirmasi terbaik 0.59583.',
        result: 'Entri tim',
      },
    },
  },
  {
    id: 'compfest-ctf-2026',
    year: '2026',
    kind: 'competition',
    event: 'COMPFEST CTF 2026',
    copy: {
      en: {
        title: 'Capture-the-flag — crypto, blockchain, pwn, forensics',
        detail:
          'Solved challenges across categories: CBC IV malleability, a Solidity underflow, a ret2win with stack alignment, and spectrogram plus base64 forensics.',
        result: 'Solved',
      },
      id: {
        title: 'Capture-the-flag — crypto, blockchain, pwn, forensics',
        detail:
          'Menyelesaikan tantangan lintas kategori: malleability IV pada CBC, underflow Solidity, ret2win dengan stack alignment, serta forensik spectrogram dan base64.',
        result: 'Terselesaikan',
      },
    },
  },
  {
    id: 'dicoding-ai-2024',
    year: '2024',
    kind: 'certificate',
    event: 'Dicoding Indonesia',
    credential: 'N9ZOYNLLDPG5',
    copy: {
      en: {
        title: 'Belajar Dasar AI',
        detail: 'Foundational AI course certificate, issued 9 November 2024 and valid through 9 November 2027.',
        result: 'Certified',
      },
      id: {
        title: 'Belajar Dasar AI',
        detail: 'Sertifikat kursus dasar AI, diterbitkan 9 November 2024 dan berlaku sampai 9 November 2027.',
        result: 'Tersertifikasi',
      },
    },
  },
  {
    id: 'dicoding-sql-2024',
    year: '2024',
    kind: 'certificate',
    event: 'Dicoding Indonesia',
    credential: 'JMZV4RO8OXN9',
    copy: {
      en: {
        title: 'Belajar Dasar Structured Query Language (SQL)',
        detail: 'Foundational SQL course certificate, issued 16 December 2024 and valid through 16 December 2027.',
        result: 'Certified',
      },
      id: {
        title: 'Belajar Dasar Structured Query Language (SQL)',
        detail: 'Sertifikat kursus dasar SQL, diterbitkan 16 Desember 2024 dan berlaku sampai 16 Desember 2027.',
        result: 'Tersertifikasi',
      },
    },
  },
];

export function getAchievements(locale: Locale): Achievement[] {
  return achievementRecords.map(({ copy, ...base }) => ({ ...base, ...copy[locale] }));
}
