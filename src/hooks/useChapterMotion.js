import { useEffect } from "react";

const clamp = (v, min, max) => (v < min ? min : v > max ? max : v);

/**
 * Drives per-chapter CSS custom properties (--p for 0..1 entrance reveal,
 * --scroll for -1..1 continuous parallax, and --hero-exit for 0..1 hero exit)
 * from native scroll progress without running an idle animation loop.
 */
export function useChapterMotion(still) {
  useEffect(() => {
    const ids = ["about", "projects", "skills", "experience", "certificates", "contact"];
    const home = document.getElementById("home");
    const chapters = ids.map((id) => document.getElementById(id)).filter(Boolean);

    if (still) {
      if (home) home.style.setProperty("--hero-exit", "0");
      chapters.forEach((el) => {
        el.style.setProperty("--p", "1");
        el.style.setProperty("--scroll", "0");
      });
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight || 900;
      if (home) {
        const r = home.getBoundingClientRect();
        const hold = Math.min(60, r.height * 0.07);
        const span = Math.max(200, r.height * 0.78);
        const exit = clamp((-r.top - hold) / span, 0, 1);
        home.style.setProperty("--hero-exit", exit.toFixed(4));
      }
      for (const el of chapters) {
        const r = el.getBoundingClientRect();
        const span = Math.max(220, vh * 0.68);
        const p = clamp((vh * 0.96 - r.top) / span, 0, 1);
        const mid = r.top + Math.min(r.height, vh) * 0.5;
        const scroll = clamp((vh * 0.5 - mid) / vh, -1, 1);
        el.style.setProperty("--p", p.toFixed(4));
        el.style.setProperty("--scroll", scroll.toFixed(4));
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("hashchange", schedule);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, [still]);
}
