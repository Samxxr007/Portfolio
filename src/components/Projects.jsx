import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion as Motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowDown, ArrowUpRight, ChevronDown, ChevronUp, Github, ScanEye, Film, Maximize2 } from "lucide-react";
import ProjectSpecsModal from "./ProjectSpecsModal";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { projects, categories } from "../data/projects";
import "../project-cases.css";

// The graphic choreography is editorial; the screenshots and film are original
// captures of each running application. No simulated overlays obscure the UI.
const caseDirections = {
    waresync: {
        accent: "#7fb8ff", atmosphere: "#14253b", label: "Autonomous systems",
        hook: "Robots that coordinate, not collide.",
        film: "Inside the digital twin", detail: "Warehouse simulation and fleet control",
        steps: ["Plan routes", "Negotiate intent", "Coordinate fleet"], motif: "route",
    },
    procureflow: {
        accent: "#b4df9e", atmosphere: "#183128", label: "Enterprise infrastructure",
        hook: "One workflow, from request to payment.",
        film: "From procurement to quality", detail: "Procurement console and intelligent QA",
        steps: ["Raise requisition", "Approve & fulfil", "Verify & test"], motif: "workflow",
    },
    signalweave: {
        accent: "#e9bb7e", atmosphere: "#32251c", label: "Product intelligence",
        hook: "Make sense of the signals.",
        film: "Exploring the signal landscape", detail: "Feedback analytics and design intelligence",
        steps: ["Collect feedback", "Structure signals", "Surface insights"], motif: "signal",
    },
    roadguard: {
        accent: "#76d9e8", atmosphere: "#142731", label: "Computer vision",
        hook: "See the damage. Locate the risk.",
        film: "Inside the monitoring console", detail: "Road monitoring and spatial detection",
        steps: ["Capture frames", "Detect damage", "Map locations"], motif: "scan",
    },
    aerosim: {
        accent: "#acb9ff", atmosphere: "#22273e", label: "Aerospace engineering",
        hook: "Understand how aircraft components evolve.",
        film: "Exploring the aircraft digital twin", detail: "Fleet and component health registry",
        steps: ["Observe flights", "Model degradation", "Review evidence"], motif: "flight",
    },
};

function DemoFilm({ project, direction, reducedMotion }) {
    const videoRef = useRef(null);
    const attempted = useRef(false);
    useEffect(() => {
        const video = videoRef.current;
        if (!video || reducedMotion || !("IntersectionObserver" in window)) return;
        // A silent film begins once it is actually visible. Leaving the view
        // pauses it; after that the native controls are entirely in the user's hands.
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.intersectionRatio >= .65 && !attempted.current) {
                attempted.current = true;
                video.play().catch(() => {});
            } else if (!entry.isIntersecting && !video.paused) {
                video.pause();
            }
        }, { threshold: [0, .65] });
        observer.observe(video);
        return () => observer.disconnect();
    }, [reducedMotion]);
    return <figure className="case-film">
        <div className="case-media-label"><Film size={14} aria-hidden="true" /><span>02 / MOTION STUDY</span><span>SCREEN RECORDING</span></div>
        <video ref={videoRef} controls muted playsInline preload="none" poster={`/project-media/${project.id}.jpg`} aria-label={`${project.title} actual application demo recording`}>
            <source src={`/project-media/${project.id}.mp4`} type="video/mp4" />
            <a href={`/project-media/${project.id}.mp4`}>Download demonstration recording</a>
        </video>
        <figcaption><strong>{direction.film}</strong><span>Actual application · demonstration data</span></figcaption>
    </figure>;
}

function CaseMotif({ motif }) {
    // Purpose-built, decorative paths, explicitly separate from actual UI captures.
    const paths = {
        route: "M0 90 H53 V60 H110 V18 H168 V48 H235 V9 H300",
        workflow: "M0 72 H75 V43 H150 V72 H225 V20 H300",
        signal: "M0 85 C25 85 28 21 53 21 S86 73 110 73 S137 36 160 36 S185 12 205 12 S246 62 268 62 S285 27 300 27",
        scan: "M0 75 H58 L75 52 L93 94 L117 24 L138 75 H193 L210 48 L225 75 H300",
        flight: "M0 94 Q95 12 170 24 T300 9",
    };
    return <svg className={`case-motif case-motif--${motif}`} viewBox="0 0 300 110" fill="none" aria-hidden="true" focusable="false">
        <path d={paths[motif]} stroke="currentColor" strokeWidth=".8" opacity=".2" />
        <Motion.path d={paths[motif]} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: .4 }} transition={{ duration: 1.7, ease: [0.22, 1, 0.36, 1] }} />
    </svg>;
}

