import { lazy, Suspense, useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import LottieMark from "./LottieMark";
import { signalPulseLottie, scrollWaveLottie } from "../data/lottieAnimations";
import ResumeModal from "./ResumeModal";
import { useReducedMotion } from "../hooks/useReducedMotion";

import SceneFallback from "./scene/SceneFallback";

const PortfolioCanvas = lazy(() => import("./scene/PortfolioCanvas"));

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function Hero() {
    const [isResumeOpen, setIsResumeOpen] = useState(false);
    const reducedMotion = useReducedMotion();
    const heroRef = useRef(null);
    const innerRef = useRef(null);
    const progressRef = useRef(0);
    const artworkRef = useRef(null);

    // A single shot of the same workstation, driven by a bounded scroll
    // interval; no scroll hijacking, snapping, or pointer-controlled rotation.
    useEffect(() => {
        const hero = heroRef.current;
        const artwork = artworkRef.current;
        if (!hero || !artwork || reducedMotion) return undefined;
        const media = gsap.matchMedia();
        media.add({ wide: "(min-width: 1000px) and (min-height: 720px)", compact: "(max-width: 999px), (max-height: 719px)" }, ({ conditions }) => {
            const wide = conditions.wide;
            const update = (progress) => {
                progressRef.current = progress;
                hero.style.setProperty("--workstation-progress", progress.toFixed(4));
                hero.dataset.shot = progress >= .22 ? "exploded" : "assembled";
            };
            const trigger = ScrollTrigger.create({
                trigger: wide ? hero : artwork,
                start: wide ? "top top" : "top 78%",
                end: wide ? () => "+=" + Math.max(1, hero.offsetHeight - innerRef.current.offsetHeight) : "center 31%",
                invalidateOnRefresh: true,
                onUpdate: self => update(self.progress),
                onRefresh: self => update(self.progress),
            });
            const timeline = gsap.timeline({
                defaults: { ease: "none" },
                scrollTrigger: {
                    trigger: wide ? hero : artwork,
                    start: wide ? "top top" : "top 92%",
                    end: wide ? () => "+=" + Math.max(1, hero.offsetHeight - innerRef.current.offsetHeight) : "center 25%",
                    scrub: .2,
                    invalidateOnRefresh: true,
                },
            });
            if (wide) {
                timeline.to(".orbital-hero__title", { y: -22, clipPath: "inset(0% -10% 106% -10%)", duration: .38 }, 0)
                    .fromTo(".workstation-title-alt", { y: 46, clipPath: "inset(100% -8% -8% -8%)" }, { y: 0, clipPath: "inset(-8% -8% -8% -8%)", duration: .48 }, .23)
                    .to(".orbital-hero__support", { y: -13, duration: 1 }, 0)
                    .to(".workstation-halo", { xPercent: -18, yPercent: 15, scale: 1.17, duration: 1 }, 0);
            } else {
                timeline.to(".workstation-halo", { yPercent: 12, scale: 1.12, duration: 1 }, 0);
            }
            return () => {
                trigger.kill();
                update(0);
            };
        }, hero);
        const refreshId = requestAnimationFrame(() => ScrollTrigger.refresh());
        return () => { cancelAnimationFrame(refreshId); media.revert(); };
    }, [reducedMotion]);

    const handleScrollToArchive = () => {
        document.getElementById("projects")?.scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth",
            block: "start",
        });
    };

    return (
        <>
            <section
                id="home"
                ref={heroRef}
                className="story-chapter story-chapter--hero orbital-hero relative isolate w-full overflow-clip"
                aria-labelledby="hero-title"
                data-shot="assembled"
            >
                <div ref={innerRef} className="orbital-hero__inner">
                    <div className="workstation-halo" aria-hidden="true" />
                    <div className="orbital-hero__eyebrow">
                        <LottieMark animationData={signalPulseLottie} still={reducedMotion} className="lottie-signal" />
                        <span>SOFTWARE ENGINEER</span>
                        <span className="orbital-hero__eyebrow-divider">/</span>
                        <span>MOBILE · SYSTEMS · AI</span>
                    </div>

                    <div className="orbital-hero__composition">
                        <div className="orbital-hero__copy">
                            <div className="workstation-title-frame">
                            <h1 id="hero-title" className="orbital-hero__title">
                                <span>I BUILD</span>
                                <span>DIGITAL</span>
                                <span className="orbital-hero__title-accent">WORLDS<span className="orbital-hero__period">.</span></span>
                            </h1>
                            <div className="workstation-title-alt" aria-hidden="true"><span>UNDER</span><span>THE</span><span>HOOD<span className="orbital-hero__period">.</span></span></div>
                            </div>

                            <div className="orbital-hero__support">
                                <p className="orbital-hero__description">
                                    I build thoughtful digital products across <strong>React Native</strong>,
                                    resilient backend systems, and computer vision.
                                </p>

                                <div className="orbital-hero__actions">
                                    <button type="button" onClick={handleScrollToArchive} className="orbital-hero__button orbital-hero__button--primary">
                                        Explore projects <ArrowDown size={16} aria-hidden="true" />
                                    </button>
                                    <button type="button" onClick={() => setIsResumeOpen(true)} className="orbital-hero__button orbital-hero__button--secondary">
                                        View résumé
                                    </button>
                                    <a href="#contact" className="orbital-hero__text-link">Get in touch <span aria-hidden="true">↗</span></a>
                                </div>
                            </div>
                        </div>

                        <div ref={artworkRef} className="orbital-hero__artwork" aria-hidden="true">
                            <div className="orbital-hero__artwork-caption">
                                <span>WORKSTATION / 001</span>
                                <span className="workstation-mode"><span className="workstation-mode__assembled">ASSEMBLED VIEW</span><span className="workstation-mode__exploded">EXPLODED VIEW · CONCEPTUAL</span></span>
                            </div>
                            <Suspense fallback={<SceneFallback />}>
                                <PortfolioCanvas progressRef={progressRef} />
                            </Suspense>
                            <div className="workstation-inspect">
                                <div className="workstation-inspect__parts">
                                    <span>DISPLAY</span><span>KEYBOARD</span><span>CPU / MEMORY</span><span>BATTERY</span><span>CHASSIS</span>
                                </div>
                                <div className="workstation-inspect__track"><i /></div>
                                <div className="workstation-inspect__caption"><span>SCROLL TO SEPARATE</span><span>HARDWARE → SOFTWARE</span></div>
                            </div>
                        </div>
                    </div>

                    <div className="orbital-hero__footer">
                        <span>CHENNAI, INDIA</span>
                        <a href="#about" className="orbital-hero__scroll-cue">
                            <LottieMark animationData={scrollWaveLottie} still={reducedMotion} className="lottie-scroll" />
                            <span>SCROLL TO EXPLORE <span aria-hidden="true">↓</span></span>
                        </a>
                        <span>BUILT WITH INTENTION</span>
                    </div>
                </div>
            </section>

            <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
        </>
    );
}
