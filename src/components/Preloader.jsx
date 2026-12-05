import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "../hooks/useReducedMotion";

export default function Preloader({ onComplete }) {
    const [exiting, setExiting] = useState(false);
    const started = useRef(false);
    const timer = useRef(null);
    const touchY = useRef(null);
    const reduced = useReducedMotion();
    const enter = useCallback(() => {
        if (started.current) return;
        started.current = true;
        setExiting(true);
        timer.current = window.setTimeout(onComplete, reduced ? 0 : 650);
    }, [onComplete, reduced]);

    useEffect(() => {
        const wheel = e => { if (e.deltaY > 10) { e.preventDefault(); enter(); } };
        const key = e => { if (["Enter", "ArrowDown", "PageDown", "Escape"].includes(e.key) || e.code === "Space") { e.preventDefault(); enter(); } };
        const start = e => { touchY.current = e.touches[0]?.clientY ?? null; };
        const end = e => { if (touchY.current !== null && touchY.current - e.changedTouches[0]?.clientY > 45) enter(); touchY.current = null; };
        window.addEventListener("wheel", wheel, { passive: false });
        window.addEventListener("keydown", key);
        window.addEventListener("touchstart", start, { passive: true });
        window.addEventListener("touchend", end, { passive: true });
        return () => { window.removeEventListener("wheel", wheel); window.removeEventListener("keydown", key); window.removeEventListener("touchstart", start); window.removeEventListener("touchend", end); };
    }, [enter]);
    useEffect(() => () => window.clearTimeout(timer.current), []);

    return (
        <section className={`entry-screen ${exiting ? "entry-screen--exit" : ""}`} aria-label="Portfolio entrance">
            <div className="entry-top"><span><i /> PORTFOLIO / 2026</span><span>CHENNAI · INDIA</span></div>
            <div className="entry-main">
                <div className="entry-copy">
                    <p className="entry-kicker">ENGINEERING DIGITAL EXPERIENCES</p>
                    <h1><span>SAMEER</span><span>AHMED G<span className="entry-dot">.</span></span></h1>
                    <p className="entry-subtitle">Developer · Systems thinker · Builder</p>
                    <button type="button" className="entry-button" onClick={enter}>Enter portfolio <ArrowUpRight size={22} aria-hidden="true" /></button>
                </div>
                <div className="entry-portrait-wrap">
                    <div className="entry-portrait"><img src="/sameer-ahmed-g.jpg" alt="Portrait of Sameer Ahmed G" fetchPriority="high" /></div>
                    <span className="entry-portrait-label">01 / THE PERSON BEHIND THE CODE</span>
                </div>
            </div>
            <button className="entry-scroll" type="button" onClick={enter}><ArrowDown size={19} aria-hidden="true" /> SCROLL OR SWIPE UP TO ENTER</button>
        </section>
    );
}
