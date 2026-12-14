import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

// All images are renders of OrbitalCore itself, not an alternative laptop model.
// A single small poster loads immediately; the rendered sequence is only fetched
// when WebGL cannot provide the interactive shot.
const ROOT = "/workstation/";
const WIDTH = 640, HEIGHT = 480, COLS = 6;
const smooth = (x,a,b) => { const t = Math.max(0, Math.min(1,(x-a)/(b-a))); return t*t*(3-2*t); };
export default function SceneFallback({ className = "", progressRef, fullscreenRef, animate = false }) {
    const canvasRef = useRef(null);
    const [ready, setReady] = useState(false);
    const reduced = useReducedMotion();
    useEffect(() => {
        if (!animate || reduced) return;
        const canvas = canvasRef.current;
        const context = canvas?.getContext("2d");
        if (!context) return;
        let alive = true, animation, visible = true, started = 0, previous = "", first = true;
        const images = [new Image(), new Image()];
        const draw = (time) => {
            if (!alive) return;
            if (!started) started = time;
            if (visible && !document.hidden) {
                const p = Math.max(0, Math.min(1, progressRef?.current ?? 0));
                const opening = smooth(p,.035,.38);
                let set = 0, frame = 0;
                if (p > .10) { set = 1; frame = Math.min(11,Math.round(p/.38*11)); }
                else {
                    const yaw = ((time-started)*.00030) * (1-opening);
                    frame = Math.floor((((yaw/(Math.PI*2))*24)%24+24)%24);
                    if (p > .05) frame = Math.round(frame*(1-smooth(p,.05,.1))) % 24;
                }
                const key = `${set}:${frame}`;
                if (previous !== key) {
                    context.clearRect(0,0,WIDTH,HEIGHT);
                    context.drawImage(images[set],(frame%COLS)*WIDTH,Math.floor(frame/COLS)*HEIGHT,WIDTH,HEIGHT,0,0,WIDTH,HEIGHT);
                    previous = key;
                    if (first) { first = false; setReady(true); }
                }
            }
            animation = requestAnimationFrame(draw);
        };
        const observer = new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;});
        observer.observe(canvas);
        Promise.all(images.map((image,i)=>{ image.src = ROOT + (i ? "opening.webp" : "rotation.webp"); return image.decode(); })).then(()=>{if(alive)animation=requestAnimationFrame(draw);}).catch(()=>{});
        return ()=>{alive=false;observer.disconnect();cancelAnimationFrame(animation);};
    }, [animate, reduced, progressRef, fullscreenRef]);
    return <div className={`workstation-fallback ${className}`} role="img" aria-label="Silver laptop workstation">
        <div className="workstation-fallback__frame">
            <img src={`${ROOT}poster.webp`} width={WIDTH} height={HEIGHT} alt="" aria-hidden="true" fetchPriority="high" decoding="async" style={{visibility:ready?"hidden":"visible"}}/>
            {animate && !reduced && <canvas ref={canvasRef} width={WIDTH} height={HEIGHT} aria-hidden="true" style={{visibility:ready?"visible":"hidden"}}/>}
        </div>
    </div>;
}
