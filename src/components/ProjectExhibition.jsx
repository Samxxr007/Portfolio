import { useState } from "react";
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { exhibits, studies, twoDigits } from "../data/exhibition";

export function CaseNotes({ project }) {
  return <>
    <p className="meta">{project.status}</p>
    <h2 id="dialog-title">{project.title}</h2>
    <p className="intro">{project.description}</p>
    {project.id === "voxrelay" && <figure className="case-screen phone-screen"><img src="/studies/voxrelay-app.webp" alt="VoxRelay Android home screen with manual light control, voice input and connection status."/><figcaption>Android app · offline emulator capture</figcaption></figure>}
    {["cityclean", "pollution"].includes(project.id) && <figure className="case-screen"><img src={'/studies/' + project.id + '-dashboard.webp'} alt={project.title + " dashboard with sample readings"}/><figcaption>Project dashboard · {project.id === "pollution" ? "built-in simulator" : "sample telemetry"}</figcaption></figure>}
    <h3>How it works</h3>
    <ol className="flow">{project.architecture.split("→").map(step => <li key={step}>{step.trim()}</li>)}</ol>
    <h3>Inside the project</h3>
    <ul className="features">{project.highlights.map(item => <li key={item}>{item}</li>)}</ul>
    <p className="meta">Built with</p><p>{project.tags.join(" · ")}</p>
    {project.metric && <p className="reported">Project notes · {project.metric}</p>}
    <div className="actions">{project.github && <a className="button" href={project.github} target="_blank" rel="noreferrer">Repository <ArrowUpRight/></a>}
      {project.deploy && <a className="line-link" href={project.deploy} target="_blank" rel="noreferrer">{project.deployLabel || "Live project"} <ArrowUpRight/></a>}</div>
  </>;
}

export default function ProjectExhibition({ index, select, openProject }) {
  const p = exhibits[index];
  const study = studies[p.id] || ["Architecture study", p.category, p.status];
  const [filter, setFilter] = useState("");
  const categories = [...new Set(exhibits.map(item => item.category))];
  const filtered = exhibits.filter(item => !filter || item.category === filter);
  return <section id="projects" className="work chapter">
    <div className="shell">
      <div className="section-top"><span className="meta"><i/>Project exhibition</span><span className="meta">{twoDigits(exhibits.length)} builds</span></div>
      <div className="work-marquee" aria-hidden="true"/>
      <div className="work-heading"><h2>Selected work<span>.</span></h2><a className="line-link" href="#project-index">Browse index <ArrowDownRight/></a></div>
      <div className={'exhibit exhibit-' + (studies[p.id] ? p.id : 'archive')}>
        <div className="exhibit-art">
          <div className="art-grid" aria-hidden="true"/>
          <div className="plate-id meta">FIG. {twoDigits(index + 2)} <b>/</b> {study[0]}</div>
          <div data-scene="gallery" className="scene-slot gallery-slot" aria-hidden="true">
            <img className="still" src={'/studies/' + p.id + '.webp'} alt="" loading="lazy"/>
          </div>
          <span className="model-caption meta">Concept model</span>
        </div>
        <div className="project-description">
          <div aria-live="polite" aria-atomic="true" key={p.id} className="project-text">
            <p className="meta">{study[1]}</p><h3>{p.title}</h3><p>{p.description}</p>
            <div className="tags">{p.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          </div>
          <a className="button" href={'#project/' + p.id} onClick={event => openProject(event, p.id)}>Case study <ArrowUpRight/></a>
        </div>
      </div>
      <div className="work-controls">
        <label className="picker"><span className="meta">On view</span><select aria-label="Project on view" value={index} onChange={event => select(Number(event.target.value))}>
          {exhibits.map((item, i) => <option value={i} key={item.id}>{twoDigits(i + 1)} / {item.title}</option>)}</select><ChevronDown size={16}/></label>
        <div className="prev-next"><button aria-label="Previous project" onClick={() => select((index + exhibits.length - 1) % exhibits.length)}><ArrowLeft/></button><button aria-label="Next project" onClick={() => select((index + 1) % exhibits.length)}><ArrowRight/></button></div>
      </div>
      <details className="index" id="project-index"><summary>Project index <span>{twoDigits(exhibits.length)} <ChevronDown/></span></summary>
        <label className="filter">Discipline <select value={filter} onChange={e => setFilter(e.target.value)}><option value="">All disciplines</option>{categories.map(c => <option key={c}>{c}</option>)}</select></label>
        <ul>{filtered.map(item => <li key={item.id}><a href={'#project/' + item.id} onClick={event => openProject(event, item.id)}><span>{item.title}</span><span className="meta">{item.category}</span><ArrowUpRight size={18}/></a><p>{item.description}</p></li>)}</ul>
      </details>
    </div>
  </section>;
}

