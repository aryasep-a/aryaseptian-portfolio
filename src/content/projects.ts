export type ProjectStatus =
  | "freeze"
  | "archived"
  | "active"
  | "private"
  | "legacy"
  | "stopped"
  | "foundation";

export type Confidence = "verified" | "estimated" | "private" | "archived" | "pending";

export interface Metric {
  label: string;
  value: string;
  note?: string;
  confidence?: Confidence;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectMeta {
  slug: string;
  index: string;
  title: string;
  eyebrow: string;
  status: ProjectStatus;
  statusLabel: string;
  visibility: string;
  year: string;
  scope: string;
  summary: string;
  verdict: string;
  tags: string[];
  stack: string[];
  metrics: Metric[];
  links: ProjectLink[];
  demoLink?: ProjectLink;
  featured?: boolean;
  updated: string;
  privacy?: string;
  privacyEn?: string;
}

export const projects: ProjectMeta[] = [
  {
    slug: "kawi-100m",
    index: "01",
    title: "Kawi-100M",
    eyebrow: "LLM · from scratch",
    status: "freeze",
    statusLabel: "Aktif · Freeze",
    visibility: "Publik",
    year: "2026",
    scope: "Model 100M · Indonesia–Inggris",
    summary:
      "Model 100M berbahasa Indonesia–Inggris yang dilatih dari nol: korpus, tokenizer, pretraining, SFT, evaluasi, dan ekspor bobot. Base dan Instruct eksperimen sudah terbit.",
    verdict:
      "Siklus end-to-end selesai. Base dan Instruct terbit publik, tapi instruction-following masih lemah — dan itu ditulis terbuka, bukan disembunyikan.",
    tags: ["From scratch", "Bilingual", "Released"],
    stack: ["Python", "PyTorch", "BPE", "Llama-style", "SFT", "Eval"],
    updated: "30 Desember 2026",
    featured: true,
    metrics: [
      { label: "Params", value: "100M", confidence: "verified" },
      {
        label: "Korpus",
        value: "11.73B token",
        note: "11.729.405.914 train token across 12 parts",
        confidence: "verified",
      },
      { label: "Training tokens", value: "5,24B", confidence: "verified" },
      { label: "Pretraining steps", value: "10.000", confidence: "verified" },
      {
        label: "Val loss",
        value: "2,3052",
        note: "held-out eval 2,3367",
        confidence: "verified",
      },
      { label: "SFT pairs", value: "28.598", note: "empat iterasi", confidence: "verified" },
      {
        label: "Base code / MC evals",
        value: "0,0 / 0,39% / 26,2%",
        note: "HumanEval / MBPP / MMLU-eng",
        confidence: "verified",
      },
      {
        label: "Instruct bpb",
        value: "0,8909 → 0,8564",
        note: "2M held-out tokens",
        confidence: "verified",
      },
    ],
    links: [
      { label: "GitHub Kawi-100M", href: "https://github.com/aryasep-a/Kawi-100M" },
      { label: "HF Base", href: "https://huggingface.co/KawiLM/kawi-100m" },
      { label: "HF Instruct", href: "https://huggingface.co/KawiLM/kawi-100m-instruct" },
      { label: "Dataset kawi-corpus", href: "https://huggingface.co/datasets/KawiLM/kawi-corpus" },
      { label: "Tokenizer dataset", href: "https://huggingface.co/datasets/KawiLM/kawi-tokenizer" },
      { label: "Demo Space", href: "https://huggingface.co/spaces/KawiLM/kawi-demo" },
    ],
  },
  {
    slug: "kawi-200m",
    index: "02",
    title: "Kawi-200M",
    eyebrow: "Gen 1 · archived",
    status: "archived",
    statusLabel: "Diarsipkan / dihapus",
    visibility: "Codingan publik",
    year: "2026",
    scope: "~200M · Indonesia",
    summary:
      "Proyek Gen 1 yang di-reset total, dikembangkan sampai korpus 2B dan benchmark 2×T4, lalu di-archive dan dihapus setelah audit penuh. Snapshot codingan v0.2.6 tersedia sebagai zip; repo, bobot, dan korpus penuh tidak dipublikasikan.",
    verdict:
      "Saya berhenti. Audit 5,2/10 dan 27 temuan, beban maintenance, serta batas free tier membuat lanjut lebih mahal daripada berganti ke pendekatan yang lebih efisien. Zip ini snapshot codingan, bukan klaim weights atau corpus rilis.",
    tags: ["Archived", "Kill decision", "Audit", "Snapshot"],
    stack: ["Python", "PyTorch", "DDP", "BPE", "Kaggle", "GitHub Actions"],
    updated: "30 Desember 2026",
    featured: false,
    privacy:
      "Repo dihapus. Zip ini snapshot codingan v0.2.6 (256 KB), bukan repo, bobot, checkpoint, atau korpus penuh. Halaman ini rekonsiliasi keputusan dan temuan.",
    metrics: [
      {
        label: "Train tokens",
        value: "2.202.065.740",
        note: "3.087.026 dokumen · CPU-only, 0 GPU hours",
        confidence: "verified",
      },
      {
        label: "Tokenizer",
        value: "24.576",
        note: "byte-level BPE · unk 0.0 · round-trip 1.0 · 8 special",
        confidence: "verified",
      },
      {
        label: "Throughput 2× T4",
        value: "16.183,3 tok/s",
        note: "mb2_acc8_gc_off · mean",
        confidence: "verified",
      },
      { label: "Peak alloc", value: "8.961 GB", note: "per T4", confidence: "verified" },
      {
        label: "Est. pretrain 2B",
        value: "34–39 jam",
        note: "dari throughput terukur",
        confidence: "estimated",
      },
      { label: "Smoke 50M", value: "198.210.816", note: "unique trainable params", confidence: "verified" },
      { label: "SFT golden", value: "550", note: "record approved", confidence: "verified" },
      {
        label: "Full audit",
        value: "5,2/10",
        note: "99/99 file · 27 temuan (2 Critical, 7 High, 11 Medium, 7 Low)",
        confidence: "verified",
      },
      { label: "Codingan", value: "Zip 256 KB", note: "snapshot v0.2.6 · tanpa weights/korpus penuh", confidence: "verified" },
    ],
    links: [
      { label: "Codingan Kawi-200M (zip)", href: "/artifacts/Kawi-200M-main.zip" },
    ],
  },
  {
    slug: "agent-playbook",
    index: "03",
    title: "agent-playbook",
    eyebrow: "Agent OS · skill library",
    status: "active",
    statusLabel: "Aktif",
    visibility: "Publik",
    year: "2026",
    scope: "60 skill universal",
    summary:
      "Kumpulan 60 skill universal dan project-neutral untuk AI coding agent: prosedur, gate kualitas, dan bukti — bukan prompt instan.",
    verdict:
      "Rilis, lolos validasi skill, pytest 30 passed, dan CI aktif. Ini sistem kerja yang dipakai, bukan sekadar kumpulan tugas kuliah.",
    tags: ["Reusable", "Project-neutral", "CI"],
    stack: ["Agent Skills", "Hermes", "Python", "pytest", "GitHub Actions"],
    updated: "27 Desember 2026",
    featured: false,
    metrics: [
      { label: "Skills", value: "60", confidence: "verified" },
      {
        label: "Kategori",
        value: "19 / 16 / 25",
        note: "core / engineering / ai-ml",
        confidence: "verified",
      },
      { label: "Tests", value: "30 passed", note: "pytest", confidence: "verified" },
      { label: "Standar", value: "agentskills.io", confidence: "verified" },
    ],
    links: [
      { label: "GitHub agent-playbook", href: "https://github.com/aryasep-a/agent-playbook" },
    ],
  },
  {
    slug: "jekoor-80m",
    index: "04",
    title: "Jekoor 80M",
    eyebrow: "GitHub repo · logic model",
    status: "active",
    statusLabel: "Public · logic model",
    visibility: "Publik",
    year: "2026",
    scope: "80M · Indonesia / pipeline",
    summary:
      "Repo GitHub publik Jekoor/Jekoor: pipeline 80M, data smoke 200k, dan uji CPU. Full 2B pretraining, SFT, dan eval belum dijalankan; target model repos belum ada. Ini repo pipeline/logic, bukan checkpoint yang dipublikasikan.",
    verdict:
      "Fondasi pipeline dan smoke sudah ada; jangan dibaca sebagai model 2B yang selesai. Data 200k smoke, bukan target 2B; training full tetap di luar jangkauan ini.",
    tags: ["GitHub", "Public", "80M", "Pipeline", "Smoke"],
    stack: ["Python", "PyTorch", "Transformers", "Accelerate", "TRL", "Kaggle"],
    updated: "30 Desember 2026",
    featured: true,
    privacy:
      "Repo Jekoor/Jekoor publik (MIT). Data smoke 200k ada. Data 2B publik (in progress) di Hugging Face Jekoor. Pretraining penuh belum dijalankan; target repos jekoor-80m-base-2b, checkpoints, dan sft-2b belum ada. Tanpa weights/checkpoints atau korpus penuh.",
    privacyEn:
      "Repo Jekoor/Jekoor is public (MIT). 200k smoke data exists. 2B data is public (in progress) on Hugging Face under Jekoor. Full pretraining has not been run yet; target repos jekoor-80m-base-2b, checkpoints, and sft-2b do not exist. No weights/checkpoints or full corpus.",
    metrics: [
      { label: "Params", value: "79.842.048", note: "80M · tied embeddings", confidence: "verified" },
      { label: "Smoke data", value: "200k", note: "198.656 train / 272.384 holdout", confidence: "verified" },
      { label: "Smoke train", value: "Passing", note: "5→12 steps · BPB ≈1.90", confidence: "verified" },
      { label: "Full 2B train/SFT/eval", value: "Not run", confidence: "verified" },
      { label: "SFT dataset", value: "PENDING", note: "belum publik di HF Jekoor; 50.103 sampel / ~71% human-labeled belum bisa diverifikasi", confidence: "pending" },
    ],
    links: [
      { label: "GitHub Jekoor/Jekoor", href: "https://github.com/Jekoor/Jekoor" },
      { label: "HF Jekoor 80M data 2B", href: "https://huggingface.co/Jekoor/jekoor-80m-data-2b" },
      { label: "HF Jekoor org", href: "https://huggingface.co/Jekoor" },
    ],
  },
  {
    slug: "jekoor",
    index: "05",
    title: "jekoor-pipeline",
    eyebrow: "GitHub repo · publik",
    status: "active",
    statusLabel: "Public · GitHub repo",
    visibility: "Publik",
    year: "2026",
    scope: "Pipeline code + tokenizer",
    summary:
      "Repo GitHub publik Jekoor/jekoor-pipeline: corpus cleaning, tokenizer artifact, dan jalur tokenization lewat Kaggle CPU + GitHub Actions. Ini repo pipeline, bukan repo model LM. Jekoor/Jekoor (logic model) publik; data smoke 200k dan uji CPU sudah ada, full 2B training belum dijalankan. Klaster eksperimen: jekoor-pipeline, jekoor-corpus, jekoor-tokens, dan jekoor-50m saling terhubung sebagai bahan uji coba pipeline dan racikan Kaggle. Tidak berhubungan dengan Jekoor 80M. Publik, in progress, bukan rilis final.",
    verdict:
      "Repo GitHub publik; pipeline logic final (131 tests, ruff clean), tokenizer publik. Repo ini bukan LM repo dan tanpa weights/checkpoints. Jekoor/Jekoor (logic model) publik; full 2B training/SFT/eval belum dijalankan. Fokus sekarang pipeline/tokenisasi. Corpus & tokens publik (in progress), eksperimen pipeline untuk uji coba racikan di Kaggle. Bukan rilis final.",
    tags: ["GitHub", "Public", "Pipeline", "Tokenization", "CI"],
    stack: ["DataTrove", "Kaggle CPU", "GitHub Actions", "BPE", "JAX/Levanter (eksperimen)"],
    updated: "27 Desember 2026",
    featured: true,
    privacy:
      "Repo GitHub publik Jekoor/jekoor-pipeline (MIT) + tokenizer publik. Jekoor/Jekoor (logic model) publik; full training belum dijalankan. Corpus & tokens publik (in progress), eksperimen pipeline untuk uji coba racikan di Kaggle. Bukan rilis final. Tanpa weights/checkpoints atau korpus penuh.",
    privacyEn:
      "Repo GitHub public Jekoor/jekoor-pipeline (MIT) + tokenizer public. Jekoor/Jekoor (logic model) public; full training has not been run. Corpus & tokens are public (in progress), pipeline experiments for Kaggle trials. Not a final release. No weights/checkpoints or full corpus.",
    metrics: [
      { label: "Repo", value: "GitHub publik", note: "Jekoor/jekoor-pipeline", confidence: "verified" },
      { label: "Pipeline", value: "Aktif", note: "code repo", confidence: "verified" },
      { label: "Tests", value: "131 passed", confidence: "verified" },
      { label: "Tokenizer", value: "32.832", note: "artifact publik", confidence: "verified" },
      { label: "Logic model", value: "Public · 200k smoke", note: "Jekoor/Jekoor; full 2B not run", confidence: "verified" },
      { label: "Corpus", value: "Public · in progress", note: "jekoor-corpus; pipeline experiment", confidence: "verified" },
      { label: "Tokens", value: "Public · in progress", note: "jekoor-tokens; pipeline experiment", confidence: "verified" },
    ],
    links: [
      { label: "GitHub repo jekoor-pipeline", href: "https://github.com/Jekoor/jekoor-pipeline" },
      { label: "HF tokenizer", href: "https://huggingface.co/Jekoor/jekoor-tokenizer-32k" },
      { label: "HF Jekoor corpus", href: "https://huggingface.co/Jekoor/jekoor-corpus" },
      { label: "HF Jekoor tokens", href: "https://huggingface.co/Jekoor/jekoor-tokens" },
      { label: "GitHub jekoor-50m", href: "https://github.com/Jekoor/jekoor-50m" },
      { label: "HF Jekoor org", href: "https://huggingface.co/Jekoor" },
    ],
  },
  {
    slug: "portfolio-sites",
    index: "06",
    title: "Portfolio website",
    eyebrow: "Web · portfolio / Vercel",
    status: "active",
    statusLabel: "Aktif · satu repo diarsipkan",
    visibility: "Publik",
    year: "2026",
    scope: "Dua repo / situs dwibahasa",
    summary:
      "Dua repo publik dan situs dwibahasa di Vercel. aryaseptian-portfolio aktif; arya-site diarsipkan. Demo Kawi ada di HF Space kawi-demo.",
    verdict:
      "Fondasi publik yang aktif untuk identitas dan dokumentasi. Site ini adalah rebuild Blueprint dari nol; repo lama tetap ada di history.",
    tags: ["Web", "Vercel", "Bilingual", "Static / Next"],
    stack: ["Next.js", "TypeScript", "CSS", "Vercel", "GitHub"],
    updated: "27 Desember 2026",
    metrics: [
      { label: "Repo", value: "2", note: "portfolio + arya-site", confidence: "verified" },
      { label: "Hosting", value: "Vercel", note: "production + preview", confidence: "verified" },
      { label: "Bahasa", value: "ID / EN", note: "metadata dan kontak", confidence: "verified" },
    ],
    links: [
      { label: "GitHub aryasep-a/aryaseptian-portfolio", href: "https://github.com/aryasep-a/aryaseptian-portfolio" },
      { label: "GitHub aryasep-a/arya-site", href: "https://github.com/aryasep-a/arya-site" },
      { label: "HF Space demo Kawi", href: "https://huggingface.co/spaces/KawiLM/kawi-demo" },
    ],
  },
  {
    slug: "musidol",
    index: "07",
    title: "Musidol",
    eyebrow: "Bot · voice chat / music",
    status: "active",
    statusLabel: "Built · product",
    visibility: "Produk",
    year: "2026",
    scope: "Telegram music / voice chat",
    summary:
      "Bot musik untuk voice chat Telegram; bagian dari bot & automasi 2026. Pernah dibangun sebagai produk/karya bot.",
    verdict:
      "Paten bot/automasi yang saya bangun selama fase 2026. Tidak ada publik repo yang saya tunjukkan; ini catatan produk, bukan claim deployment.",
    tags: ["Telegram", "Music", "Voice chat", "Bot"],
    stack: ["Telegram Bot API", "Node/Python (eksperimen)", "Automation"],
    updated: "27 Desember 2026",
    privacy: "Produk/karya bot; tidak ada publik repo yang dipublikasikan.",
    metrics: [],
    links: [],
  },
  {
    slug: "roblox-tools",
    index: "08",
    title: "Alat Roblox",
    eyebrow: "Roblox / Lua tools",
    status: "legacy",
    statusLabel: "Legacy · experience",
    visibility: "Tidak dipublikasikan",
    year: "2025",
    scope: "Panel musik / emote / toko",
    summary:
      "Sistem siap jual di Roblox Studio/Lua untuk solo developer: panel musik, emote, dan toko. Pengalaman lama, bukan fokus utama.",
    verdict:
      "Fondasi pemahaman sistem dan pembayaran/fitur dalam game. Tidak jadi fokus utama setelah pivot ke bot/web/AI.",
    tags: ["Roblox", "Lua", "Tools", "Legacy"],
    stack: ["Roblox Studio", "Lua", "Game systems"],
    updated: "27 Desember 2026",
    privacy: "Pengalaman lama; tidak ada repo publik yang dipublikasikan.",
    metrics: [],
    links: [],
  },
  {
    slug: "godot-go",
    index: "09",
    title: "Game Godot & Go",
    eyebrow: "Game dev · experiment",
    status: "stopped",
    statusLabel: "Stopped · experiment",
    visibility: "Tidak dipublikasikan",
    year: "2025",
    scope: "Godot / Go",
    summary:
      "Eksperimen game di Godot dan Go; berhenti sebelum selesai dan beralih ke ekosistem lain. Pelajaran: fokus lebih penting daripada menambah ekosistem.",
    verdict:
      "Stop adalah keputusan yang tepat ketika fokus bergeser. Tidak ada game yang saya jadikan portofolio utama.",
    tags: ["Godot", "Go", "Game", "Stopped"],
    stack: ["Godot", "Go", "Game experiments"],
    updated: "27 Desember 2026",
    privacy: "Eksperimen berhenti; tidak ada repo publik yang dipublikasikan.",
    metrics: [],
    links: [],
  },
  {
    slug: "web-exploration",
    index: "10",
    title: "Eksplorasi web modern",
    eyebrow: "Web · learning / foundation",
    status: "foundation",
    statusLabel: "Foundation · learning",
    visibility: "Tidak dipublikasikan",
    year: "2024",
    scope: "PHP / Python / React / Tailwind",
    summary:
      "Praktik langsung dengan PHP, Python, React, dan Tailwind untuk memahami cara komponen saling terhubung. Fondasi untuk web, bot, dan otomasi berikutnya.",
    verdict:
      "Fondasi, bukan produk. Yang tersisa adalah cara saya membedakan frontend, backend, dan data.",
    tags: ["PHP", "Python", "React", "Tailwind", "Fondasi"],
    stack: ["PHP", "Python", "React", "Tailwind"],
    updated: "27 Desember 2026",
    privacy: "Fondasi belajar; tidak ada repo publik yang dipajang.",
    metrics: [],
    links: [],
  },
  {
    slug: "bot-telegram",
    index: "11",
    title: "Bot Telegram kustom",
    eyebrow: "Bot · service / foundation",
    status: "foundation",
    statusLabel: "Foundation · service",
    visibility: "Tidak dipublikasikan",
    year: "2023",
    scope: "First bot / fork / rewrite / custom",
    summary:
      "Bot pertama dibaca dari repo open-source, dipelajari tiap file, lalu ditulis ulang sampai mandiri. Lalu layanan bot kustom.",
    verdict:
      "Pola kerja yang saya pakai sampai sekarang: baca, pahami, tulis ulang, uji, lalu pakai untuk kebutuhan nyata.",
    tags: ["Telegram", "Python", "JS", "Custom bot"],
    stack: ["Python", "JavaScript", "Telegram Bot API"],
    updated: "27 Desember 2026",
    privacy: "Fondasi/layanan lama; tidak ada repo publik yang dipajang.",
    metrics: [],
    links: [],
  },
  {
    slug: "toko-online",
    index: "12",
    title: "Toko online & HTML/CSS",
    eyebrow: "Web · early experiment",
    status: "foundation",
    statusLabel: "Foundation · early",
    visibility: "Tidak dipublikasikan",
    year: "2020",
    scope: "Vokasional / HTML/CSS / API",
    summary:
      "Sekolah vokasional HTML/CSS: portofolio, kartu web, halaman kecil. Toko online berhenti di stok dan pembayaran karena belum memahami API.",
    verdict:
      "Stuck pertama yang mengajarkan pentingnya API/backend. Bukan produk; ini fondasi cara saya membaca sistem.",
    tags: ["HTML/CSS", "Vokasional", "API", "Early"],
    stack: ["HTML", "CSS", "HTTP/API basics"],
    updated: "27 Desember 2026",
    privacy: "Eksperimen awal; tidak ada repo publik yang dipublikasikan.",
    metrics: [],
    links: [],
  },
];

export function getProject(slug: string): ProjectMeta | undefined {
  return projects.find((project) => project.slug === slug);
}

const spotlightOrder = [
  "kawi-100m",
  "jekoor-80m",
  "portfolio-sites",
];

export const spotlightProjects = spotlightOrder
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is ProjectMeta => Boolean(project));

export const allProjects = projects;