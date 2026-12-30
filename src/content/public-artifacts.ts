export type PublicArtifact = {
  label: string;
  kind: "Model" | "Dataset" | "Space" | "Repo" | "Tokenizer";
  href: string;
  note: string;
};

export const publicArtifacts: PublicArtifact[] = [
  {
    label: "Kawi-100M base",
    kind: "Model",
    href: "https://huggingface.co/KawiLM/kawi-100m",
    note: "rilis",
  },
  {
    label: "Kawi-100M-Instruct",
    kind: "Model",
    href: "https://huggingface.co/KawiLM/kawi-100m-instruct",
    note: "eksperimen",
  },
  {
    label: "Kawi-tiny",
    kind: "Model",
    href: "https://huggingface.co/KawiLM/kawi-tiny",
    note: "ekspor kecil",
  },
  {
    label: "Kawi-20M checkpoint A0",
    kind: "Model",
    href: "https://huggingface.co/KawiLM/kawi-20m-ckpt-a0",
    note: "checkpoint",
  },
  {
    label: "kawi-corpus",
    kind: "Dataset",
    href: "https://huggingface.co/datasets/KawiLM/kawi-corpus",
    note: "11.729.405.914 train token",
  },
  {
    label: "kawi-tokenizer",
    kind: "Dataset",
    href: "https://huggingface.co/datasets/KawiLM/kawi-tokenizer",
    note: "dataset tokenizer",
  },
  {
    label: "kawi-demo",
    kind: "Space",
    href: "https://huggingface.co/spaces/KawiLM/kawi-demo",
    note: "demo Space",
  },
  {
    label: "Jekoor 80M",
    kind: "Repo",
    href: "https://github.com/Jekoor/Jekoor",
    note: "logic model · 200k smoke",
  },
  {
    label: "jekoor-pipeline",
    kind: "Repo",
    href: "https://github.com/Jekoor/jekoor-pipeline",
    note: "aktif · 131 tests",
  },
  {
    label: "Jekoor tokenizer",
    kind: "Tokenizer",
    href: "https://huggingface.co/Jekoor/jekoor-tokenizer-32k",
    note: "32.832 vocab",
  },
];