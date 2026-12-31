export type NoteVisibility = "Publik" | "Privat / ringkas";

export interface FieldNote {
  slug: string;
  index: string;
  year: string;
  title: string;
  problem: string;
  root: string;
  decision: string;
  tags: string[];
  visibility: NoteVisibility;
  projectSlugs?: string[];
}

export const fieldNotes: FieldNote[] = [
  {
    slug: "2020-toko-online-stuck",
    index: "01",
    year: "2020",
    title: "Toko online stuck di stok & pembayaran",
    problem:
      "Toko online berhenti saat perlu manajemen stok dan pembayaran; belum memahami cara kerja API.",
    root:
      "Batas backend/API dan data; frontend HTML/CSS belum cukup untuk sistem transaksi.",
    decision:
      "Belajar bertahap ke JavaScript/Python dan konsep backend, lalu kembali ke proyek yang lebih kecil.",
    tags: ["HTML/CSS", "API", "2020"],
    visibility: "Publik",
    projectSlugs: ["toko-online"],
  },
  {
    slug: "2025-godot-go-stop",
    index: "02",
    year: "2025",
    title: "Godot/Go berhenti sebelum selesai",
    problem:
      "Eksperimen game di Godot dan Go tidak selesai sebelum fokus bergeser.",
    root:
      "Membuka terlalu banyak ekosistem bersamaan; fokus tidak jelas.",
    decision:
      "Stop dan pindah ke Roblox Lua untuk sistem nyata; kemudian bot/web/AI.",
    tags: ["Godot", "Go", "game", "2025"],
    visibility: "Publik",
    projectSlugs: ["godot-go"],
  },
  {
    slug: "2026-scale-0-5b-1-5b",
    index: "03",
    year: "2026",
    title: "Skala 0.5B–1.5B+ terlalu jauh",
    problem:
      "Rencana awal model from-scratch 0.5B–1.5B+ tanpa compute pribadi.",
    root:
      "Gap besar antara ambisi dan kuota free tier / compute yang tersedia.",
    decision:
      "Turun ke tangga 50M → 100M → 200M dengan fondasi data/korpus bersih.",
    tags: ["Strategi", "Compute", "2026"],
    visibility: "Publik",
    projectSlugs: ["kawi-100m", "kawi-200m", "jekoor"],
  },
  {
    slug: "2026-kawi-200m-2x-t4-oom",
    index: "04",
    year: "2026",
    title: "Kawi-200M OOM di konfigurasi lebih besar",
    problem:
      "mb4_acc4_gc_off dan mb8_acc2_gc_off OOM; gc_on lambat (13.0–13.8k tok/s).",
    root:
      "Batas VRAM per T4 dan overhead recomputation.",
    decision:
      "Pakai mb2_acc8_gc_off (16.183,3 tok/s) untuk benchmark; jangan pakai konfigurasi OOM sebagai angka utama.",
    tags: ["Kawi-200M", "Benchmark", "OOM", "2026"],
    visibility: "Publik",
    projectSlugs: ["kawi-200m"],
  },
  {
    slug: "2026-kawi-200m-audit-5-2-10",
    index: "05",
    year: "2026",
    title: "Audit Kawi-200M: 5.2/10 dan 27 temuan",
    problem:
      "Audit 99/99 file menemukan 27 temuan dan skor 5.2/10; ada risiko progres hilang saat sesi terputus.",
    root:
      "Upload checkpoint tidak atomic, TokenDataset belum shard-aware, skip step GradScaler, dan weights_only=False.",
    decision:
      "Berhenti/meng-archive Kawi-200M setelah audit; pakai hasil auditnya untuk memperkuat proses di proyek berikutnya.",
    tags: ["Kawi-200M", "Audit", "Reliability", "2026"],
    visibility: "Publik",
    projectSlugs: ["kawi-200m"],
  },
  {
    slug: "2026-quota-efficiency",
    index: "06",
    year: "2026",
    title: "Kuota GPU/TPU habis untuk test/lint",
    problem:
      "Kuota GPU/TPU free tier habis kalau dipakai untuk test/lint ringan.",
    root:
      "Jalur CPU vs akselerator belum dipisah.",
    decision:
      "CPU test/lint ke GitHub Actions; Kaggle GPU/TPU khusus training dan benchmark.",
    tags: ["Process", "Compute", "2026"],
    visibility: "Publik",
    projectSlugs: ["agent-playbook", "kawi-200m"],
  },
  {
    slug: "2026-jekoor-strategy",
    index: "07",
    year: "2026",
    title: "Jekoor: strategi berubah",
    problem:
      "Menulis semua pipeline dari nol terlalu mahal untuk waktu/eksplorasi.",
    root:
      "Strategi bergeser ke library/tools yang matang, re-pretrain, dan tangga 50M→100M→200M.",
    decision:
      "Terapkan strategi Jekoor; repo pipeline publik, Klaster eksperimen: jekoor-pipeline, jekoor-corpus, jekoor-tokens, dan jekoor-50m saling terhubung sebagai bahan uji coba pipeline dan racikan Kaggle. Tidak berhubungan dengan Jekoor 80M. Publik, in progress, bukan rilis final.",
    tags: ["Jekoor", "Strategi", "Publik"],
    visibility: "Publik",
    projectSlugs: ["jekoor"],
  },
  {
    slug: "2026-jekoor-pipeline",
    index: "08",
    year: "2026",
    title: "jekoor-pipeline: GitHub repo publik",
    problem:
      "Repo GitHub publik Jekoor/jekoor-pipeline; repo Jekoor (logic model) publik; full 2B training not run; Klaster eksperimen: jekoor-pipeline, jekoor-corpus, jekoor-tokens, dan jekoor-50m saling terhubung sebagai bahan uji coba pipeline dan racikan Kaggle. Tidak berhubungan dengan Jekoor 80M. Publik, in progress, bukan rilis final.",
    root:
      "Batas publikasi: kode pipeline dan tokenizer artifact bisa dipublikasikan; data training belum.",
    decision:
      "Jaga repo jekoor-pipeline + tokenizer publik; Jekoor logic model publik, full 2B training not run; Klaster eksperimen: jekoor-pipeline, jekoor-corpus, jekoor-tokens, dan jekoor-50m saling terhubung sebagai bahan uji coba pipeline dan racikan Kaggle. Tidak berhubungan dengan Jekoor 80M. Publik, in progress, bukan rilis final.",
    tags: ["Jekoor", "Pipeline", "Publik"],
    visibility: "Publik",
    projectSlugs: ["jekoor"],
  },
  {
    slug: "2026-jekoor-corpus",
    index: "09",
    year: "2026",
    title: "Korpus Jekoor: privat",
    problem:
      "Pemrosesan korpus internal untuk ladder 50M→100M→200M.",
    root:
      "Proses berat berbasis CPU; detail pipeline dan hasil internal tidak perlu publik.",
    decision:
      "Publikasikan pipeline/tokenizer; Klaster eksperimen: jekoor-pipeline, jekoor-corpus, jekoor-tokens, dan jekoor-50m saling terhubung sebagai bahan uji coba pipeline dan racikan Kaggle. Tidak berhubungan dengan Jekoor 80M. Publik, in progress, bukan rilis final. Tokenizer model tetap publik.",
    tags: ["Jekoor", "Corpus", "Privat"],
    visibility: "Privat / ringkas",
    projectSlugs: ["jekoor"],
  },
];

export const noteCounts = {
  public: fieldNotes.filter((note) => note.visibility === "Publik").length,
  private: fieldNotes.filter((note) => note.visibility !== "Publik").length,
};