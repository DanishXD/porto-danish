// ---------------------------------------------------------------------------
// SITE CONTENT
//
// All portfolio copy lives here. Language-neutral facts (titles, tags, URLs,
// years) are stored once; only prose is duplicated per locale under `copy`.
// Keep `status` current, because it also appears in the footer.
// ---------------------------------------------------------------------------

import type { Locale } from './i18n/types';

export const profileBase = {
  name: 'Danish Hafid Wibisono',
  location: 'South Tangerang, Indonesia',
  email: 'danish.hafid@gmail.com',
  socials: {
    github: 'https://github.com/DanishXD',
    linkedin: 'https://linkedin.com/in/danishafid',
  },
};

type ProfileCopy = {
  role: string;
  tagline: string;
  intro: string;
  status: string;
  availability: string;
};

const profileCopy: Record<Locale, ProfileCopy> = {
  en: {
    role: 'AI student, IPB University',
    tagline:
      'I build systems that span embedded hardware, backend services and applied machine learning.',
    intro:
      'Most of what I make sits where physical systems meet software: a feeder that reports over MQTT, a match-prediction pipeline with its limitations in writing, a dashboard a real fund division opens every week.',
    status: 'Building forecasting models for European football and Indonesian equities.',
    availability:
      'Open to internships and junior roles in AI engineering, machine learning and cybersecurity.',
  },
  id: {
    role: 'Mahasiswa AI, IPB University',
    tagline:
      'Saya membangun sistem yang mencakup perangkat embedded, layanan backend, dan machine learning terapan.',
    intro:
      'Sebagian besar yang saya bangun berada di titik temu sistem fisik dan perangkat lunak: feeder yang melapor lewat MQTT, pipeline prediksi pertandingan yang keterbatasannya ditulis terbuka, dashboard yang benar-benar dibuka divisi dana setiap pekan.',
    status: 'Mengembangkan model peramalan untuk sepak bola Eropa dan saham Indonesia.',
    availability:
      'Terbuka untuk magang dan posisi junior di AI engineering, machine learning, dan keamanan siber.',
  },
};

export type Profile = typeof profileBase & ProfileCopy;

export function getProfile(locale: Locale): Profile {
  return { ...profileBase, ...profileCopy[locale] };
}

export type ProjectCategory = 'AI / ML' | 'IoT' | 'Backend' | 'Data' | 'Product';

export type ProjectMetric = {
  value: string;
  label: string;
};