function ProjectCase({ project, index, total, reducedMotion, onDetails }) {
    const direction = caseDirections[project.id];
    const stage = useRef(null);
    const header = useRef(null);
    const capture = useRef(null);
    const { scrollYProgress: headingProgress } = useScroll({ target: header, offset: ["start 97%", "start 66%"] });
    const { scrollYProgress: captureProgress } = useScroll({ target: capture, offset: ["start 98%", "start 64%"] });
    const titleOpacity = useTransform(headingProgress, [0, 1], [.82, 1]);
    const mediaOpacity = useTransform(captureProgress, [0, 1], [.88, 1]);
    const { scrollYProgress } = useScroll({ target: stage, offset: ["start end", "center center"] });
    const progress = useTransform(scrollYProgress, [0, 1], [.12, 1]);
    const number = String(index + 1).padStart(2, "0");
    const image = `/project-media/${project.id}.jpg`;
    return (
        <article id={`case-${project.id}`} className={`project-case project-case--${direction.motif}`} style={{ "--case-accent": direction.accent, "--case-atmosphere": direction.atmosphere }} aria-labelledby={`case-title-${project.id}`}>
            <div className="case-atmosphere" aria-hidden="true" />
            <Motion.header ref={header} className="case-header case-scroll-reveal" style={reducedMotion ? undefined : { opacity: titleOpacity }}>
                <div>
                    <div className="case-kicker"><span>CASE {number} / {String(total).padStart(2,"0")}</span><span>{direction.label}</span></div>
                    <div className="case-title-mask">
                        <h3 id={`case-title-${project.id}`}>{project.title}<span>.</span></h3>
                    </div>
                    <p className="case-hook">{direction.hook}</p>
                </div>
                <div className="case-header__meta">
                    <span className="case-status"><i />{project.status}</span>
                    <span className="case-subtitle">{project.subtitle}</span>
                </div>
            </Motion.header>
            <div className="case-layout" ref={stage}>
                <div className="case-primary">
                    <Motion.figure ref={capture} className="case-screen case-scroll-reveal" style={reducedMotion ? undefined : { opacity: mediaOpacity }}>
                        <div className="case-media-label"><span className="case-record-dot" /> <span>01 / APPLICATION CAPTURE</span><span>ORIGINAL INTERFACE</span></div>
                        <a href={image} target="_blank" rel="noopener noreferrer" className="case-screen__link" aria-label={`Open full-size ${project.title} screenshot`}>
                            <img src={image} loading="lazy" decoding="async" width="1280" height="800" alt={`${project.title}: ${direction.detail}`} />
                            <span className="case-expand"><Maximize2 size={15} aria-hidden="true" /> Full screen</span>
                        </a>
                        <figcaption><span>{direction.detail}</span><ArrowUpRight size={15} aria-hidden="true" /></figcaption>
                    </Motion.figure>
                    <div className="case-process" aria-label="Conceptual system workflow">
                        <div className="case-process__label"><span>HOW IT WORKS</span><span>CONCEPTUAL WORKFLOW</span></div>
                        <div className="case-process__track"><Motion.div style={{ scaleX: reducedMotion ? 1 : progress }} /><span /><span /><span /></div>
                        <ol>{direction.steps.map((step, i) => <li key={step}><small>0{i+1}</small>{step}</li>)}</ol>
                        {!reducedMotion && <CaseMotif motif={direction.motif} />}
                    </div>
                </div>
                <div className="case-secondary">
                    <p className="case-description">{project.description}</p>
                    <div className="case-tags" aria-label="Technologies">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                    <div className="case-actions">
                        {project.deploy && <a className="case-live" href={project.deploy} target="_blank" rel="noopener noreferrer">{project.deploy.includes("vercel.app") ? "Live demo · Vercel" : "Live demo"}<ArrowUpRight size={16} /></a>}
                        {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} source code`}><Github size={16} /> Source</a>}
                        <button type="button" onClick={() => onDetails(project)}><ScanEye size={16} /> Technical notes</button>
                    </div>
                    <DemoFilm project={project} direction={direction} reducedMotion={reducedMotion} />
                </div>
            </div>
            <footer className="case-footer"><span>{project.metric}</span><span>CASE {number} / {String(total).padStart(2,"0")}</span></footer>
        </article>
    );
}

export default function Projects() {
    const reducedMotion = useReducedMotion();
    const [activeTab, setActiveTab] = useState("All");
    const [selectedProject, setSelectedProject] = useState(null);
    const [isArchiveOpen, setIsArchiveOpen] = useState(false);

    const featuredProjects = projects.filter((project) => project.featured);
    const archiveProjects = projects.filter((project) => !project.featured);
    const filteredProjects = activeTab === "All"
        ? archiveProjects
        : archiveProjects.filter((project) => project.category === activeTab);

    return (
        <section id="projects" className="story-chapter story-chapter--projects">
            <div className="chapter-shell projects-shell">
                <div className="projects-heading chapter-head">
                    <div>
                        <p className="chapter-kicker">CHAPTER 04 / SELECTED WORK</p>
                        <h2 className="chapter-heading">BUILT TO<br /><em>DO SOMETHING.</em></h2>
                    </div>
                    <div className="projects-heading-side">
                        <span className="projects-count">{String(featuredProjects.length).padStart(2, "0")}</span>
                        <p className="chapter-intro">Selected systems, experiments, and shipped ideas. Each one starts with a problem worth solving.</p>
                    </div>
                </div>

                <nav className="case-index" aria-label="Jump to a case study">
                    <div className="case-index__header"><span>THE SCREENING ROOM / FIVE SYSTEMS</span><span>SCROLL TO EXPLORE <ArrowDown size={13} aria-hidden="true" /></span></div>
                    <div className="case-index__items">
                        {featuredProjects.map((project, index) => <a key={project.id} href={`#case-${project.id}`} style={{ "--case-accent": caseDirections[project.id].accent }} onClick={event => {
                            event.preventDefault();
                            document.getElementById(`case-${project.id}`)?.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth", block: "start" });
                        }}><span>{String(index + 1).padStart(2,"0")}</span><strong>{project.title}</strong><ArrowDownRight size={16} aria-hidden="true" /></a>)}
                    </div>
                </nav>
                <div className="case-reel" aria-label="Five featured project case studies">
                    {featuredProjects.map((project, index) => <ProjectCase key={project.id} project={project} index={index} total={featuredProjects.length} reducedMotion={reducedMotion} onDetails={setSelectedProject} />)}
                </div>

                <div className="project-archive">
                    <div className="project-archive-intro">
                        <div>
                            <span className="chapter-label">THE EXTENDED INDEX</span>
                            <h3>More experiments. More systems.</h3>
                        </div>
                        <button className="project-archive-toggle" type="button" onClick={() => setIsArchiveOpen(!isArchiveOpen)} aria-expanded={isArchiveOpen}>
                            {isArchiveOpen ? "Close archive" : `Open archive · ${archiveProjects.length}`}
                            {isArchiveOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>
                    </div>

                    <AnimatePresence initial={false}>
                        {isArchiveOpen && (
                            <Motion.div
                                className="project-archive-content"
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                            >
                                <div className="project-archive-filters" aria-label="Filter projects by category">
                                    {categories.map((category) => (
                                        <button
                                            key={category}
                                            className={activeTab === category ? "is-active" : ""}
                                            type="button"
                                            onClick={() => setActiveTab(category)}
                                        >
                                            {category}
                                            <span>{category === "All" ? archiveProjects.length : archiveProjects.filter((project) => project.category === category).length}</span>
                                        </button>
                                    ))}
                                </div>
                                <div className="project-archive-list">
                                    {filteredProjects.map((project, index) => (
                                        <button className="project-archive-row" key={project.id || project.title} type="button" onClick={() => setSelectedProject(project)}>
                                            <span>{String(index + 1).padStart(2, "0")}</span>
                                            <span className="project-archive-title">{project.title}</span>
                                            <span className="project-archive-category">{project.category}</span>
                                            <span className="project-archive-metric">{project.metric}</span>
                                            <ArrowUpRight size={16} aria-hidden="true" />
                                        </button>
                                    ))}
                                </div>
                            </Motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className="projects-endline">
                    <span>END OF INDEX</span>
                    <a href="#contact">Have a problem to solve? <ArrowDownRight size={15} aria-hidden="true" /></a>
                </div>
            </div>

            {selectedProject && (
                <ProjectSpecsModal project={selectedProject} isOpen={!!selectedProject} onClose={() => setSelectedProject(null)} />
            )}
        </section>
    );
}
