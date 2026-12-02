import { useState } from "react";
import { projects, categories } from "../data/projects";
const archive = projects.filter(p => !p.featured);

export default function Projects() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const filtered = archive.filter(p => (category === "All" || category === p.category) && [p.title,...p.tags].join(" ").toLowerCase().includes(query.toLowerCase().trim()));
  return <section className="archive zone" id="archive"><div className="section-heading"><span className="micro">Project archive</span><h2>Back catalogue<span>.</span></h2></div>
    <div className="filters"><label>Search projects<input type="search" value={query} placeholder="Name or technology" onChange={e=>setQuery(e.target.value)} /></label><div className="chooser">{categories.map(c=><button key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div></div>
    <p className="micro" aria-live="polite">{filtered.length} projects</p>
    {filtered.map(p=><details className="archive-row" key={p.id || p.title}><summary>{p.title}<span>＋</span></summary><div><p>{p.description}</p><small>{p.tags.join(" / ")}</small><p>{p.architecture}</p>{p.highlights && <ul>{p.highlights.map(h=><li key={h}>{h}</li>)}</ul>}<div className="actions"><a href={p.github}>Source ↗</a>{p.deploy && <a href={p.deploy}>Live build ↗</a>}</div></div></details>)}
  </section>;
}
