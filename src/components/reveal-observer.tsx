"use client";

import { useEffect } from "react";

export function RevealObserver() {
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(".section");

    if (!("IntersectionObserver" in window)) {
      sections.forEach((section) => section.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.1 },
    );

    const observeSections = () => {
      document.querySelectorAll<HTMLElement>(".section").forEach((section) => {
        if (section.dataset.revealBound !== "true") {
          section.dataset.revealBound = "true";
          observer.observe(section);
        }
      });
    };

    observeSections();

    // The page content can hydrate after this effect runs; watch for new sections.
    const mutation = new MutationObserver(observeSections);
    mutation.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutation.disconnect();
      observer.disconnect();
    };
  }, []);

  return null;
}