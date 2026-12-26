(() => {
  "use strict";

  document.documentElement.classList.add("js");

  const header = document.querySelector(".site-header");
  const onScroll = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* --- Menu mobile --- */
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  const setMenu = (open) => {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
    const label = toggle.querySelector(".menu-toggle-label");
    if (label) label.textContent = open ? "Tutup" : "Menu";
  };

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        setMenu(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) setMenu(false);
    });
  }

  /* --- Reveal on scroll --- */
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => io.observe(el));

    // Hero sudah di viewport: tampilkan tanpa menunggu scroll.
    document.querySelectorAll(".hero .reveal").forEach((el) => {
      el.classList.add("is-visible");
      io.unobserve(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* --- Tahun --- */
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* --- Salin email --- */
  const copyBtn = document.querySelector("[data-copy]");
  const status = document.getElementById("copyStatus");

  if (copyBtn && status) {
    const fallbackCopy = (text) => {
      // Jalur cadangan: pilih teks email di halaman, lalu salin.
      const link = document.querySelector(".email-line a");
      if (link) {
        const range = document.createRange();
        range.selectNodeContents(link);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        let ok = false;
        try {
          ok = document.execCommand("copy");
        } catch {
          ok = false;
        }
        selection.removeAllRanges();
        if (ok) return true;
      }

      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "0";
      ta.style.left = "0";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, ta.value.length);
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      document.body.removeChild(ta);
      return ok;
    };

    copyBtn.addEventListener("click", async () => {
      const value = copyBtn.dataset.copy || "";
      let ok = false;

      try {
        await navigator.clipboard.writeText(value);
        ok = true;
      } catch {
        ok = fallbackCopy(value);
      }

      status.textContent = ok
        ? "Email disalin ke clipboard."
        : "Gagal menyalin — salin manual dari alamat email di atas.";
      copyBtn.textContent = ok ? "Tersalin" : "Gagal";

      window.setTimeout(() => {
        copyBtn.textContent = "Salin email";
        status.textContent = "";
      }, 2800);
    });
  }
})();