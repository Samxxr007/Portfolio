import { useState, useEffect, useLayoutEffect, useCallback } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import TechStack from "./components/TechStack";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Preloader from "./components/Preloader";
import ChapterMeter from "./components/ChapterMeter";
import { ThemeProvider } from "./context/ThemeContext";
import ClickSpark from "./components/ClickSpark";
import { useReducedMotion } from "./hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [story, setStory] = useState(null);
  const reducedMotion = useReducedMotion();

  const handleLoadingComplete = useCallback(() => {
    // The entry is not a section navigation. Drop stale fragments left by a
    // previous visit, then start the story at its opening shot.
    if (window.location.hash) window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    setIsLoading(false);
  }, []);

  useLayoutEffect(() => {
    const root = document.documentElement;
    if (!isLoading) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      return;
    }
    const original = { html: root.style.overflow, body: document.body.style.overflow, behavior: root.style.scrollBehavior, restoration: history.scrollRestoration };
    root.style.overflow = "hidden";
    root.style.scrollBehavior = "auto";
    document.body.style.overflow = "hidden";
    history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    return () => {
      root.style.overflow = original.html;
      root.style.scrollBehavior = original.behavior;
      document.body.style.overflow = original.body;
      history.scrollRestoration = original.restoration;
    };
  }, [isLoading]);

  // AnimatePresence mounts the story after the entrance exit. Reset once more
  // when that DOM exists, before the browser paints or ScrollTrigger measures it.
  useLayoutEffect(() => {
    if (!story || isLoading) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [story, isLoading]);

  useEffect(() => {
    if (!story || reducedMotion) return undefined;

    const media = gsap.matchMedia();
    media.add("all", () => {
      const chapters = story.querySelectorAll(".story-chapter:not(#home)");
      // Content is always laid out in its final position. Entering the
      // viewport triggers a short opacity reveal, not a scroll-scrubbed
      // translation or clipping mask. A skipped animation leaves it visible.
      const revealTargets = story.querySelectorAll(
        ".story-chapter:not(#home) .chapter-heading, .about-focus-row, .skills-field__group, .experience-entry, .case-title-mask h3, .case-screen, .credential-stage, .contact-finale__orbit"
      );
      const revealObserver = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("story-revealed");
          revealObserver.unobserve(entry.target);
        }
      }, { threshold: .06 });
      revealTargets.forEach(target => revealObserver?.observe(target));

      chapters.forEach((chapter, index) => {
        // The light wash moves on a different plane from the heading. It
        // remains behind the content so it never compromises text contrast.
        gsap.fromTo(chapter, { "--scene-wash-y": "-24%", "--scene-wash-x": index % 2 ? "76%" : "24%" }, {
          "--scene-wash-y": "90%", "--scene-wash-x": index % 2 ? "24%" : "76%",
          ease: "none",
          scrollTrigger: { trigger: chapter, start: "top bottom", end: "bottom top", scrub: true },
        });

      });
      const divider = story.querySelector(".story-divider__line");
      if (divider) gsap.fromTo(divider, { scaleX: 0.08, transformOrigin: "left center" }, {
        scaleX: 1, ease: "none",
        scrollTrigger: { trigger: divider.parentElement, start: "top bottom", end: "top 45%", scrub: true },
      });
      return () => {
        revealObserver?.disconnect();
        revealTargets.forEach(target => target.classList.remove("story-revealed"));
      };
    });

    // Archive expansion, font loading and image sizing can move later scenes.
    let refreshFrame;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(refreshFrame);
      refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    observer.observe(story);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(refreshFrame);
      media.revert();
    };
  }, [story, reducedMotion]);

  return (
    <ThemeProvider>
      <ClickSpark sparkColor="#FF4F2B" sparkSize={10} sparkRadius={16} sparkCount={7} duration={380} easing="ease-out">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <Preloader key="preloader" onComplete={handleLoadingComplete} />
          ) : (
            <Motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
              className="min-h-screen text-[#151515] bg-[#F5F1E8] font-sans selection:bg-[#FF4F2B]/20 selection:text-[#151515]"
            >
              <ChapterMeter />
              <Navbar />
              <main ref={setStory} className="portfolio-story flex flex-col items-center w-full">
                <Hero />
                <div className="story-divider">
                  <span>01 / FROM HARDWARE TO SOFTWARE</span><span className="story-divider__line" aria-hidden="true" /><a className="story-divider__toolkit" href="#skills">EXPLORE THE TOOLKIT ↓</a>
                </div>
                <About />
                <TechStack />
                <Experience />
                <Projects />
                <Certificates />
                <Contact />
              </main>
              <footer className="story-footer">
                <a href="#home" className="story-footer__brand">SAMEER AHMED G<span>.</span></a>
                <span>DESIGNED WITH INTENTION · CHENNAI, INDIA</span>
                <a href="#home" className="story-footer__top">BACK TO TOP ↑</a>
              </footer>
            </Motion.div>
          )}
        </AnimatePresence>
      </ClickSpark>
    </ThemeProvider>
  );
}
