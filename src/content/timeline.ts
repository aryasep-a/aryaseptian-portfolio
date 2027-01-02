export interface TimelineFieldNote {
  label: string;
  problem: string;
  decision: string;
  open?: boolean;
}

export interface TimelineEntry {
  year: string;
  title: string;
  paragraphs: string[];
  tags: string[];
  projectSlugs: string[];
  fieldNote?: TimelineFieldNote;
}

export const timeline: TimelineEntry[] = [
  {
    year: "2020",
    title: "Langkah pertama & toko online",
    paragraphs: [
      "Sekolah vokasional HTML/CSS: portofolio sederhana, kartu web, dan halaman kecil. Toko online berhenti di manajemen stok dan pembayaran karena belum memahami cara kerja API.",
    ],
    tags: ["HTML/CSS", "vokasional", "API"],
    projectSlugs: ["toko-online"],
    fieldNote: {
      label: "Field note / 2020",
      problem: "Berhenti di stok & pembayaran.",
      decision: "Belajar bertahap ke JS/Python dan konsep backend.",
    },
  },
  {
    year: "2023",
    title: "Python, JavaScript & bot Telegram",
    paragraphs: [
      "Sistem kasir dan kalkulator. Bot pertama dibaca dari repo open-source, dipelajari tiap file, lalu ditulis ulang sampai mandiri. Lalu layanan bot kustom.",
    ],
    tags: ["Python", "JS", "Telegram", "custom bot"],
    projectSlugs: ["bot-telegram"],
  },
  {
    year: "2024",
    title: "Web modern lewat proyek kecil",
    paragraphs: [
      "PHP, Python, React, dan Tailwind untuk memahami bagaimana komponen saling terhubung. Fondasi untuk web, bot, dan otomasi berikutnya.",
    ],
    tags: ["PHP", "React", "Tailwind", "fondasi"],
    projectSlugs: ["web-exploration"],
  },
  {
    year: "2025",
    title: "Game dev & alat Roblox",
    paragraphs: [
      "Eksperimen Godot/Go berhenti sebelum selesai. Roblox Studio/Lua menghasilkan sistem siap jual: panel musik, emote, dan toko untuk solo developer.",
    ],
    tags: ["Godot", "Go", "Lua", "Roblox"],
    projectSlugs: ["godot-go", "roblox-tools"],
    fieldNote: {
      label: "Field note / 2025",
      problem: "Game berhenti sebelum selesai.",
      decision: "Pivot ke Roblox Lua, lalu bot/web/AI.",
    },
  },
  {
    year: "2026",
    title: "Web, bot, automasi, AI/LLM & agent",
    paragraphs: [
      "Musidol bot musik Telegram; portofolio bahasa Indonesia/Inggris; kurikulum harian AI engineering; agent-playbook; Kawi-100M; Kawi-200M; dan Jekoor 80M. Skala realistis turun ke tangga 50M→100M→200M.",
      "Kawi-200M di-reset, dikembangkan sampai 2B korpus, lalu di-archive/dihapus setelah audit. Kawi-100M menjadi freeze aktif; agent-playbook rilis; repo jekoor-pipeline kemudian dihapus, sementara tokenizer dan Jekoor/Jekoor publik; klaster eksperimen: jekoor-corpus, jekoor-tokens, dan jekoor-50m saling terhubung sebagai bahan uji coba pipeline dan racikan Kaggle. Tidak berhubungan dengan Jekoor 80M. Arsip, in progress, bukan rilis final.",
    ],
    tags: ["Musidol", "LLM", "agents", "Kawi", "Jekoor", "portfolio"],
    projectSlugs: [
      "portfolio-sites",
      "musidol",
      "agent-playbook",
      "kawi-100m",
      "kawi-200m",
      "jekoor-80m",
      "jekoor",
    ],
    fieldNote: {
      label: "Field note / 2026",
      problem: "0.5B–1.5B+ terlalu jauh dengan kuota free tier; Kawi-200M OOM di konfigurasi lebih besar dan audit 5.2/10.",
      decision: "Turun ke tangga 50M/100M/200M; Kawi-200M di-archive & dihapus; pindah ke Jekoor dan agent-playbook.",
      open: true,
    },
  },
];

export const decisionLog = [
  "Pivot 0.5B–1.5B+ → tangga 50M/100M/200M.",
  "Archive & drop Kawi-200M setelah audit 5.2/10.",
  "Jekoor: library/tools matang + re-pretrain, bukan menulis semuanya.",
  "CPU test/lint ke GitHub Actions; Kaggle untuk training/benchmark.",
  "Tokenisasi ditahan sampai fix kritis (privat).",
];