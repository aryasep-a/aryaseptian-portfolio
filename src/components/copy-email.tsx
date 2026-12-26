"use client";

import { useState } from "react";
import { site } from "@/content/site";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    const fallback = () => {
      const textarea = document.createElement("textarea");
      textarea.value = site.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        setCopied(true);
      } catch {
        setCopied(false);
      } finally {
        textarea.remove();
      }
      window.setTimeout(() => setCopied(false), 2400);
    };

    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      fallback();
    }
  };

  return (
    <div className="copy-email">
      <button
        type="button"
        className="copy-button"
        onClick={copy}
        aria-live="polite"
      >
        {copied ? "Tersalin" : "Salin email"}
      </button>
      <a href={`mailto:${site.email}`}>{site.email}</a>
    </div>
  );
}