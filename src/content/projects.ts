export type StatusKind = "active" | "freeze" | "archived" | "private";
export type Confidence = "verified" | "estimated" | "private" | "archived";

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
  status: StatusKind;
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
  featured?: boolean;
  updated: string;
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
      "Model 100M berbahasa Indonesia–Inggris yang dilatih dari nol: korpus, tokenizer, pretraining, SFT, evaluasi, dan ekspor bobot. Base v0.5.0 dan Instruct v1.0.0 (eksperimen) sudah terbit.",
    verdict:
      "Siklus end-to-end selesai. Base dan Instruct terbit publik, tapi instruction-following masih lemah — dan itu ditulis terbuka, bukan disembunyikan.",
    tags: ["From scratch", "Bilingual", "Released"],
    stack: ["Python", "PyTorch", "BPE", "Llama-style", "SFT", "Eval"],
    updated: "27 Desember 2026",
    featured: true,
    metrics: [
      { label: "Params", value: "100M", confidence: "verified" },
      { label: "Korpus", value: "11.73B token", note: "11,729,405,914 train token across 12 parts", confidence: "verified" },
      { label: "Training tokens", value: "5.24B", confidence: "verified" },
      { label: "Pretraining steps", value: "10,000", confidence: "verified" },
      { label: "Val loss", value: "2.3052", note: "held-out eval 2.3367", confidence: "verified" },
      { label: "SFT pairs", value: "28.598", note: "empat iterasi", confidence: "verified" },
      {
        label: "Base code / MC evals",
        value: "0.0 / 0.39% / 26.2%",
        note: "HumanEval / MBPP / MMLU-eng",
        confidence: "verified",
      },
      {
        label: "Instruct bpb",
        value: "0.8909 → 0.8564",
        note: "2M held-out tokens",
        confidence: "verified",
      },
    ],
    links: [
      { label: "GitHub Kawi-100M", href: "https://github.com/aryasep-a/Kawi-100M" },
      { label: "HF Base v0.5.0", href: "https://huggingface.co/KawiLM/kawi-100m" },
      { label: "HF Instruct v1.0.0", href: "https://huggingface.co/KawiLM/kawi-100m-instruct" },
      { label: "Dataset kawi-corpus", href: "https://huggingface.co/datasets/KawiLM/kawi-corpus" },
      { label: "Tokenizer", href: "https://huggingface.co/KawiLM/kawi-tokenizer" },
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
    visibility: "Tidak dipublikasikan",
    year: "2026",
    scope: "~200M · Indonesia",
    summary:
      "Proyek Gen 1 yang di-reset total, dikembangkan sampai korpus 2B dan benchmark 2×T4, lalu di-archive dan dihapus setelah audit penuh.",
    verdict:
      "Saya berhenti. Audit 5.2/10 dan 27 temuan, beban maintenance, serta batas free tier membuat lanjut lebih mahal daripada berganti ke pendekatan yang lebih efisien.",
    tags: ["Archived", "Kill decision", "Audit"],
    stack: ["Python", "PyTorch", "DDP", "BPE", "Kaggle", "GitHub Actions"],
    updated: "27 Desember 2026",
    metrics: [
      {
        label: "Train tokens",
        value: "2.202.065.740",
        note: "3,087,026 dokumen · CPU-only, 0 GPU hours",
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
      {
        label: "Peak alloc",
        value: "8.961 GB",
        note: "per T4",
        confidence: "verified",
      },
      {
        label: "Est. pretrain 2B",
        value: "34–39 jam",
        note: "dari throughput terukur",
        confidence: "estimated",
      },
      { label: "Smoke 50M", value: "198.210.816", note: "unique trainable params", confidence: "verified" },
      { label: "SFT golden v2.1.0", value: "550", note: "record approved", confidence: "verified" },
      {
        label: "Full audit",
        value: "5.2/10",
        note: "99/99 file · 27 temuan (2 Critical, 7 High, 11 Medium, 7 Low)",
        confidence: "verified",
      },
    ],
    links: [],
  },
  {
    slug: "agent-playbook",
    index: "03",
    title: "agent-playbook",
    eyebrow: "Agent OS · skill library",
    status: "active",
    statusLabel: "Aktif · v1.0.0",
    visibility: "Publik",
    year: "2026",
    scope: "60 skill universal",
    summary:
      "Kumpulan 60 skill universal dan project-neutral untuk AI coding agent: prosedur, gate kualitas, dan bukti — bukan prompt instan.",
    verdict:
      "Reles v1.0.0, lolos validasi skill, pytest 30 passed, dan CI aktif. Ini sistem kerja yang dipakai, bukan kumpulan kuliah.",
    tags: ["Reusable", "Project-neutral", "CI"],
    stack: ["Agent Skills", "Hermes", "Python", "pytest", "GitHub Actions"],
    updated: "27 Desember 2026",
    metrics: [
      { label: "Skills", value: "60", confidence: "verified" },
      { label: "Kategori", value: "19 / 16 / 25", note: "core / engineering / ai-ml", confidence: "verified" },
      { label: "Versi", value: "v1.0.0", confidence: "verified" },
      { label: "Tests", value: "30 passed", note: "pytest", confidence: "verified" },
      { label: "Standar", value: "agentskills.io", confidence: "verified" },
    ],
    links: [
      { label: "GitHub agent-playbook", href: "https://github.com/aryasep-a/agent-playbook" },
    ],
  },
  {
    slug: "jekoor",
    index: "04",
    title: "Jekoor",
    eyebrow: "Privat · strategy",
    status: "private",
    statusLabel: "Privat · final production",
    visibility: "Privat",
    year: "2026",
    scope: "Ladder 50M → 200M",
    summary:
      "Proyek privat: tangga 50M→100M→200M dengan satu korpus dan repretrain, plus pipeline DataTrove. Baru tokenizer 32k yang publik.",
    verdict:
      "Aktif dan privat. Strategi bergeser dari menulis semuanya dari nol ke memakai library/tools yang matang; detail internal sengaja tidak dipublikasikan.",
    tags: ["Private", "Repretrain", "Ladder"],
    stack: ["DataTrove", "Kaggle CPU", "GitHub Actions", "BPE", "JAX/Levanter (eksperimen)"],
    updated: "27 Desember 2026",
    metrics: [
      { label: "Ladder", value: "50M → 100M → 200M", confidence: "verified" },
      { label: "Corpus", value: "DataTrove", note: "ID + EN", confidence: "verified" },
      { label: "Tokenizer", value: "32k", note: "artifact publik di HF", confidence: "verified" },
      { label: "Status", value: "Privat", note: "sampai final production", confidence: "private" },
    ],
    links: [
      { label: "HF Jekoor org", href: "https://huggingface.co/Jekoor" },
      { label: "Tokenizer 32k", href: "https://huggingface.co/Jekoor/jekoor-tokenizer-32k" },
    ],
  },
];

export function getProject(slug: string): ProjectMeta | undefined {
  return projects.find((project) => project.slug === slug);
}