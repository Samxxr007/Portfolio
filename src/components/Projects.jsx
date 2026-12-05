import { lazy, Suspense, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, ChevronUp, Github, ScanEye } from "lucide-react";
import ProjectSpecsModal from "./ProjectSpecsModal";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { projects, categories } from "../data/projects";

import TechnicalFallback from "./scene/TechnicalFallback";

const CinematicStage = lazy(() => import("./scene/CinematicStage"));
const sceneLabels = { waresync: "Autonomous mobile robot", procureflow: "Transaction server rack", signalweave: "Digital signal analyzer", roadguard: "CCTV spatial detection", aerosim: "Engine turbine assembly" };

const mediaCaptions = {
    waresync: "Warehouse digital twin and autonomous robot simulation",
    procureflow: "Procurement operations and intelligent quality lab",
    signalweave: "Product feedback analytics and design intelligence",
    roadguard: "Road monitoring and detection console · simulated data",
    aerosim: "Interactive aircraft fleet and component health registry · synthetic data",
};
const projectMedia = new Set(Object.keys(mediaCaptions));
function ProjectMedia({ project }) {
    const image = projectMedia.has(project.id) ? `/project-media/${project.id}.jpg` : null;
    const video = projectMedia.has(project.id) ? `/project-media/${project.id}.mp4` : null;
    if (!image && !video) return null;
    return <section className="project-media" aria-label={`${project.title} actual application media`}>
        <div className="project-media__header">
            <div><span className="project-media__eyebrow"><i/> SOURCE-CAPTURED PRODUCT MEDIA</span><h4>Inside {project.title}<span>.</span></h4></div>
            <p>{mediaCaptions[project.id]}<br/>Recorded from the project application using demonstration data.</p>
        </div>
        <div className="project-media__grid">
            {image && <figure className="project-media__frame">
                <a href={image} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size ${project.title} screenshot`}><img src={image} alt={`${project.title} actual application interface: ${mediaCaptions[project.id]}`} loading="lazy" decoding="async" /></a>
                <figcaption>01 / APPLICATION SCREENSHOT <ArrowUpRight size={14} aria-hidden="true"/></figcaption>
            </figure>}
            {video && <figure className="project-media__frame">
                <video controls playsInline preload="none" poster={image || undefined} aria-label={`${project.title} application demo recording`}>
                    <source src={video} type="video/mp4"/>
                    <a href={video}>Download demonstration video</a>
                </video>
                <figcaption>02 / SCREEN RECORDING <span>PLAY DEMO</span></figcaption>
            </figure>}
        </div>
    </section>;
}

export default function Projects() {
    const reducedMotion = useReducedMotion();
    const [featuredIndex, setFeaturedIndex] = useState(0);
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

                {featuredProjects.length > 0 && (() => {
                    const project = featuredProjects[featuredIndex];
                    const select = offset => setFeaturedIndex(i => (i + offset + featuredProjects.length) % featuredProjects.length);
                    return <div className="cinema-gallery" aria-label="Featured project exhibition">
                        <div className="cinema-gallery__rail">
                            <span>SPATIAL EXHIBITION / {String(featuredIndex + 1).padStart(2, "0")}</span>
                            <div className="projects-swiper-nav">
                                <button type="button" aria-label="Previous featured project" onClick={() => select(-1)}><ArrowLeft size={17} /></button>
                                <button type="button" aria-label="Next featured project" onClick={() => select(1)}><ArrowRight size={17} /></button>
                            </div>
                        </div>
                        <div className="cinema-gallery__stage">
                            <div className="cinema-gallery__visual">
                                <Suspense fallback={<div className="cinema-stage"><TechnicalFallback mode={project.id} /></div>}><CinematicStage mode={project.id} /></Suspense>
                                <span className="cinema-gallery__label">CONCEPTUAL 3D STUDY / {sceneLabels[project.id] || "System architecture"}</span>
                                <span className="cinema-gallery__number" aria-hidden="true">{String(featuredIndex + 1).padStart(2, "0")}</span>
                            </div>
                            <AnimatePresence mode="wait" initial={false}>
                                <Motion.article key={project.id} className="cinema-gallery__copy" initial={reducedMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }} transition={{ duration: reducedMotion ? 0 : .24 }} aria-live="polite">
                                    <div className="project-feature-meta"><span>{project.category}</span><span>{project.status}</span></div>
                                    <h3>{project.title}<span className="project-period">.</span></h3>
                                    <p className="project-feature-description">{project.description}</p>
                                    <div className="project-feature-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                                    <span className="project-feature-metric">{project.metric}</span>
                                    <div className="project-feature-card__actions">
                                        <button className="project-detail-link" type="button" onClick={() => setSelectedProject(project)}><ScanEye size={15} aria-hidden="true" /> Technical notes</button>
                                        <div className="project-feature-links">
                                            {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} source code`}><Github size={16} aria-hidden="true" /> Source</a>}
                                            {project.deploy && <a href={project.deploy} target="_blank" rel="noopener noreferrer">Live build <ArrowUpRight size={15} aria-hidden="true" /></a>}
                                        </div>
                                    </div>
                                </Motion.article>
                            </AnimatePresence>
                        </div>
                        <div className="cinema-gallery__index" aria-label="Choose a project">
                            {featuredProjects.map((item, index) => <button key={item.id} type="button" aria-pressed={index === featuredIndex} onClick={() => setFeaturedIndex(index)}><span>0{index + 1}</span><strong>{item.title}</strong><ArrowUpRight size={14} aria-hidden="true" /></button>)}
                        </div>
                        <ProjectMedia key={project.id} project={project} />
                    </div>;
                })()}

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
