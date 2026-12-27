import type { Confidence } from "@/content/projects";

export interface ComputeItem {
  name: string;
  specs: string;
  quota: string;
  use: string;
  note: string;
}

export const computeItems: ComputeItem[] = [
  {
    name: "Kaggle GPU · T4 ×2",
    specs: "2× T4",
    quota: "~30 jam/minggu · 12 jam/sesi",
    use: "Pretraining, DDP, mixed precision FP16 + SDPA, dan matrix benchmark.",
    note: "Akselerator utama untuk pelatihan dan benchmark.",
  },
  {
    name: "Kaggle TPU · fifth-gen",
    specs: "TPU fifth-gen",
    quota: "~20 jam/minggu · 9 jam/sesi",
    use: "Eksperimen perbandingan stack modern (JAX + Levanter, BF16).",
    note: "Jalur disiapkan/dipakai untuk eksperimen; bukan klaim produksi.",
  },
  {
    name: "Kaggle CPU-only",
    specs: "CPU",
    quota: "Tanpa kuota mingguan · 12 jam/sesi",
    use: "Scale-up korpus dan pipeline DataTrove (0 GPU hours).",
    note: "Untuk proses berat berbasis CPU.",
  },
  {
    name: "GitHub Actions · CI",
    specs: "CI / CPU",
    quota: "Reusable workflow",
    use: "Unit test CPU (pytest), linting (ruff), validasi skill, dan trigger workflow Kaggle.",
    note: "Mencegah kuota GPU terbuang untuk kerja CPU.",
  },
];

export const platforms = [
  {
    name: "Hugging Face Hub",
    use: "Model (safetensors), dataset korpus, tokenizer, dan demo interaktif (Spaces).",
  },
  {
    name: "Vercel",
    use: "Hosting produksi portofolio dan serverless bila perlu.",
  },
  {
    name: "Android Termux + PC",
    use: "Lokal, rapid prototip, dan workflow lintas platform.",
  },
  {
    name: "Hermes Agent",
    use: "Orkestrasi agent coding dengan skill library agent-playbook.",
  },
];

export interface Benchmark {
  label: string;
  value: string;
  note: string;
  confidence: Confidence;
}

export const benchmarks: Benchmark[] = [
  {
    label: "Kawi-200M · 2× T4",
    value: "16.183,3 tok/s",
    note: "mb2_acc8_gc_off · mean · 25 Des 2026",
    confidence: "verified",
  },
  {
    label: "Kawi-200M · estimasi pretrain 2B",
    value: "34–39 jam",
    note: "dari throughput terukur · estimasi",
    confidence: "estimated",
  },
  {
    label: "jekoor-pipeline",
    value: "GitHub public",
    note: "repo GitHub + tokenizer public; logic model public but not started; corpus/tokens private",
    confidence: "verified",
  },
];

export const tooling = [
  "Python",
  "PyTorch",
  "JAX / Levanter (eksperimen)",
  "DataTrove",
  "BPE / tokenizer",
  "Hugging Face Hub",
  "GitHub Actions",
  "Vercel",
  "Android Termux",
  "Hermes Agent",
];