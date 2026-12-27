"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  const showCopied = () => {
    setCopied(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2400);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const copy = async () => {
    const fallback = () => {
      const textarea = document.createElement("textarea");
      textarea.value = site.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      let copied = false;
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      } finally {
        textarea.remove();
      }
      if (copied) showCopied();
      else setCopied(false);
    };

    try {
      await navigator.clipboard.writeText(site.email);
      showCopied();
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