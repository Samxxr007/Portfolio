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
    media.add({ desktop: "(min-width: 768px)", mobile: "(max-width: 767px)" }, ({ conditions }) => {
      const { desktop } = conditions;
      const chapters = story.querySelectorAll(".story-chapter:not(#home)");
      chapters.forEach((chapter, index) => {
        const title = chapter.querySelector(".chapter-heading");
        if (!title) return;
        // Anchor each trigger to a stationary parent. The type and artwork move
        // independently while the chapter's links and controls retain normal flow.
        const entrance = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: title.parentElement, start: "top 97%", end: "top 32%",
            scrub: true, invalidateOnRefresh: true,
          },
        });
        entrance.fromTo(title, {
          x: (index % 2 ? 1 : -1) * (desktop ? 115 : 19),
          y: desktop ? 110 : 32, rotationX: desktop ? -32 : -5,
          transformPerspective: 900, transformOrigin: "left bottom",
        }, { x: 0, y: 0, rotationX: 0 }, 0);
        const emphasis = title.querySelector("em, .contact-outline-word");
        if (emphasis) entrance.fromTo(emphasis, {
          x: desktop ? 58 : 12, skewX: -6, transformOrigin: "left bottom",
        }, { x: 0, skewX: 0 }, 0);
        const kicker = chapter.querySelector(".chapter-kicker");
        if (kicker) entrance.fromTo(kicker, { y: -12 }, { y: 0 }, 0);

        const layers = chapter.querySelectorAll(
          ".about-focus-row, .experience-entry, .cinema-gallery__visual, .credential-stage, .contact-finale__orbit"
        );
        layers.forEach(layer => {
          gsap.fromTo(layer, { y: desktop ? 62 : 13, scale: desktop ? 0.94 : 1 }, {
            y: 0, scale: 1, ease: "none", transformOrigin: "left center",
            scrollTrigger: { trigger: layer, start: "top 98%", end: "top 58%", scrub: true },
          });
        });
      });
      const divider = story.querySelector(".story-divider__line");
      if (divider) gsap.fromTo(divider, { scaleX: 0.08, transformOrigin: "left center" }, {
        scaleX: 1, ease: "none",
        scrollTrigger: { trigger: divider.parentElement, start: "top bottom", end: "top 45%", scrub: true },
      });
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
                <div className="story-divider" aria-hidden="true">
                  <span>THE PRACTICE</span><span className="story-divider__line" /><span>SCROLL TO DISCOVER ↓</span>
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
