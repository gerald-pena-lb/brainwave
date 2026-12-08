"use client";

import { useEffect, useState } from "react";

// Dot navigation for the one-screen-per-section layout.
// Shows the current section, jumps to any section, and maps Arrow Up/Down,
// Page Up/Down and Space to the previous/next section, so the page can be
// presented like slides.
export default function SlideNav({ slides }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const els = slides.map((s) => document.getElementById(s.id)).filter(Boolean);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(els.indexOf(e.target));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    els.forEach((el) => io.observe(el));

    const current = () =>
      els.findIndex((el) => {
        const r = el.getBoundingClientRect();
        const mid = window.innerHeight / 2;
        return r.top <= mid && r.bottom > mid;
      });

    const go = (i) => {
      const el = els[Math.max(0, Math.min(els.length - 1, i))];
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    };

    const onKey = (ev) => {
      const t = ev.target;
      if (t && (["INPUT", "TEXTAREA", "SELECT", "BUTTON", "SUMMARY"].includes(t.tagName) || t.isContentEditable)) return;
      const next = ev.key === "ArrowDown" || ev.key === "PageDown" || (ev.key === " " && !ev.shiftKey);
      const prev = ev.key === "ArrowUp" || ev.key === "PageUp" || (ev.key === " " && ev.shiftKey);
      if (!next && !prev) return;
      ev.preventDefault();
      go(current() + (next ? 1 : -1));
    };

    window.addEventListener("keydown", onKey);
    return () => {
      io.disconnect();
      window.removeEventListener("keydown", onKey);
    };
  }, [slides]);

  return (
    <nav aria-label="Page sections" className="ar-dots">
      <ol>
        {slides.map((s, i) => {
          const on = i === active;
          return (
            <li key={s.id}>
              <a href={`#${s.id}`} aria-current={on ? "true" : undefined} className={on ? "ar-dot ar-dot-on" : "ar-dot"}>
                <span className="ar-dot-label">{s.label}</span>
                <span className="ar-dot-mark" aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