export type Project = {
  slug: string;
  title: string;
  year: string;
  category: ProjectCategory;
  tagline: string;
  description: string;
  tags: string[];
  status: string;
  link?: string;
  featured?: boolean;
  metric?: ProjectMetric;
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
    year: '2026',
    category: 'IoT',
    featured: true,
    metric: { value: '4', label: 'layers, from ESP32 firmware to the phone app' },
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
      'HiveMQ',
      'MQTT',
      'Redis',
      'Groq',
    ],
    link: 'https://github.com/DanishXD/Ecosmart-Feeder',
    copy: {
      en: {
        tagline: 'Automatic fish-feeding IoT system with live mobile monitoring',
        description:
          'A complete IoT stack I built from firmware to phone. An ESP32 feeder unit reports sensor readings and takes commands over MQTT. A Fastify backend coordinates feeding schedules and tracks device state in PostgreSQL and InfluxDB. An Expo app gives live monitoring and an AI assistant for questions about feeding history. Running on Render, Supabase, InfluxDB Cloud and HiveMQ.',
        status: 'Live on Render, Supabase, InfluxDB Cloud and HiveMQ',
      },
      id: {
        tagline: 'Sistem pemberian pakan ikan otomatis berbasis IoT dengan pemantauan langsung',
        description:
          'Stack IoT lengkap yang saya bangun dari firmware sampai aplikasi ponsel. Unit pemberi pakan ESP32 melaporkan bacaan sensor dan menerima perintah lewat MQTT. Backend Fastify mengatur jadwal pakan dan menyimpan status perangkat di PostgreSQL serta InfluxDB. Aplikasi Expo menyediakan pemantauan langsung dan asisten AI untuk pertanyaan seputar riwayat pakan. Berjalan di Render, Supabase, InfluxDB Cloud, dan HiveMQ.',
        status: 'Aktif di Render, Supabase, InfluxDB Cloud, dan HiveMQ',
      },
    },
  },
  {
    slug: 'football-predictive-analysis',
    title: 'Football Predictive Analysis',
    year: '2026',
    category: 'AI / ML',
    featured: true,
    metric: { value: '0.211', label: 'best out-of-sample RPS against a baseline' },
    tags: [
      'Python',
      'XGBoost',
      'scikit-learn',
      'Poisson',
      'Dixon-Coles',
      'Elo',
      'Streamlit',
      'pytest',
    ],
    link: 'https://github.com/DanishXD/predictive-analysis-football',
    copy: {
      en: {
        tagline: 'End-to-end Premier League match prediction, reported against a baseline',
        description:
          'Ten seasons of Premier League data, about 3,800 matches, through a leakage-safe pipeline. Point-in-time form, head-to-head, table position and Elo feed both a statistical track (Poisson, Dixon-Coles, Elo) and an ML track (logistic regression, random forest, XGBoost). Best out-of-sample RPS is 0.211. Draw recall is written up as an accepted limitation rather than hidden, and the repo ships a Streamlit app and a pytest suite.',
        status: 'Personal project, out-of-sample RPS 0.211',
      },
      id: {
        tagline: 'Prediksi pertandingan Premier League end-to-end, dilaporkan terhadap baseline',
        description:
          'Sepuluh musim data Premier League, sekitar 3.800 pertandingan, melewati pipeline yang bebas kebocoran data. Fitur form point-in-time, head-to-head, posisi klasemen, dan Elo menjadi masukan bagi jalur statistik (Poisson, Dixon-Coles, Elo) sekaligus jalur ML (logistic regression, random forest, XGBoost). RPS out-of-sample terbaik 0.211. Recall kelas seri ditulis sebagai keterbatasan yang diterima, bukan disembunyikan, dan repo ini menyertakan aplikasi Streamlit serta suite pytest.',
        status: 'Proyek pribadi, RPS out-of-sample 0.211',
      },
    },
  },
  {
    slug: 'beeonic-triage',
    title: 'Beeonic Ultrasound Triage',
    year: '2026',
    category: 'AI / ML',
    featured: true,
    metric: { value: '90%', label: 'of cancers placed in the top 30% of the queue' },
    tags: [
      'TensorFlow',
      'Keras',
      'Grad-CAM',
      'Transfer Learning',
      'Computer Vision',
      'Python',
    ],
    copy: {
      en: {
        tagline: 'Third place, Beeonic 2026. A triage layer that reorders, never diagnoses.',
        description:
          'An ensemble of ten ImageNet models scores each breast-ultrasound scan while radiologists still read every image. The threshold was locked on out-of-fold predictions from 663 images, folds were built duplicate-aware, and the held-out run reached 0.872 accuracy with 0.807 precision and recall on the malignant class. Grad-CAM and a published limitations table sit next to the numbers.',
        status: '3rd place, Beeonic Mini Case 2026',
      },
      id: {
        tagline: 'Juara ketiga, Beeonic 2026. Lapisan triase yang menyusun ulang prioritas, bukan mendiagnosis.',
        description:
          'Ensemble sepuluh model ImageNet memberi skor setiap citra USG payudara, sementara radiolog tetap membaca seluruh gambar. Threshold dikunci dari prediksi out-of-fold 663 citra, lipatan validasi dibangun duplicate-aware, dan run held-out mencapai akurasi 0.872 dengan presisi dan recall 0.807 pada kelas malignan. Grad-CAM dan tabel keterbatasan terbit berdampingan dengan angkanya.',
        status: 'Juara 3, Beeonic Mini Case 2026',
      },
    },
  },
  {
    slug: 'celengan',
    title: 'Celengan',
    year: '2026',
    category: 'Product',
    featured: true,
    metric: { value: '44', label: 'pytest cases guarding the permission ladder' },
    tags: ['FastAPI', 'SQLite', 'React', 'Vite', 'Docker', 'pytest', 'Recharts'],
    link: 'https://danishxd.github.io/celengan/',
    copy: {
      en: {
        tagline: 'Agentic finance assistant that finishes tasks instead of drawing dashboards',
        description:
          'Shenzhen FinTech Competition entry that turns bank statements into completed actions. Leak Radar ranks subscription creep, duplicate charges and silent price rises by monthly impact. Future Oracle projects cash flow. Action Desk executes fixes through a strict permission ladder with hard caps, instant undo and an append-only audit trail. A deterministic engine, never the language model, governs money movement.',
        status: 'Competition entry, live static demo',
      },
      id: {
        tagline: 'Asisten keuangan agentic yang menyelesaikan tugas, bukan sekadar menggambar dashboard',
        description:
          'Entri Shenzhen FinTech Competition yang mengubah mutasi rekening menjadi aksi yang selesai. Leak Radar memberi peringkat subscription creep, tagihan ganda, dan kenaikan harga diam-diam menurut dampak bulanan. Future Oracle memproyeksikan arus kas. Action Desk menjalankan perbaikan lewat permission ladder ketat dengan batas keras, undo instan, dan audit trail append-only. Mesin deterministik, bukan model bahasa, yang mengatur pergerakan uang.',
        status: 'Entri kompetisi, demo statis aktif',
      },
    },
  },
  {
    slug: 'artesion-finance-dashboard',
    title: 'ARTESION Finance Dashboard',
    year: '2026',
    category: 'Product',
    featured: true,
    metric: { value: '7', label: 'products reconciled in one live dashboard' },
    tags: ['React 19', 'Vite', 'Tailwind 4', 'Supabase', 'Auth + RLS', 'Realtime', 'pdfjs-dist'],
    copy: {
      en: {
        tagline: 'The internal finance dashboard an actual fund division uses every week',
        description:
          'Records income, expenses and sales across seven products. Imports GoPay CSV exports, parses Bank Jago PDF statements, classifies transactions from payment terms, and reconciles per batch. Supabase Auth with row-level security and realtime sync keeps every treasurer on the same data, and each save sends only the rows that changed.',
        status: 'Deployed for ARTESION with Supabase Auth, RLS and Realtime',
      },
      id: {
        tagline: 'Dashboard keuangan internal yang benar-benar dipakai divisi dana setiap pekan',
        description:
          'Mencatat kas masuk, keluar, dan penjualan untuk tujuh produk. Mengimpor ekspor CSV GoPay, membaca mutasi PDF Bank Jago, mengklasifikasi transaksi dari termin pembayaran, lalu merekonsiliasi per batch. Supabase Auth dengan row-level security dan sinkronisasi realtime menjaga semua bendahara melihat data yang sama, dan setiap simpan hanya mengirim baris yang berubah.',
        status: 'Ter-deploy untuk ARTESION dengan Supabase Auth, RLS, dan Realtime',
      },
    },
  },
  {
    slug: 'kaggle-wikipedia-navigation',
    title: 'Wikipedia Next-Click Prediction',
    year: '2026',
    category: 'AI / ML',
    tags: ['Python', 'LightGBM', 'LambdaRank', 'Feature Engineering'],
    copy: {
      en: {
        tagline: 'Kaggle entry ranking the next page a reader will open',
        description:
          'A LambdaRank model on LightGBM that predicts the next page a reader clicks while browsing Wikipedia, using graph distance between pages, click popularity and category or title similarity as features.',
        status: 'Team competition entry',
      },
      id: {
        tagline: 'Entri Kaggle yang memberi peringkat halaman berikutnya yang akan dibuka pembaca',
        description:
          'Model LambdaRank di LightGBM yang memprediksi halaman berikutnya yang diklik pembaca saat menjelajah Wikipedia, memakai jarak graf antarhalaman, popularitas klik, serta kemiripan kategori atau judul sebagai fitur.',
        status: 'Entri kompetisi tim',
      },
    },
  },
  {
    slug: 'study-ringkas',
    title: 'Study Ringkas',
    year: '2025',
    category: 'Product',
    tags: ['HTML/CSS/JS', 'Node.js', 'Express', 'MySQL'],
    link: 'https://github.com/DanishXD/Study-Ringkas',
    copy: {
      en: {
        tagline: 'Course project: a learning platform for IPB students',
        description:
          'A full-stack team project that gives IPB students a lightweight place to organize course material, built around a green sidebar layout.',
        status: 'Team course project',
      },
      id: {
        tagline: 'Proyek mata kuliah: platform belajar untuk mahasiswa IPB',
        description:
          'Proyek tim full-stack yang memberi mahasiswa IPB tempat ringan untuk mengelola materi kuliah, dibangun dengan tata letak sidebar hijau.',
        status: 'Proyek mata kuliah berkelompok',
      },
    },
  },
  {
    slug: 'log-integrity-monitor',
    title: 'Log Integrity Monitor',
    year: '2025',
    category: 'Backend',
    tags: ['Python', 'SHA-256', 'CLI', 'Security'],
    copy: {
      en: {
        tagline: 'Command-line tool that detects tampering in log files',
        description:
          'Hashes log files with SHA-256 and flags any modification by comparing them against known-good hashes stored at a trusted point.',
        status: 'Personal project',
      },
      id: {
        tagline: 'Alat command-line yang mendeteksi manipulasi pada file log',
        description:
          'Melakukan hash file log dengan SHA-256 dan menandai setiap perubahan dengan membandingkannya terhadap hash acuan yang disimpan di titik tepercaya.',
        status: 'Proyek pribadi',
      },
    },
  },
  {
    slug: 'esp32-shade-net-controller',
    title: 'ESP32 Shade Net Controller',
    year: '2025',
    category: 'IoT',
    tags: ['ESP32', 'DHT11', 'Servo Motor', 'Embedded C++'],
    link: 'https://github.com/DanishXD/IOT_PROJECTCODE',
    copy: {
      en: {
        tagline: 'Embedded controller for an automated shade net',
        description:
          'Reads ambient temperature and humidity from a DHT11 and drives a servo to open or close a shade net automatically.',
        status: 'Personal project',
      },
      id: {
        tagline: 'Kontroler embedded untuk paranet otomatis',
        description:
          'Membaca suhu dan kelembapan sekitar dari DHT11 lalu menggerakkan servo untuk membuka atau menutup paranet secara otomatis.',
        status: 'Proyek pribadi',
      },
    },
  },
  {
    slug: 'digidesa-clone',
    title: 'DigiDesa Clone',
    year: '2026',
    category: 'Product',
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind 4'],
    copy: {
      en: {
        tagline: 'Pixel-level reconstruction of a village digital platform',
        description:
          'A side-by-side rebuild of DigiDesa across village, innovator, innovation, auth and API routes, made to practise matching an existing product from runtime observation instead of guesswork. Reference screenshots sit next to the clone so every difference is visible.',
        status: 'Personal project, UI study',
      },
      id: {
        tagline: 'Rekonstruksi piksel demi piksel sebuah platform digital desa',
        description:
          'Pembangunan ulang DigiDesa secara berdampingan pada rute village, innovator, innovation, auth, dan API, untuk melatih peniruan produk yang sudah ada dari observasi runtime alih-alih tebakan. Screenshot referensi disimpan bersama hasil clone agar setiap perbedaan terlihat.',
        status: 'Proyek pribadi, studi UI',
      },
    },
  },
];

