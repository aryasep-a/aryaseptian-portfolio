"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export interface EvidenceItem {
  title: string;
  href: string;
  type: string;
  text: string;
  tags: string[];
  confidence?: "verified" | "estimated" | "private" | "archived";
}

const confidenceLabel: Record<string, string> = {
  verified: "VERIFIED",
  estimated: "ESTIMATED",
  private: "PRIVATE",
  archived: "ARCHIVED",
};

export function QueryEvidence({ items }: { items: EvidenceItem[] }) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return items.slice(0, 4);

    return items.filter((item) => {
      const haystack = [
        item.title,
        item.type,
        item.text,
        item.confidence ?? "",
        ...item.tags,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [items, query]);

  const run = (value: string) => setQuery(value);

  return (
    <section className="query-console" aria-label="Cari di indeks lokal">
      <div className="query-head">
        <span>Local index / {String(items.length).padStart(2, "0")} entries</span>
        <span>keyword match · no LLM</span>
      </div>

      <form
        className="query-form"
        onSubmit={(event) => {
          event.preventDefault();
          setQuery(query.trim());
        }}
      >
        <label className="query-label" htmlFor="archive-query">
          Cari di arsip
        </label>
        <div className="query-row">
          <input
            id="archive-query"
            className="query-input"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Kawi-100M, keputusan, agent, Jekoor…"
            autoComplete="off"
            spellCheck={false}
          />
          <button className="query-button" type="submit">
            Cari
          </button>
        </div>
      </form>

      <div className="query-prompts" role="group" aria-label="Contoh pencarian">
        {["Kawi-100M", "Kawi-200M", "agent-playbook", "Jekoor"].map((prompt) => (
          <button key={prompt} type="button" onClick={() => run(prompt)}>
            {prompt}
          </button>
        ))}
      </div>

      <div className="query-results" role="region" aria-live="polite">
        {results.length === 0 ? (
          <p className="query-empty">
            Tidak ada match di index lokal. Coba kata lain; ini bukan chatbot dan tidak menjawab dengan LLM.
          </p>
        ) : (
          results.map((item, index) => (
            <Link
              className="query-result"
              href={item.href}
              key={item.href}
              aria-label={`${item.title} — ${item.text}`}
            >
              <span className="query-folio">{String(index + 1).padStart(2, "0")}</span>
              <span className="query-main">
                <span className="query-type">{item.type}</span>
                <span className="query-title">{item.title}</span>
                <span className="query-text">{item.text}</span>
                <span className="query-tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </span>
              </span>
              {item.confidence && (
                <span
                  className={`query-confidence query-confidence--${item.confidence}`}
                >
                  {confidenceLabel[item.confidence] ?? item.confidence.toUpperCase()}
                </span>
              )}
              <span className="query-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          ))
        )}
      </div>

      <div className="query-foot">
        <span>{results.length} hasil</span>
        <span>Index lokal · keyword match · tidak ada jawaban LLM</span>
      </div>
    </section>
  );
}