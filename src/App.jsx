import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Focus, Menu, Minus, X } from "lucide-react";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { useChapterMotion } from "./hooks/useChapterMotion";
import { exhibits } from "./data/exhibition";
import ProjectExhibition, { CaseNotes } from "./components/ProjectExhibition";
import { Profile, Expertise, Journey, Contact } from "./components/PortfolioChapters";

const sections = [["Profile", "about"], ["Work", "projects"], ["Toolkit", "skills"], ["Journey", "experience"], ["Credentials", "certificates"], ["Contact", "contact"]];
const pdf = "/Sameer_Ahmed_G_Resume.pdf";
const projectFromHash = () => exhibits.findIndex(p => location.hash === "#project/" + p.id);

function Header({ resume, still, toggleMotion }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const trigger = useRef(null), header = useRef(null), openRef = useRef(false);
  useEffect(() => { openRef.current = open; }, [open]);
  useEffect(() => {
    const anchors = ["home", ...sections.map(([, id]) => id)].map(id => document.getElementById(id));
    function update() {
      const reached = anchors.filter(el => el.getBoundingClientRect().top <= innerHeight * 0.38);
      setActive(reached.at(-1)?.id || "home");
    }
    function dismiss(e) {
      if (e.key === "Escape" && (openRef.current || header.current?.contains(document.activeElement))) { setOpen(false); trigger.current?.focus(); }
    }
    function outside(e) { if (!header.current?.contains(e.target)) setOpen(false); }
    update(); window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("keydown", dismiss); document.addEventListener("pointerdown", outside);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("keydown", dismiss); document.removeEventListener("pointerdown", outside); };
  }, []);
  return <header ref={header} className="header"><div className="header-inner">
    <a href="#home" className="brand" aria-label="Sameer G., home"><img src="/mark.svg" width="29" height="29" alt=""/>Sameer G.</a>
    <button ref={trigger} className="mobile-menu" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"} {open ? <X size={17}/> : <Menu size={17}/>}</button>
    <nav id="main-nav" aria-label="Main navigation" className={open ? "open" : ""}>{sections.map(([label, id]) => <a key={id} href={'#' + id} aria-current={active === id ? "location" : undefined} onClick={() => setOpen(false)}>{label}</a>)}
      <button className="resume" onClick={() => { setOpen(false); resume(); }}>Résumé <ArrowUpRight size={16}/></button>
      <button className="motion-toggle" aria-label={still ? "Enable scene motion" : "Pause scene motion"} aria-pressed={still} title={still ? "Enable scene motion" : "Pause scene motion"} onClick={toggleMotion}>{still ? "▷" : "Ⅱ"}</button>
    </nav></div></header>;
}

function Dialog({ children, close }) {
  const ref = useRef(null);
  const onClose = useRef(close);
  useEffect(() => { onClose.current = close; }, [close]);
  useEffect(() => {
    const el = ref.current, previous = document.activeElement;
    el.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { el.close(); document.body.style.overflow = overflow; if (previous?.isConnected) previous.focus({ preventScroll: true }); };
  }, []);
  return <dialog className="dialog" ref={ref} aria-labelledby="dialog-title" onCancel={e => { e.preventDefault(); onClose.current(); }} onClick={e => { if (e.target === ref.current) onClose.current(); }}>
    <div className="dialog-inner"><button className="dialog-close" aria-label="Close dialog" onClick={close}><X/></button>{children}</div></dialog>;
}

function Hero({ exploded, toggle }) {
  return <section className="hero" id="home"><div className="hero-sticky"><div className="shell hero-shell">
    <div className="hero-line"><span className="meta"><i/>Developer portfolio</span><span className="meta">Chennai, India <span className="geo">/ 13.08° N</span></span></div>
    <h1><span className="hero-first">Sameer </span><span className="hero-last">Ahmed G<span className="dot">.</span></span></h1>
    <div className="hero-drawing">
      <div className="plot" aria-hidden="true"/><div className="scene-slot hero-slot" data-scene="home" aria-hidden="true"><img className="still" src={exploded ? "/studies/expanded.webp" : "/studies/core.webp"} alt="" fetchPriority="high"/></div>
      <span className="drawing-key meta">Fig. 01 <b>/</b> Signal core</span>
      <button className="explode meta" aria-pressed={exploded} onClick={toggle}>{exploded ? <Minus size={15}/> : <Focus size={15}/>} {exploded ? "Assemble" : "Explode view"}</button>
    </div>
    <div className="hero-base"><div><p className="meta"><i/>Software developer & IT student</p><p className="hero-statement">From an interface<br/>to a physical signal.</p></div><a className="button" href="#projects">Explore projects <ArrowDownRight/></a></div>
  </div></div></section>;
}

