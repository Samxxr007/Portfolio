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

  // Ordinary chapters reveal once the content actually reaches the viewport.
  // Prepare before paint to avoid the initial visible flash, and never tie
  // visibility to scroll progress or a transform.
  useLayoutEffect(() => {
    if (!story || reducedMotion || typeof IntersectionObserver === "undefined") return undefined;
    const targets = Array.from(story.querySelectorAll([
      "#about .chapter-rail", "#about .chapter-kicker", "#about .chapter-heading", "#about .chapter-intro",
      "#about .about-statement", "#about .about-focus-row",
      "#skills .skills-heading", "#skills .skills-field__group",
      "#experience .experience-heading", "#experience .experience-entry", "#experience .experience-endnote",
      "#certificates .credential-heading", "#certificates .credential-stage", "#certificates .credential-index",
      "#contact .contact-finale__eyebrow", "#contact .contact-finale__headline", "#contact .contact-finale__orbit",
      "#contact .contact-finale__channels", "#contact .contact-finale__form-wrap",
    ].join(",")));
    const reveal = (target) => {
      target.classList.remove("story-reveal-pending");
      target.classList.add("story-revealed");
      observer.unobserve(target);
    };
    const inset = Math.min(110, Math.round(window.innerHeight * .12));
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) reveal(entry.target);
      }
    }, { rootMargin: `0px 0px -${inset}px 0px`, threshold: 0 });
    targets.forEach(target => {
      const rect = target.getBoundingClientRect();
      // Leave already visible content alone if motion settings change.
      if (rect.top < window.innerHeight - inset && rect.bottom > 0) return;
      target.classList.add("story-reveal-pending");
      observer.observe(target);
    });
    // Keyboard navigation must never focus an invisible control.
    const onFocus = event => {
      const target = event.target.closest?.(".story-reveal-pending");
      if (target) reveal(target);
    };
    story.addEventListener("focusin", onFocus);
    return () => {
      observer.disconnect();
      story.removeEventListener("focusin", onFocus);
      targets.forEach(target => target.classList.remove("story-reveal-pending", "story-revealed"));
    };
  }, [story, reducedMotion]);

  useEffect(() => {
    if (!story || reducedMotion) return undefined;
    // Only the project chapter retains scroll-linked ambient movement.
    // The workstation has its own independent ScrollTrigger in Hero.
    const context = gsap.context(() => {
      const projects = story.querySelector("#projects");
      if (projects) gsap.fromTo(projects, { "--scene-wash-y": "-24%", "--scene-wash-x": "24%" }, {
        "--scene-wash-y": "90%", "--scene-wash-x": "76%",
        ease: "none",
        scrollTrigger: { trigger: projects, start: "top bottom", end: "bottom top", scrub: true },
      });
    }, story);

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
      context.revert();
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
