import { useEffect, useRef, useState } from "react";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Studio from "./components/Studio";
import Contact from "./components/Contact";
import "./studio.css";

const links = [["projects","Instruments"],["archive","Archive"],["about","Studio"],["certificates","Proofs"],["contact","Contact"]];

export default function App() {
  const [motion,setMotion] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [active,setActive] = useState("projects");
  const root = useRef(null);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setMotion(!preference.matches);
    preference.addEventListener("change",change);
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    },{rootMargin:"-12% 0px -60% 0px"});
    links.forEach(([id])=>observer.observe(document.getElementById(id)));
    return () => {preference.removeEventListener("change",change);observer.disconnect();};
  },[]);
  useEffect(() => {
    const el = root.current;
    const progress = () => el.style.setProperty("--progress", String(window.scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)));
    progress(); window.addEventListener("scroll",progress,{passive:true});
    return () => window.removeEventListener("scroll",progress);
  },[]);
  useEffect(() => {
    if (!motion) return;
    const animations = [];
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        animations.push(entry.target.animate([
          { transform: "translateY(14px) rotate(-1deg)", opacity: 0.48 },
          { transform: "none", opacity: 1 }
        ], { duration: 430, easing: "cubic-bezier(.2,.7,.2,1)" }));
        reveal.unobserve(entry.target);
      }
    }, {threshold:0.25});
    root.current.querySelectorAll(".section-heading h2,.portrait,.filters,.timeline>h3,.channels").forEach(el=>reveal.observe(el));
    return () => {reveal.disconnect();animations.forEach(a=>a.cancel());};
  },[motion]);
  function reactToPointer(event) {
    if (!motion || event.pointerType !== "mouse") return;
    const panel = event.target.closest(".studio-grid,.scope,.proof,.archive-row,.paper");
    if (!panel) return;
    const rect = panel.getBoundingClientRect();
    panel.style.setProperty("--mx",String((event.clientX-rect.left)/rect.width-.5));
    panel.style.setProperty("--my",String((event.clientY-rect.top)/rect.height-.5));
  }
  return <div className="broadcast" id="home" ref={root} data-motion={motion} onPointerMove={reactToPointer}>
    <a className="skip" href="#projects">Skip to instruments</a>
    <header className="mast"><a className="brand" href="#home"><b aria-hidden="true">∿</b> Sameer Ahmed G</a>
      <nav aria-label="Portfolio">{links.map(([id,label])=><a href={"#"+id} aria-current={active===id?"location":undefined} key={id}>{label}</a>)}</nav>
      <button className="transport" aria-label="Enable site motion" aria-pressed={motion} onClick={()=>setMotion(m=>!m)}>{motion?"Ⅱ Pause motion":"▷ Play motion"}</button>
    </header>
    <main><Hero motion={motion}/><Projects/><Studio/><Contact/></main>
    <footer><a href="/Sameer_Ahmed_G_Resume.pdf">Download résumé ↗</a><a href="#home">Back to top ↑</a></footer>
  </div>;
}