export default function App() {
  const [index, setIndex] = useState(() => Math.max(0, projectFromHash()));
  const [modal, setModal] = useState(() => projectFromHash() >= 0 ? "project" : null);
  const [cert, setCert] = useState(null), [exploded, setExploded] = useState(false);
  const reducedMotion = useReducedMotion();
  const [motionPreference, setMotionPreference] = useState(null);
  const still = motionPreference ?? reducedMotion;
  useChapterMotion(still);
  const state = useRef({ index, exploded, still });
  useEffect(() => { state.current = { index, exploded, still }; document.documentElement.dataset.motion = still ? "off" : "on"; window.dispatchEvent(new Event("exhibitionchange")); }, [index, exploded, still]);
  useEffect(() => {
    let gone = false, cleanup;
    import("./components/scene/world").then(({ mountWorld }) => { if (!gone) cleanup = mountWorld(state); }).catch(() => { /* The local still and all HTML controls remain available. */ });
    return () => { gone = true; cleanup?.(); };
  }, []);
  useEffect(() => {
    function sync() {
      const i = projectFromHash();
      if (i >= 0) { setIndex(i); setModal("project"); }
      else {
        setModal(null);
        if (location.hash === "#project-index") document.getElementById("project-index").open = true;
      }
    }
    function anchor() {
      if (projectFromHash() >= 0) return;
      const id = location.hash.slice(1);
      if (id === "project-index") document.getElementById(id).open = true;
      if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    }
    anchor(); window.addEventListener("hashchange", sync); window.addEventListener("popstate", sync);
    return () => { window.removeEventListener("hashchange", sync); window.removeEventListener("popstate", sync); };
  }, []);
  function openProject(e, id) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); history.pushState({ exhibition: true }, "", "#project/" + id);
    setIndex(exhibits.findIndex(item => item.id === id)); setModal("project");
  }
  function close() {
    if (modal === "project") {
      if (history.state?.exhibition) history.back();
      else { history.replaceState(null, "", "#projects"); document.getElementById("projects").scrollIntoView({ behavior: "instant" }); }
    }
    setModal(null);
  }
  function toggleExploded() {
    setExploded(!exploded);
  }
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Header resume={() => setModal("resume")} still={still} toggleMotion={() => setMotionPreference(!still)}/>
    <main id="main">
      <Hero exploded={exploded} toggle={toggleExploded}/>
      <Profile/><ProjectExhibition index={index} select={setIndex} openProject={openProject}/>
      <Expertise openProject={openProject}/><Journey showCertificate={c => { setCert(c); setModal("cert"); }}/>
      <Contact resume={() => setModal("resume")}/>
    </main>
    {modal && <Dialog close={close}>
      {modal === "project" && <CaseNotes project={exhibits[index]}/>}
      {modal === "resume" && <><p className="meta">Sameer Ahmed G.</p><h2 id="dialog-title">Résumé</h2><div className="actions"><a className="button" href={pdf} target="_blank" rel="noreferrer">Open PDF <ArrowUpRight/></a><a className="line-link" href={pdf} download>Download PDF</a></div><object className="pdf" data={pdf} type="application/pdf" aria-label="Sameer Ahmed G. résumé"><p>Use the links above to read the PDF.</p></object></>}
      {modal === "cert" && cert && <><p className="meta">{cert.issuer} · {cert.date}</p><h2 id="dialog-title">{cert.title}</h2><img className="certificate-image" src={cert.image} alt={cert.title + " certificate issued to Sameer Ahmed G."}/>{cert.credentialUrl && <a className="line-link" href={cert.credentialUrl} target="_blank" rel="noreferrer">Verify credential <ArrowUpRight/></a>}</>}
    </Dialog>}
  </>;
}
