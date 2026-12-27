"use client";

import { useEffect } from "react";

export function RevealObserver() {
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(".section");
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]");

    if (!("IntersectionObserver" in window)) {
      sections.forEach((section) => section.classList.add("is-visible"));
      items.forEach((item) => item.classList.add("is-revealed"));
      return;
    }

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            sectionObserver.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.1 },
    );

    const itemObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            itemObserver.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const observeSections = () => {
      document.querySelectorAll<HTMLElement>(".section").forEach((section) => {
        if (section.dataset.revealBound !== "true") {
          section.dataset.revealBound = "true";
          sectionObserver.observe(section);
        }
      });
    };

    const observeItems = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((item) => {
        if (item.dataset.revealBound !== "true") {
          item.dataset.revealBound = "true";
          itemObserver.observe(item);
        }
      });
    };

    observeSections();
    observeItems();

    // The page content can hydrate after this effect runs; watch for new nodes.
    const mutation = new MutationObserver(() => {
      observeSections();
      observeItems();
    });
    mutation.observe(document.body, { childList: true, subtree: true });

    // Safety net: if an item never intersects, still show the content.
    const fallback = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((item) => {
        item.classList.add("is-revealed");
      });
    }, 4000);

    return () => {
      window.clearTimeout(fallback);
      mutation.disconnect();
      sectionObserver.disconnect();
      itemObserver.disconnect();
    };
  }, []);

  return null;
}