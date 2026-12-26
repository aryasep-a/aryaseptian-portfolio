export const site = {
  name: "Arya Septian Anggara",
  shortName: "Arya",
  role: "LLM builder / AI-ML engineer",
  location: "Indonesia",
  email: "aryasep.anggara@gmail.com",
  url: "https://aryaseptian.my.id",
  updated: "27 Desember 2026",
  edition: "Edisi 2027",
  bio: "Saya membangun model bahasa kecil dari nol dan menuliskan keputusan, angka, dan batasnya. Fokus: pretraining, kurasi korpus, tokenizer, SFT, benchmark GPU/TPU dengan budget nol — plus catatan retrieval/agent.",
};

export const socials = [
  {
    label: "GitHub",
    handle: "aryasep-a",
    href: "https://github.com/aryasep-a",
    group: "Profil",
  },
  {
    label: "Hugging Face",
    handle: "aryasptn-a",
    href: "https://huggingface.co/aryasptn-a",
    group: "Profil",
  },
  {
    label: "Reddit",
    handle: "u/aryasep-a",
    href: "https://www.reddit.com/u/aryasep-a",
    group: "Profil",
  },
  {
    label: "Telegram",
    handle: "aryaseptian",
    href: "https://t.me/aryaseptian",
    group: "Chat",
  },
  {
    label: "Discord",
    handle: "aryaseptian.a",
    href: "https://discord.com/users/1415594328826450011",
    group: "Chat",
  },
  {
    label: "Instagram",
    handle: "aryasptn.a",
    href: "https://instagram.com/aryasptn.a",
    group: "Visual",
  },
];

export const orgs = [
  {
    label: "KawiLM",
    handle: "org",
    href: "https://huggingface.co/KawiLM",
  },
  {
    label: "Jekoor",
    handle: "org",
    href: "https://huggingface.co/Jekoor",
  },
];

export const nav = [
  { label: "Karya", href: "/work" },
  { label: "Jejak", href: "/journey" },
  { label: "Sistem", href: "/system" },
  { label: "Setup", href: "/uses" },
  { label: "Kontak", href: "/contact" },
];

export const principles = [
  {
    id: "01",
    title: "Zero-budget builder",
    text: "Kuota gratis dan infrastruktur publik bukan alasan untuk menyembunyikan biaya. Batas itu dirancang sejak awal: apa yang dilatih di GPU, apa yang diproses di CPU, dan mana yang dulu tidak masuk jalur.",
  },
  {
    id: "02",
    title: "Evidence over hype",
    text: "Setiap angka dan klaim punya sumber. Yang tidak bisa dilacak diberi label ESTIMATED, UNVERIFIED, atau tidak dicantumkan. Hasil yang jujur lebih berguna daripada yang terlihat hebat.",
  },
  {
    id: "03",
    title: "Solo-team discipline",
    text: "Branch per fitur/kategori, PR, linting/CI otomatis, dan keputusan diperbarui di tempat. Proyek solo tetap butuh disiplin rekayasa, bukan sekadar semangat.",
  },
  {
    id: "04",
    title: "Cross-platform by default",
    text: "Kode dan pipeline dirancang untuk jalan di Termux, PC, Kaggle, dan GitHub Actions. Lingkatan adalah bagian dari desain, bukan pelengkap.",
  },
] as const;