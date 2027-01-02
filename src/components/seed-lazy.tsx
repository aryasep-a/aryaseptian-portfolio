"use client";

import dynamic from "next/dynamic";

const NeuralSeed = dynamic(() => import("./neural-seed").then((m) => m.NeuralSeed), {
  ssr: false,
  loading: () => <div className="seed-fallback" aria-hidden="true" />,
});

export function SeedLazy() {
  return <NeuralSeed />;
}
