export type PhaseTone = "build" | "decide" | "learn" | "private";

export interface Phase {
  period: string;
  title: string;
  text: string;
  tags: string[];
  tone: PhaseTone;
}

export const phases: Phase[] = [
  {
    period: "Nov 2026",
    title: "Laskar kecil",
    text: "Custom scripting Roblox untuk kebutuhan solo developer, plus visual storytelling short-form dengan identitas visual bergaya 3D chibi vinyl / pixel-art. Ini masih di luar jalan AI, tetapi melatih cara mendesain pengalaman dan berpikir terbatas.",
    tags: ["Dasar", "Kreatif"],
    tone: "learn",
  },
  {
    period: "Awal Des 2026",
    title: "Fondasi & pivot",
    text: "Kurikulum harian: Python fundamental, arsitektur LLM, dan standar industri modern. Awalnya saya merencanakan model from-scratch 0.5B–1.5B+ tanpa compute pribadi. Setelah jujur soal gap antara ambisi dan kuota, strategi berubah jadi tangga 50M → 100M → 200M dengan fondasi data/korpus yang bersih.",
    tags: ["Belajar", "Strategi"],
    tone: "decide",
  },
  {
    period: "Des 2026",
    title: "Kawi-100M",
    text: "Model 100M Indonesia–Inggris dilatih dari nol: BPE tokenizer, korpus 11.73B token, pretraining 10.000 langkah, SFT 28.598 pasangan, evaluasi, dan ekspor. Base v0.5.0 dan Instruct v1.0.0 (eksperimen) terbit, dan demo Space-nya publik.",
    tags: ["Publik", "Build"],
    tone: "build",
  },
  {
    period: "23–27 Des 2026",
    title: "Kawi-200M & audit",
    text: "Repo di-reset total untuk proyek Gen 1 ~200M. Korpus 2B selesai di CPU (2.202.065.740 token / 3.087.026 dokumen), benchmark 2×T4 selesai, smoke 50M dan SFT golden v2.1.0 dikunci. Audit 99/99 file memberi 5.2/10 dan 27 temuan. Pada 27 Des, proyek di-archive dan dihapus.",
    tags: ["Build", "Audit", "Decision"],
    tone: "decide",
  },
  {
    period: "25 Des 2026",
    title: "agent-playbook",
    text: "Dari pengalaman stuck dan audit sendirian, saya bangun sistem kerja reusable untuk AI coding agent: 60 skill universal di tiga kategori, mengikuti agentskills.io, lolos validasi, pytest 30 passed, dan CI aktif. Reles v1.0.0.",
    tags: ["Publik", "Build"],
    tone: "build",
  },
  {
    period: "25–27 Des 2026",
    title: "Jekoor (privat)",
    text: "Strategi baru: berhenti menulis semua dari nol, pakai library/tools yang matang, dan naik tangga 50M → 100M → 200M dengan satu korpus serta repretrain. Korpus DataTrove diproses di Kaggle CPU; tokenizer 32k jadi artifact publik. Repo di-reset dan strukturnya dibersihkan. Detail internal tidak dipublikasikan.",
    tags: ["Privat", "Strategi"],
    tone: "private",
  },
  {
    period: "27 Des 2026",
    title: "Keputusan",
    text: "Kawi-200M di-archive dan dihapus; sunk cost diputuskan untuk berhenti. Jekoor tetap privat menuju final production, agent-playbook aktif, dan portofolio ini di-rebuild sebagai edisi 2027.",
    tags: ["Decision"],
    tone: "decide",
  },
  {
    period: "2027",
    title: "Edisi ini",
    text: "Portofolio ini dibangun ulang dengan Next.js, memakai domain pribadi, dan mengarsipkan repo lama. Isinya tetap sama: bukti lebih penting daripada tempelan.",
    tags: ["Publik", "Build"],
    tone: "build",
  },
];

export type StuckItem = {
  area: string;
  problem: string;
  cause: string;
  decision: string;
  tags: string[];
};

export const stuckItems: StuckItem[] = [
  {
    area: "Skala Model Awal",
    problem: "Ingin membangun 0.5B–1.5B+ tanpa GPU pribadi.",
    cause: "Gap terlalu besar antara ambisi dan kuota compute free tier.",
    decision: "Turun ke jalur bertahap 50M → 100M → 200M, dengan fondasi data dulu.",
    tags: ["Strategi", "Compute"],
  },
  {
    area: "Kaggle 2× T4 Memory (Kawi-200M)",
    problem: "mb4_acc4_gc_off dan mb8_acc2_gc_off OOM; gc_on lambat (13.0–13.8k tok/s).",
    cause: "Batas VRAM per T4 dan overhead recomputation.",
    decision: "Pakai mb2_acc8_gc_off (16.183,3 tok/s) untuk benchmark.",
    tags: ["Kawi-200M", "Benchmark"],
  },
  {
    area: "Reliabilitas Training (Kawi-200M)",
    problem: "Risiko progres hilang saat sesi Kaggle terputus, bug DDP/sharding, dan tokens_seen meleset.",
    cause: "Upload checkpoint tidak atomic, TokenDataset belum shard-aware, skip step GradScaler, dan weights_only=False.",
    decision: "Full audit (5.2/10, 27 temuan) memunculkan keputusan archive & stop untuk Kawi-200M.",
    tags: ["Kawi-200M", "Reliability"],
  },
  {
    area: "Drift Dokumentasi & Versi (Kawi-200M)",
    problem: "Versi kode vs dokumen tidak sinkron (0.1.6–0.2.6), dan gradient_checkpointing mismatch di eval.",
    cause: "Iterasi cepat tanpa sinkronisasi otomatis.",
    decision: "Jadikan disiplin versioning dan living decisions sebagai pelajaran, bukan sekadar catatan.",
    tags: ["Kawi-200M", "Process"],
  },
  {
    area: "Efisiensi Kuota Compute",
    problem: "Kuota GPU/TPU free tier habis kalau dipakai untuk test/lint ringan.",
    cause: "Jalur CPU vs akselerator belum dipisah.",
    decision: "CPU test/lint ke GitHub Actions; Kaggle GPU/TPU khusus training dan benchmark.",
    tags: ["Process", "Compute"],
  },
  {
    area: "Sunk Cost & Burnout",
    problem: "Terlalu banyak perbaikan P0 menumpuk di satu repo, ditulis sendirian.",
    cause: "Menulis terlalu banyak komponen dari nol sekaligus.",
    decision: "Berani archive & drop Kawi-200M, pindah ke library siap pakai di Jekoor secara privat.",
    tags: ["Decision", "Kesehatan kerja"],
  },
];

export const withheldStuck = {
  title: "Catatan Jekoor — internal, tidak dipublikasikan",
  text: "Empat catatan teknis Jekoor (path mismatch benchmark, stub API TPU, pipeline tokenisasi, dan sumber korpus) sengaja tidak dipublikasikan sesuai pilihan pemilik. Yang dipublikasikan hanya ringkasan strategi dan artifact tokenizer 32k.",
};