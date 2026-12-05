import { Component, useId, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { MathUtils } from "three";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const palette = {
  hero: "#ff5733", indiax: "#b4e478", roadguard: "#f5a45d",
  fishconnect: "#5ad8db", autoship: "#a8a8ff", skills: "#ff5733",
  about: "#ff5733", contact: "#ff5733",
};

function Ring({ radius = 1, rotation = [0, 0, 0], color, tube = .035, metal = true }) {
  return <mesh rotation={rotation}>
    <torusGeometry args={[radius, tube, 12, 96]} />
    <meshStandardMaterial color={color} metalness={metal ? .8 : .18} roughness={.25} emissive={color} emissiveIntensity={metal ? .04 : .6} />
  </mesh>;
}

function Artifact({ mode, progress }) {
  const object = useRef(null);
  const parts = useRef(null);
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
    if (!object.current || !parts.current) return;
    const t = clock.elapsedTime;
    const p = progress.current;
    const d = 1 - Math.exp(-5 * delta);
    object.current.rotation.x = MathUtils.lerp(object.current.rotation.x, -.18 + pointer.current[1] * .23 + p * .28, d);
    object.current.rotation.y = MathUtils.lerp(object.current.rotation.y, t * .18 + p * 2.3 + pointer.current[0] * .38, d);
    object.current.rotation.z = Math.sin(t * .33) * .12;
    object.current.position.y = Math.sin(t * .8) * .12;
    parts.current.rotation.z = t * -.11 + p * .8;
    camera.position.z = MathUtils.lerp(camera.position.z, 7.7 - Math.sin(p * Math.PI) * .8, d);
  });
  const special = ["indiax", "roadguard", "fishconnect", "autoship"].includes(mode);
  return <group ref={object}>
    <group ref={parts}>
      <Ring radius={2.02} rotation={[.35, .5, .1]} color="#c5bfb1" tube={.025} />
      <Ring radius={1.78} rotation={[1.15, -.45, .3]} color={color} tube={.028} metal={false} />
      <Ring radius={2.28} rotation={[.8, .5, -.6]} color="#77766f" tube={.012} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = i * Math.PI / 6;
        return <mesh key={i} position={[Math.cos(a) * 2.02, Math.sin(a) * 2.02, 0]} rotation={[0, 0, a]}>
          <boxGeometry args={[i % 3 === 0 ? .14 : .05, .035, .035]} />
          <meshBasicMaterial color={i % 3 === 0 ? color : "#bcb7ac"} />
        </mesh>;
      })}
    </group>
    {mode === "roadguard" ? <group rotation={[.35, .2, 0]}>
      <mesh><boxGeometry args={[2.4, .16, 2.4]} /><meshStandardMaterial color="#424642" metalness={.55} roughness={.48} /></mesh>
      {[-.72, 0, .72].map(x => <mesh key={x} position={[x, .1, 0]}><boxGeometry args={[.025, .018, 2.35]} /><meshBasicMaterial color="#e5dfcf" /></mesh>)}
      {[[-.65,.55],[.45,-.4],[.75,.65]].map(([x,z],i) => <group key={i} position={[x,.24,z]}><mesh><boxGeometry args={[.38,.25,.38]} /><meshStandardMaterial color={color} wireframe /></mesh><mesh><sphereGeometry args={[.07,12,12]} /><meshBasicMaterial color={color} /></mesh></group>)}
      <mesh position={[0,.95,0]}><boxGeometry args={[.55,.3,.75]} /><meshStandardMaterial color="#d3cbbd" metalness={.65} roughness={.24} /></mesh>
    </group> : mode === "fishconnect" ? <group>
      {Array.from({length: 9}, (_, i) => <mesh key={i} rotation={[Math.PI/2,0,0]} position={[0,(i-4)*.23,0]} scale={[1 + Math.sin(i*.65)*.23,1,1]}>
        <torusGeometry args={[1.12,.045,10,90]} /><meshStandardMaterial color={i%3===0 ? "#e5eee9" : color} metalness={.3} roughness={.24} emissive={color} emissiveIntensity={.14} />
      </mesh>)}
      <mesh><icosahedronGeometry args={[.58,2]} /><meshStandardMaterial color={color} metalness={.65} roughness={.2} /></mesh>
    </group> : mode === "autoship" ? <group rotation={[.15,.2,.25]}>
      {[-1,0,1].map((y,i) => <group key={y} position={[0,y*.82,0]} rotation={[0,i*.24,0]}>
        <mesh><boxGeometry args={[1.55,.42,1.55]} /><meshStandardMaterial color={i===1 ? color : "#b9b7b2"} metalness={.65} roughness={.27} /></mesh>
        {[-.46,0,.46].map(x => <mesh key={x} position={[x,0,.79]}><boxGeometry args={[.15,.075,.025]} /><meshBasicMaterial color={i===1 ? "#292934" : color} /></mesh>)}
      </group>)}
    </group> : mode === "indiax" ? <group>
      {Array.from({length: 7}, (_, i) => { const a=i*Math.PI*2/7; return <group key={i} position={[Math.cos(a)*1.18,Math.sin(a)*1.18,Math.sin(a*2)*.4]}><mesh><icosahedronGeometry args={[.25,1]} /><meshStandardMaterial color={color} metalness={.42} roughness={.32} /></mesh></group>; })}
      <mesh><dodecahedronGeometry args={[.72,0]} /><meshStandardMaterial color="#d5d3c4" metalness={.72} roughness={.24} /></mesh>
      <Ring radius={1.18} color={color} tube={.025} metal={false} />
    </group> : mode === "skills" ? <group>
      <mesh><icosahedronGeometry args={[.8,1]} /><meshStandardMaterial color="#d8d6cc" metalness={.8} roughness={.25} /></mesh>
      {Array.from({length:6},(_,i)=>{
        const a=i*Math.PI/3;
        return <group key={i} rotation={[0,0,a]}><mesh position={[1.2,0,0]}><boxGeometry args={[.75,.025,.025]}/><meshBasicMaterial color={color}/></mesh><mesh position={[1.55,0,0]}><octahedronGeometry args={[.23]}/><meshStandardMaterial color={i%2===0?color:"#e8ddd0"} metalness={.55} roughness={.24}/></mesh></group>;
      })}
    </group> : mode === "contact" ? <group rotation={[.25,.2,-.3]}>
      <Ring radius={.92} rotation={[.4,0,0]} color="#ddd6c9" tube={.18} />
      <group position={[.55,.38,.25]}><Ring radius={.92} rotation={[0,1.12,.3]} color={color} tube={.16} /></group>
      <mesh position={[-.6,-.5,.32]}><sphereGeometry args={[.17,20,20]}/><meshStandardMaterial color="#ddd6c9" metalness={.85} roughness={.15}/></mesh>
    </group> : <group>
      <mesh rotation={[.4,.15,.35]}>
        <torusKnotGeometry args={[.88,.31,160,24,2,3]} />
        <meshStandardMaterial color="#d8d6cc" metalness={.88} roughness={.23} />
      </mesh>
      <Ring radius={1.43} rotation={[1.45,.22,.1]} color={color} tube={.055} metal={false} />
    </group>}
    {special && <Ring radius={1.55} rotation={[Math.PI/2,0,0]} color={color} tube={.015} />}
  </group>;
}

