"use client";

import { useState } from "react";
import { site } from "@/content/site";

export function CopyEmail() {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setState("copied");
    } catch {
      const element = document.getElementById("email-text");
      if (element) {
        const range = document.createRange();
        range.selectNodeContents(element);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setState("error");
    }
    window.setTimeout(() => setState("idle"), 2800);
  }

  return (
    <div className="copy-email">
      <a
        id="email-text"
        className="email-address"
        href={`mailto:${site.email}`}
      >
        {site.email}
      </a>
      <button type="button" className="copy-button" onClick={copy}>
        {state === "copied" ? "Tersalin" : "Salin email"}
      </button>
      <span className="copy-status" role="status">
        {state === "copied"
          ? "Email disalin ke clipboard."
          : state === "error"
            ? "Clipboard tersedia; email terpilih, salin manual."
            : ""}
      </span>
    </div>
  );
}