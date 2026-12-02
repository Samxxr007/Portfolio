import { useState } from "react";
import Instrument from "./Instrument";
import { projects } from "../data/projects";
const works = projects.filter(p => p.featured);
const models = ["Voice waveform", "Feedback strands", "Approval stack", "Turbine study"];
const colors = ["#ff7852", "#66e6c8", "#cea2ff", "#8dd6ff"];

export default function Hero({ motion }) {
  const [mode, setMode] = useState(0);
  const [turn, setTurn] = useState(0);
  const work = works[mode];
  return <section id="projects" className="instrument" style={{"--signal": colors[mode]}}>
    <div className="console-top"><span>Sameer Ahmed G / software engineer</span><span>Chennai, IN</span></div>
    <div className="stage">
      <div className="legend" key={work.id}>
        <span className="micro"><i className="pilot" /> Selected instrument / 0{mode + 1}</span>
        <h1 data-long={work.title.length > 8}>{work.title}<span>.</span></h1>
        <p>{work.description}</p>
        <div className="actions"><a href={work.github}>Explore source ↗</a>{work.deploy && <a href={work.deploy}>Android release ↗</a>}</div>
      </div>
      <figure className="scope"><Instrument mode={mode} turn={turn} motion={motion} />
        <figcaption><span>{models[mode]}</span><button onClick={() => setTurn(t => t + 1)}>Rotate ↻</button></figcaption>
      </figure>
    </div>
    <nav className="patches" aria-label="Select project instrument">{works.map((p,i) => <button key={p.id} aria-pressed={mode === i} onClick={() => { setMode(i); setTurn(0); }}><small>0{i+1}</small>{p.title}<i /></button>)}</nav>
    <details key={work.id} className="notes"><summary>Inside {work.title}</summary><p>{work.architecture}</p><ul>{work.highlights.map(h => <li key={h}>{h}</li>)}</ul><small>{work.tags.join(" / ")}</small></details>
  </section>;
}