class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function Fallback({ color, mode }) {
  const id = useId();
  return <svg className="cinema-fallback" viewBox="0 0 400 400" aria-hidden="true">
    <defs><radialGradient id={id}><stop stopColor="#e9e4d8"/><stop offset=".45" stopColor="#86847f"/><stop offset=".78" stopColor="#292a28"/><stop offset="1" stopColor="#b6b0a2"/></radialGradient></defs>
    <g className="cinema-fallback__orbits" fill="none">
      <ellipse cx="200" cy="200" rx="157" ry="123" stroke="#8b8980" transform="rotate(-28 200 200)"/>
      <ellipse cx="200" cy="200" rx="157" ry="76" stroke={color} strokeWidth="3" transform="rotate(48 200 200)"/>
    </g>
    <g className="cinema-fallback__object" strokeLinecap="round" strokeLinejoin="round">
      {mode === "indiax" ? <>
        <polygon points="200,135 257,167 257,233 200,265 143,233 143,167" fill={`url(#${id})`} stroke="#ddd6c9"/>
        {Array.from({length:7},(_,i)=>{const a=i*Math.PI*2/7;return <g key={i}><line x1="200" y1="200" x2={200+115*Math.cos(a)} y2={200+115*Math.sin(a)} stroke={color} opacity=".6"/><circle cx={200+115*Math.cos(a)} cy={200+115*Math.sin(a)} r="13" fill={color} stroke="#e5e2d5"/></g>;})}
      </> : mode === "roadguard" ? <>
        <path d="M75 212 204 130 328 210 200 294Z" fill="#454b49" stroke="#999"/>
        <path d="M135 174 260 251 M200 140 325 215 M80 216 208 295" fill="none" stroke="#d3d0c6" strokeWidth="2" strokeDasharray="12 8"/>
        {[[155,205],[238,223],[210,170]].map(([x,y],i)=><g key={i} stroke={color} fill="none"><rect x={x-19} y={y-13} width="38" height="26" strokeWidth="2"/><circle cx={x} cy={y} r="3" fill={color}/></g>)}
      </> : mode === "fishconnect" ? <>
        {Array.from({length:9},(_,i)=><ellipse key={i} cx="200" cy={125+i*19} rx={95+Math.sin(i*.65)*22} ry="32" fill="none" stroke={i%3===0?"#e5eee9":color} strokeWidth="3"/>)}
        <circle cx="200" cy="200" r="41" fill={`url(#${id})`} stroke={color}/>
      </> : mode === "autoship" ? <>
        {[0,1,2].map(i=><g key={i} transform={`translate(0 ${i*62})`}><path d="M111 111 200 63 289 111 200 159Z" fill={i===1?color:"#b9b7b2"} stroke="#ece6db"/><path d="M111 111 200 159 289 111 289 143 200 191 111 143Z" fill="#343632" stroke="#888"/><path d="M145 141l21 12" stroke={color} strokeWidth="4"/></g>)}
      </> : mode === "skills" ? <>
        {Array.from({length:6},(_,i)=>{const a=i*Math.PI/3;const x=200+105*Math.cos(a),y=200+105*Math.sin(a);return <g key={i}><line x1="200" y1="200" x2={x} y2={y} stroke={color} strokeWidth="2"/><rect x={x-9} y={y-9} width="18" height="18" transform={`rotate(45 ${x} ${y})`} fill={color}/></g>;})}
        <polygon points="200,150 250,180 237,238 163,238 150,180" fill={`url(#${id})`} stroke="#ddd"/>
      </> : mode === "contact" ? <>
        <ellipse cx="165" cy="200" rx="62" ry="87" transform="rotate(-38 165 200)" fill="none" stroke={`url(#${id})`} strokeWidth="25"/>
        <ellipse cx="235" cy="200" rx="62" ry="87" transform="rotate(-38 235 200)" fill="none" stroke={color} strokeWidth="23"/>
      </> : <path d="M110 200c0-105 180-110 180 0s-180 105-180 0c0-65 127-93 127-15s-127 95-127 15" fill="none" stroke={`url(#${id})`} strokeWidth="33" strokeLinecap="round"/>}
    </g>
  </svg>;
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
  const fallback = <Fallback color={color} mode={mode} />;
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