export function getProjects(locale: Locale): Project[] {
  return projectRecords.map(({ copy, ...base }) => ({ ...base, ...copy[locale] }));
}

export function getFeaturedProjects(locale: Locale): Project[] {
  return getProjects(locale).filter((project) => project.featured);
}

export function getIndexProjects(locale: Locale): Project[] {
  return getProjects(locale).filter((project) => !project.featured);
}

export type StackCategory = {
  category: string;
  blurb: Record<Locale, string>;
  items: string[];
};

export const stack: StackCategory[] = [
  {
    category: 'Embedded',
    blurb: {
      en: 'Firmware that has to run for months without a reboot.',
      id: 'Firmware yang harus berjalan berbulan-bulan tanpa reboot.',
    },
    items: ['ESP32', 'ESP8266', 'PlatformIO', 'Embedded C++'],
  },
  {
    category: 'Backend',
    blurb: {
      en: 'Services that hold state, schedules and device sessions.',
      id: 'Layanan yang menyimpan state, jadwal, dan sesi perangkat.',
    },
    items: ['Node.js', 'Fastify', 'Express', 'FastAPI', 'Python'],
  },
  {
    category: 'Frontend',
    blurb: {
      en: 'Interfaces people use on a laptop and on a phone.',
      id: 'Antarmuka yang dipakai di laptop maupun di ponsel.',
    },
    items: ['Next.js', 'React', 'React Native', 'Expo', 'Tailwind'],
  },
  {
    category: 'Data',
    blurb: {
      en: 'Storage tuned to the shape of the query.',
      id: 'Penyimpanan yang disesuaikan dengan bentuk query.',
    },
    items: ['PostgreSQL', 'MySQL', 'SQLite', 'InfluxDB', 'Redis', 'Supabase'],
  },
  {
    category: 'Machine learning',
    blurb: {
      en: 'Models reported honestly, with the baseline beside them.',
      id: 'Model yang dilaporkan jujur, lengkap dengan baseline-nya.',
    },
    items: ['Python', 'scikit-learn', 'XGBoost', 'LightGBM', 'TensorFlow', 'PyTorch', 'CatBoost'],
  },
  {
    category: 'Infrastructure',
    blurb: {
      en: 'Where it all actually runs.',
      id: 'Tempat semuanya benar-benar berjalan.',
    },
    items: ['Docker', 'Render', 'HiveMQ', 'Cloudflare', 'GitHub Actions'],
  },
];

