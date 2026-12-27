export type JekoorVersionRow = {
  category: string;
  version: string;
  actual: string;
  note: string;
};

export const jekoorVersionRows: JekoorVersionRow[] = [
  {
    category: "Pipeline",
    version: "0.4.0-dev",
    actual: "pyproject 0.4.0 / docs 0.4.0-dev",
    note:
      "Target final: align docs ke 20–50B kalau 100B adalah target. Ini planning item, belum diubah.",
  },
  {
    category: "Tokenizer",
    version: "0.1.8-sample",
    actual: "HF v2.0.0",
    note:
      "Skema versi planning; metadata HF actual tetap v2.0.0. Token public promotion terpisah.",
  },
  {
    category: "Tokens",
    version: "0.1.0 <20B · 0.2.0 20B · 0.3.0 30B · … · 1.0.0 100B",
    actual: "planning / evaluation gate",
    note:
      "`0.1.0 <20B` adalah starting range asumsi; kalau titik nanti beda, koreksi.",
  },
  {
    category: "Corpus",
    version: "0.1.0 10M docs · 0.2.0 20M · … · 1.0.0 100M docs",
    actual: "planning / evaluation gate",
    note:
      "Dataset public setelah kriteria terpenuhi dan lolos 0.1.0. Aturan 10M docs/public promotion di bawah.",
  },
];

export const jekoorActualMetadata =
  "Pipeline pyproject 0.4.0 / docs 0.4.0-dev; tokenizer HF v2.0.0; datasets pre-1.0.0. Ini planning/evaluation gate, belum diubah.";

export const jekoorPublicPromotion =
  "Dataset langsung public setelah kriteria terpenuhi dan lolos 0.1.0. Di 10M docs, public corpus hanya `0.1.0-dev` — bukan `0.1.0` — karena quota private HF 100GB. Mapping private tetap `0.1.0`; public promotion/quota/owner check tetap perlu. Token public promotion masih terpisah.";