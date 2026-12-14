import { Component, useState, useEffect, useRef, useCallback } from "react";
import { Canvas } from "@react-three/fiber";
import OrbitalCore from "./OrbitalCore";
import SceneLighting from "./SceneLighting";
import SceneFallback from "./SceneFallback";
import { useWebGL } from "../../hooks/useWebGL";
import { useReducedMotion } from "../../hooks/useReducedMotion";

class LaptopSceneBoundary extends Component {
    state = { failed: false };
    static getDerivedStateFromError() { return { failed: true }; }
    render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

export default function PortfolioCanvas({ className = "", progressRef, fullscreenRef }) {
    const containerRef = useRef(null);
    const [isVisible, setIsVisible] = useState(true);
    const hasWebGL = useWebGL();
    const [contextLost, setContextLost] = useState(false);
    const [sceneReady,setSceneReady] = useState(false);
    const markReady = useCallback(()=>setSceneReady(true),[]);
    const reducedMotion = useReducedMotion();

    // IntersectionObserver to pause the render loop when scrolled off-screen
    useEffect(() => {
        const container = containerRef.current;
        if (!container || typeof IntersectionObserver === "undefined") return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsVisible(entry.isIntersecting);
            },
            { threshold: 0.05 }
        );

        observer.observe(container);
        return () => observer.disconnect();
    }, []);

    const fallback = <SceneFallback progressRef={progressRef} fullscreenRef={fullscreenRef} animate />;
    // When WebGL fails, use offline renders of the exact same model.
    if (!hasWebGL || contextLost) {
        return (
            <div ref={containerRef} className={`w-full h-full ${className}`}>
                {fallback}
            </div>
        );
    }

    return (
        <div
            ref={containerRef}
            className={`w-full h-full relative pointer-events-none select-none ${className}`}
            aria-hidden="true"
            role="presentation"
        >
            <LaptopSceneBoundary fallback={fallback}>
            {!sceneReady && <div className="absolute inset-0"><SceneFallback progressRef={progressRef} fullscreenRef={fullscreenRef}/></div>}
            <div style={{width:"100%",height:"100%",opacity:sceneReady?1:0}}>
            <Canvas
                camera={{ position: [0, .6, 8], fov: 40 }}
                // Active continuous rendering when in viewport; completely stopped when off-screen
                frameloop={isVisible ? (reducedMotion ? "demand" : "always") : "never"}
                onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", event => { event.preventDefault(); setContextLost(true); }, { once: true })}
                dpr={[1, Math.min(typeof window !== "undefined" ? window.devicePixelRatio : 1, 1.25)]}
                gl={{
                    antialias: true,
                    alpha: true,
                    powerPreference: "high-performance",
                    preserveDrawingBuffer: false,
                }}
            >
                <SceneLighting progressRef={progressRef} reducedMotion={reducedMotion} />
                <OrbitalCore reducedMotion={reducedMotion} progressRef={progressRef} fullscreenRef={fullscreenRef} onReady={markReady} />
            </Canvas>
            </div>
            </LaptopSceneBoundary>
        </div>
    );
}

