export interface AgentPrinciple {
  id: string;
  title: string;
  text: string;
  practice: string;
}

export const agentPrinciples: AgentPrinciple[] = [
  {
    id: "01",
    title: "Mutual cross-check",
    text: "AI tidak dianggap sumber kebenaran mutlak. Klaim harus dicek ke kode, output command, atau dokumen resmi primer — dan berani menolak kalau bukti bertentangan.",
    practice: "Setelah jawaban besar, minta bukti: file, log, atau output. Tanpa bukti, tandai UNVERIFIED.",
  },
  {
    id: "02",
    title: "Label kepastian eksplisit",
    text: "Pisahkan VERIFIED, ESTIMATED, dan UNVERIFIED. Angka dan status tidak boleh menyamar sebagai fakta hanya karena terdengar yakin.",
    practice: "Setiap metrik punya sumber dan label. Estimasi wajib disebut estimasi.",
  },
  {
    id: "03",
    title: "Autopilot with decision boundary",
    text: "Agent berani eksekusi teknis yang jelas, tetapi wajib berhenti dan bertanya untuk branding, penamaan akun/org, scope dataset, kebijakan publik, dan tradeoff besar kualitas vs compute.",
    practice: "Kebijakan publik dan scope adalah batas, bukan detail teknis.",
  },
  {
    id: "04",
    title: "Living decisions, no bloat",
    text: "Keputusan lama diperbarui di tempat dengan catatan revisi singkat. Jadi menumpuk daftar konflik baru.",
    practice: "Satu keputusan, satu tempat, revisi singkat.",
  },
  {
    id: "05",
    title: "Reusable & project-neutral",
    text: "Skill dan prompt generik tidak mengekang nama repo/path lokal. Daya pakai harus tetap ada proyek berikutnya.",
    practice: "Parameterkan, bukan hard-code.",
  },
  {
    id: "06",
    title: "Parallel audit & verification",
    text: "Pecah pekerjaan independen ke jalur paralel dan wajibkan kriteria verifikasi terukur sebelum menyimpulkan.",
    practice: "Definisi selesai harus terukur, bukan sekadar langsung.",
  },
];

export const loop = [
  "Intake",
  "Verify",
  "Decision boundary",
  "Act",
  "Record",
  "Repeat",
];

export const decisionBoundary = {
  autonomous: [
    "Implementasi teknis yang sudah jelas",
    "Menulis/menjalankan test dan lint",
    "Perbaikan kecil yang bisa direproduksi",
    "Memperbarui dokumentasi internal",
  ],
  ask: [
    "Branding dan penamaan akun/org",
    "Scope dataset dan sumber data",
    "Kebijakan publik / archive / delete",
    "Tradeoff besar kualitas vs compute",
  ],
};

export const agentPlaybook = {
  version: "v1.0.0",
  skills: 60,
  tests: 30,
  href: "https://github.com/aryasep-a/agent-playbook",
};