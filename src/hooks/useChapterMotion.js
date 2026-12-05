import { useEffect } from "react";

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

/**
 * Drives per-chapter CSS custom properties (--p, --hero-exit) from native scroll
 * progress without running an idle animation loop.
 */
export function useChapterMotion(still) {
  useEffect(() => {
    const ids = ["about", "projects", "skills", "experience", "certificates", "contact"];
    const home = document.getElementById("home");
    const chapters = ids.map((id) => document.getElementById(id)).filter(Boolean);

    if (still) {
      if (home) home.style.setProperty("--hero-exit", "0");
      chapters.forEach((el) => el.style.setProperty("--p", "1"));
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight || 900;
      if (home) {
        const r = home.getBoundingClientRect();
        const hold = Math.min(90, r.height * 0.11);
        const span = Math.max(200, r.height * 0.72);
        const exit = clamp01((-r.top - hold) / span);
        home.style.setProperty("--hero-exit", exit.toFixed(4));
      }
      for (const el of chapters) {
        const r = el.getBoundingClientRect();
        const span = Math.max(220, vh * 0.62);
        const p = clamp01((vh * 0.94 - r.top) / span);
        el.style.setProperty("--p", p.toFixed(4));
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
