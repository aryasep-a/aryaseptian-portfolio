"use client";

import { useEffect, useState } from "react";
import { LayerBoard } from "@/components/layer-board";

type Variant = "workflow" | "system";

export function BoardPreview() {
  const [variant, setVariant] = useState<Variant>("workflow");
  const [showSwitch, setShowSwitch] = useState(false);

  useEffect(() => {
    setShowSwitch(new URLSearchParams(window.location.search).has("preview"));
  }, []);

  return (
    <div className="board-preview">
      {showSwitch && (
        <div className="board-switch" role="group" aria-label="Variasi board">
          <button
            type="button"
            aria-pressed={variant === "workflow"}
            onClick={() => setVariant("workflow")}
          >
            A · Workflow
          </button>
          <button
            type="button"
            aria-pressed={variant === "system"}
            onClick={() => setVariant("system")}
          >
            B · System
          </button>
        </div>
      )}
      <LayerBoard key={variant} variant={variant} />
    </div>
  );
}