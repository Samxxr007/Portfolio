import { useState } from "react";
import { ArrowUpRight, ArrowUp, Plus } from "lucide-react";
import { experiences, certificates, skillGroups } from "../data/profile";
import { appliedSkills, exhibits, twoDigits } from "../data/exhibition";

export function Profile() {
  return <section id="about" className="profile chapter"><div className="profile-kinetic" aria-hidden="true"/><div className="shell profile-layout">
    <figure className="portrait"><div className="portrait-frame"><img src="/portrait.webp" alt="Sameer Ahmed G." width="760" height="760" loading="lazy"/></div><figcaption className="meta">Sameer Ahmed G. <span>Chennai, IN</span></figcaption></figure>
    <div className="profile-copy"><p className="meta"><i/>Profile</p><h2><span className="line-mask"><span>Beyond the</span></span> <span className="line-mask"><span><em>screen.</em></span></span></h2>
      <p className="intro">I’m an Information Technology student in Chennai who likes seeing software do something in the physical world.</p>
      <p className="profile-body">At SIMATS, I study the systems behind the interface. At Truck Hai, I build driver and fleet experiences with React Native and Go. My own projects take that curiosity from Android and Bluetooth to computer vision and city sensors.</p>
      <a className="line-link" href="#experience">Education & experience <ArrowUpRight/></a>
    </div>
  </div></section>;
}

export function Expertise({ openProject }) {
  const [active, setActive] = useState(0);
  const [id, example] = appliedSkills[active];
  const project = exhibits.find(p => p.id === id);
  return <section id="skills" className="toolkit chapter"><div className="shell">
    <div className="section-top"><p className="meta"><i/>Technical practice</p></div>
    <h2>The toolkit<span>.</span></h2><div className="tool-layout">
      <div className="disciplines">{skillGroups.map((group, i) => <button key={group.title} style={{ "--i": i }} aria-pressed={active === i} onClick={() => setActive(i)}><span>{group.title}</span><ArrowUpRight/></button>)}</div>
      <div className="tool-sheet" aria-live="polite" key={id}><p className="meta">Applied in practice</p><h3>{skillGroups[active].skills.join(" / ")}</h3><p>{example}</p><a href={'#project/' + id} onClick={e => openProject(e, id)} className="line-link">{project.title} <ArrowUpRight/></a></div>
    </div></div></section>;
}

export function Journey({ showCertificate }) {
  return <section className="journey chapter" id="experience"><div className="shell">
    <p className="meta"><i/>Education & experience</p><h2>Field notes<span>.</span></h2>
    <div className="journey-layout"><div className="degree"><p className="meta">SIMATS University</p><h3>B.Tech<br/><em>Information Technology</em></h3><p>Saveetha School of Engineering, Chennai</p><strong>9.35 <small>/ 10 CGPA</small></strong></div>
    <div className="roles">{experiences.map(item => <details key={item.id}><summary><span className="meta">{item.period}</span><strong>{item.company}</strong><span>{item.role}</span><Plus size={18}/></summary>
      <div className="role-detail"><p>{item.subline} · {item.location}</p><ul>{item.points.map(point => <li key={point.label}>{point.desc}</li>)}</ul><p>{item.skills.join(" · ")}</p></div></details>)}</div></div>
    <div id="certificates" className="certificates"><h3>Credentials</h3><div>{certificates.map((c, i) => <button key={c.title} style={{ "--i": i }} onClick={() => showCertificate(c)}><small className="meta">{twoDigits(i + 1)}</small><span>{c.title}<small>{c.issuer} · {c.date}{c.score && ' · ' + c.score}</small></span><ArrowUpRight/></button>)}</div></div>
  </div></section>;
}

export function Contact({ resume }) {
  const [status, setStatus] = useState("idle");
  async function submit(e) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch("https://formspree.io/f/mzdjdker", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) throw new Error("Submission failed");
      form.reset(); setStatus("sent");
    } catch { setStatus("error"); }
  }
  return <section className="contact chapter" id="contact"><div className="shell">
    <p className="meta"><i/>Contact</p><div className="contact-layout"><div><h2><span className="line-mask"><span>Let’s</span></span> <span className="line-mask"><span><em>talk.</em></span></span></h2>
      <a className="contact-mail" href="mailto:sameerahmedg666@gmail.com">sameerahmedg666@gmail.com <ArrowUpRight/></a>
      <div className="actions"><a href="https://github.com/Samxxr007" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/sameer2007/" target="_blank" rel="noreferrer">LinkedIn ↗</a><button onClick={resume}>Résumé ↗</button></div>
      </div><div className="closing-art scene-slot" data-scene="contact" aria-hidden="true"><img className="still" src="/studies/core.webp" loading="lazy" alt=""/></div></div>
    <details className="write"><summary>Write a message <Plus/></summary><form onSubmit={submit}>
      <label>Name<input required name="name" autoComplete="name"/></label><label>Email<input required type="email" name="email" autoComplete="email"/></label><label>Subject<input required name="subject"/></label><label>Message<textarea required rows="3" name="message"/></label>
      <button className="button" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"} <ArrowUpRight/></button>
      <p role="status">{status === "sent" ? "Message sent. Thanks for getting in touch." : status === "error" ? "Delivery failed. Try again or use the email link above." : ""}</p></form></details>
    <footer><span>© {new Date().getFullYear()} Sameer Ahmed G.</span><a href="#home">Back to top <ArrowUp size={15}/></a></footer>
  </div></section>;
}

