import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "../hooks/useReducedMotion";

const PortraitStage = lazy(() => import("./scene/PortraitStage"));

export default function Preloader({ onStart, onComplete }) {
    const [exiting, setExiting] = useState(false);
    const started = useRef(false);
    const began = useRef(0);
    const timer = useRef(null);
    const touchY = useRef(null);
    const reduced = useReducedMotion();

    // Consume the complete wheel/trackpad gesture, including inertial events.
    // The entrance remains mounted until the gesture is quiet and its exit has finished.
    const settle = useCallback(() => {
        window.clearTimeout(timer.current);
        const minimum = Math.max(0, (reduced ? 0 : 1280) - (performance.now() - began.current));
        timer.current = window.setTimeout(onComplete, Math.max(minimum, 280));
    }, [onComplete, reduced]);

    const enter = useCallback(() => {
        if (!started.current) {
            started.current = true;
            began.current = performance.now();
            setExiting(true);
            onStart?.();
        }
        settle();
    }, [settle, onStart]);

    useEffect(() => {
        let wheelTotal = 0;
        const wheel = e => {
            if (e.ctrlKey) return; // Preserve browser zoom.
            e.preventDefault();
            if (started.current) { settle(); return; }
            wheelTotal = Math.max(0, wheelTotal + e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1));
            if (wheelTotal >= 18) enter();
        };
        const key = e => {
            if (!["Enter", "ArrowDown", "PageDown", "Escape", " ", "Home", "End", "ArrowUp", "PageUp"].includes(e.key)) return;
            e.preventDefault();
            if (started.current || ["Enter", "ArrowDown", "PageDown", "Escape", " "].includes(e.key)) enter();
        };
        const start = e => { touchY.current = e.touches[0]?.clientY ?? null; };
        const move = e => {
            if (e.touches.length > 1) return;
            e.preventDefault();
            if (started.current) settle();
            else if (touchY.current !== null && touchY.current - e.touches[0]?.clientY > 45) enter();
        };
        const end = () => { touchY.current = null; if (started.current) settle(); };
        window.addEventListener("wheel", wheel, { passive: false, capture: true });
        window.addEventListener("keydown", key, true);
        window.addEventListener("touchstart", start, { passive: true });
        window.addEventListener("touchmove", move, { passive: false });
        window.addEventListener("touchend", end, { passive: true });
        return () => {
            window.removeEventListener("wheel", wheel, true);
            window.removeEventListener("keydown", key, true);
            window.removeEventListener("touchstart", start);
            window.removeEventListener("touchmove", move);
            window.removeEventListener("touchend", end);
            window.clearTimeout(timer.current);
        };
    }, [enter, settle]);

    return (
        <section className={`entry-screen entry-editorial ${exiting ? "entry-screen--exit" : ""}`} aria-label="Portfolio entrance">
            <div className="entry-editorial__photograph" aria-hidden="true">
                <div className="entry-editorial__still"><img src="/profile.jpg" alt="" fetchPriority="high" draggable="false" /></div>
                {!reduced && <Suspense fallback={null}><PortraitStage began={began} started={started} /></Suspense>}
                <div className="entry-portrait-atmosphere" />
            </div>
            <header className="entry-editorial__masthead">
                <span className="entry-editorial__brand">S<span>.</span>A<span>.</span>G</span>
                <span>INDEPENDENT PORTFOLIO <i/> 2026</span>
            </header>
            <div className="entry-editorial__composition">
                <div className="entry-editorial__overline"><span className="entry-editorial__index">01</span> THE DEVELOPER BEHIND THE WORK</div>
                <h1 className="entry-editorial__title" aria-label="Sameer Ahmed G"><span>SAMEER</span><span>AHMED G<span className="entry-editorial__period">.</span></span></h1>
                <p className="entry-editorial__statement">I turn complex problems<br/>into <strong>working systems.</strong></p>
            </div>
            <footer className="entry-editorial__footer">
                <div className="entry-editorial__description"><span>SOFTWARE ENGINEERING / INDIA</span><p>Full-stack products, intelligent systems and interactive experiences.</p></div>
                <button type="button" className="entry-editorial__button" onClick={enter}><span>Enter portfolio<small>CLICK OR SCROLL DOWN</small></span><ArrowUpRight size={27} aria-hidden="true"/></button>
                <button type="button" className="entry-editorial__scroll" onClick={enter} aria-label="Scroll down to enter portfolio"><ArrowDown size={22}/></button>
            </footer>
        </section>
    );
}
