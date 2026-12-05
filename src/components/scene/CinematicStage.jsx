import { Component, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { MathUtils } from "three";
import TechnicalModels from "./TechnicalModels";
import TechnicalFallback from "./TechnicalFallback";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const palette = {
  hero: "#ff5733", waresync: "#75d2cf", procureflow: "#dda96c", signalweave: "#a4d4a0", aerosim: "#a6c7ff", indiax: "#b4e478", roadguard: "#f5a45d",
  fishconnect: "#5ad8db", autoship: "#a8a8ff", skills: "#ff5733",
  about: "#ff5733", contact: "#ff5733",
};

function Artifact({ mode, progress }) {
  const object = useRef(null);
  const pointer = useRef([0, 0]);
  const color = palette[mode] || palette.hero;
  useEffect(() => {
    const move = e => { if (e.pointerType !== "touch") pointer.current = [e.clientX / window.innerWidth * 2 - 1, e.clientY / window.innerHeight * 2 - 1]; };
    const reset = () => { pointer.current = [0, 0]; };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("blur", reset);
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("blur", reset); };
  }, []);
  useFrame(({ clock, camera }, delta) => {
    if (!object.current) return;
    const t = clock.elapsedTime;
    const p = progress.current;
    const d = 1 - Math.exp(-5 * delta);
    object.current.rotation.x = MathUtils.lerp(object.current.rotation.x, -.18 + pointer.current[1] * .23 + p * .28, d);
    object.current.rotation.y = MathUtils.lerp(object.current.rotation.y, t * .22 + p * 1.25 + pointer.current[0] * .38, d);
    object.current.rotation.z = Math.sin(t * .33) * .12;
    object.current.position.y = Math.sin(t * .8) * .12;
    camera.position.z = MathUtils.lerp(camera.position.z, 7.7 - Math.sin(p * Math.PI) * .8, d);
  });
  return <group ref={object}><TechnicalModels mode={mode} color={color}/></group>;
}

class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}


let webGLSupported;
function supportsWebGL() {
  if (webGLSupported !== undefined) return webGLSupported;
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    webGLSupported = Boolean(gl);
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch { webGLSupported = false; }
  return webGLSupported;
}

export default function CinematicStage({ mode = "hero", className = "" }) {
  const ref = useRef(null);
  const progress = useRef(0);
  const reduced = useReducedMotion();
  const [webGL] = useState(supportsWebGL);
  const [visible, setVisible] = useState(false);
  const [near, setNear] = useState(false);
  const color = palette[mode] || palette.hero;
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .01 });
    const preload = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin: "150px" });
    observer.observe(el); preload.observe(el);
    const update = () => { const box = el.getBoundingClientRect(); progress.current = MathUtils.clamp((window.innerHeight - box.top) / (window.innerHeight + box.height),0,1); };
    update(); window.addEventListener("scroll", update, { passive: true }); window.addEventListener("resize", update);
    return () => { observer.disconnect(); preload.disconnect(); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [reduced]);
  const fallback = <TechnicalFallback color={color} mode={mode} />;
  return <div ref={ref} aria-hidden="true" className={`cinema-stage ${className}`} style={{ "--scene-accent": color }}>
    <div className="cinema-stage__glow" />
    {near && !reduced && webGL ? <SceneBoundary fallback={fallback}>
      <Canvas fallback={fallback} camera={{ position:[0,0,7.7], fov:39 }} dpr={[1, Math.min(1.5, Math.max(1, window.devicePixelRatio || 1))]} frameloop={visible ? "always" : "never"} gl={{ alpha:true, antialias:true, powerPreference:"high-performance" }}>
        <ambientLight intensity={.55} />
        <directionalLight position={[4,5,7]} intensity={2.6} color="#fff2dc" />
        <directionalLight position={[-5,-2,3]} intensity={1.3} color={color} />
        <Environment resolution={128}>
          <Lightformer intensity={3.8} position={[0,5,-2]} scale={[6,3,1]} />
          <Lightformer intensity={2.5} position={[-5,0,1]} rotation={[0,Math.PI/2,0]} scale={[4,8,1]} />
          <Lightformer intensity={1.8} color={color} position={[3,2,3]} scale={[2,6,1]} />
        </Environment>
        <Artifact mode={mode} progress={progress} />
      </Canvas>
    </SceneBoundary> : fallback}
  </div>;
}