type AboutCopy = {
  paragraphs: string[];
  pullquote: string;
};

const aboutCopy: Record<Locale, AboutCopy> = {
  en: {
    paragraphs: [
      'I study AI at IPB University, and most of what I build sits where hardware, backend systems and data meet. A feeder that talks to a backend over MQTT. A model that has to hold up on real match data instead of a clean benchmark.',
      'I move between firmware, APIs and model training because I want to see the whole system, from a sensor reading to the screen someone actually opens. That range is deliberate. It is also why I read the failure cases closely: the draw recall I could not fix, the duplicate images I had to remove before a validation split meant anything.',
    ],
    pullquote:
      'A model that only works on a clean benchmark is not finished. It is a demo.',
  },
  id: {
    paragraphs: [
      'Saya menempuh studi AI di IPB University, dan sebagian besar yang saya bangun berada di titik temu hardware, sistem backend, dan data. Feeder yang berbicara dengan backend lewat MQTT. Model yang harus bertahan pada data pertandingan nyata, bukan benchmark yang bersih.',
      'Saya berpindah antara firmware, API, dan pelatihan model karena ingin melihat sistem secara utuh, dari bacaan sensor sampai layar yang benar-benar dibuka orang. Rentang itu disengaja. Itu juga sebabnya saya membaca kasus kegagalan dengan teliti: recall kelas seri yang belum bisa saya perbaiki, gambar duplikat yang harus saya buang sebelum pembagian validasi berarti apa pun.',
    ],
    pullquote:
      'Model yang hanya bekerja di benchmark bersih belum selesai. Itu baru demo.',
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
    event: 'Beeonic 2026 / ASBE UI',
    credential: '015/EKS/EVENT/ASBE/XI/2026',
    copy: {
      en: {
        title: '3rd place, Beeonic Mini Case Competition',
        detail:
          'National case competition on computer vision for clinical precision. Our breast-ultrasound triage model placed third against the full field.',
        result: '3rd place',
      },
      id: {
        title: 'Juara 3, Beeonic Mini Case Competition',
        detail:
          'Kompetisi case nasional bertema computer vision untuk presisi klinis. Model triase USG payudara kami meraih juara ketiga dari seluruh peserta.',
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
        title: '8th of 43 teams, recommender systems',
        detail:
          'Scored on NDCG@5 by predicting the next learning module for Indonesian students from chat histories and self-assessment. Ranked 8th from 43 teams.',
        result: '8 / 43',
      },
      id: {
        title: 'Peringkat 8 dari 43 tim, sistem rekomendasi',
        detail:
          'Dinilai dengan NDCG@5 melalui prediksi modul belajar berikutnya untuk mahasiswa Indonesia dari riwayat chat dan asesmen mandiri. Meraih peringkat 8 dari 43 tim.',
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
        title: 'International Track, Topic A, submitted',
        detail:
          'Built Celengan for the personal finance assistant topic. Submitted as Team Celengan Labs, with the live demo running the same policy engine in the browser.',
        result: 'Submitted',
      },
      id: {
        title: 'International Track, Topik A, submitted',
        detail:
          'Membangun Celengan untuk topik asisten keuangan pribadi. Dikirim sebagai Team Celengan Labs, dengan demo aktif menjalankan policy engine yang sama di browser.',
        result: 'Terkirim',
      },
    },
  },
  {
    id: 'kaggle-datathon-2026',
    year: '2026',
    kind: 'competition',
    event: 'Kaggle Datathon 2026',
    team: 'Team Bismillah Marmer Sebungkus',
    copy: {
      en: {
        title: 'Best leaderboard score 0.59583, four-class prediction',
        detail:
          'Team entry predicting student performance across four classes. Best confirmed leaderboard score was 0.59583.',
        result: '0.59583',
      },
      id: {
        title: 'Skor leaderboard terbaik 0.59583, prediksi empat kelas',
        detail:
          'Entri tim yang memprediksi performa mahasiswa dalam empat kelas. Skor leaderboard terkonfirmasi terbaik 0.59583.',
        result: '0.59583',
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
        title: 'Crypto, blockchain, pwn and forensics challenges',
        detail:
          'Solved CBC IV malleability, a Solidity underflow, a ret2win with stack alignment, and spectrogram plus base64 forensics.',
        result: 'Solved',
      },
      id: {
        title: 'Tantangan crypto, blockchain, pwn, dan forensik',
        detail:
          'Menyelesaikan malleability IV pada CBC, underflow Solidity, ret2win dengan stack alignment, serta forensik spectrogram dan base64.',
        result: 'Selesai',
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
        detail:
          'Foundational AI course certificate, issued 9 November 2024 and valid through 9 November 2027.',
        result: 'Certified',
      },
      id: {
        title: 'Belajar Dasar AI',
        detail:
          'Sertifikat kursus dasar AI, diterbitkan 9 November 2024 dan berlaku sampai 9 November 2027.',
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
        detail:
          'Foundational SQL course certificate, issued 16 December 2024 and valid through 16 December 2027.',
        result: 'Certified',
      },
      id: {
        title: 'Belajar Dasar Structured Query Language (SQL)',
        detail:
          'Sertifikat kursus dasar SQL, diterbitkan 16 Desember 2024 dan berlaku sampai 16 Desember 2027.',
        result: 'Tersertifikasi',
      },
    },
  },
];

export function getAchievements(locale: Locale): Achievement[] {
  return achievementRecords.map(({ copy, ...base }) => ({ ...base, ...copy[locale] }));
}
