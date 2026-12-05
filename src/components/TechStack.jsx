import { Code2, Layout, Database, Terminal, Cpu, Globe } from "lucide-react";
import { motion as Motion } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

const skillGroups = [
    {
        title: "Mobile & Frontend",
        icon: <Layout size={24} />,
        skills: ["React Native", "Expo", "React 19", "Next.js 14", "TypeScript", "Tailwind CSS"]
    },
    {
        title: "Backend & Cloud",
        icon: <Database size={24} />,
        skills: ["Go (Golang)", "Node.js", "FastAPI", "PostgreSQL", "MongoDB", "Prisma"]
    },
    {
        title: "AI & Computer Vision",
        icon: <Cpu size={24} />,
        skills: ["YOLOv11", "OpenCV", "Scikit-Learn", "REST APIs", "BFF Patterns"]
    },
    {
        title: "DevOps & Tooling",
        icon: <Terminal size={24} />,
        skills: ["Docker", "CI/CD", "GitHub Actions", "Git", "Vercel", "Render"]
    },
    {
        title: "Core Languages",
        icon: <Code2 size={24} />,
        skills: ["TypeScript", "JavaScript", "Go", "Python", "Java", "C/C++"]
    },
    {
        title: "UI/UX & Interactive",
        icon: <Globe size={24} />,
        skills: ["Framer Motion", "Material-UI", "Recharts", "Leaflet GIS", "Responsive UI"]
    }
];

export default function TechStack() {
    const reducedMotion = useReducedMotion();
    return (
        <section id="skills" className="story-chapter story-chapter--skills">
            <div className="chapter-shell skills-shell">
                <div className="skills-heading chapter-head">
                    <div>
                        <p className="chapter-kicker">CHAPTER 02 / THE TOOLKIT</p>
                        <h2 className="chapter-heading">TOOLS FOR<br /><em>MAKING IDEAS REAL.</em></h2>
                    </div>
                    <p className="chapter-intro">
                        A flexible toolkit across product interfaces, backend infrastructure, and applied AI.
                        I choose the stack around the problem—not the other way around.
                    </p>
                </div>

                <div className="skills-field">
                    {skillGroups.map((group, index) => (
                        <Motion.article className="skills-field__group" key={group.title}
                            initial={false}
                            whileInView={reducedMotion ? undefined : { y: [18, 0], rotateX: [8, 0] }}
                            viewport={{ once: true, amount: .25 }}
                            transition={{ duration: .7, delay: (index % 3) * .09, ease: [0.22, 1, 0.36, 1] }}>
                            <div className="skills-field__heading">
                                <span className="skills-field__icon" aria-hidden="true">{group.icon}</span>
                                <span className="skills-field__number" aria-hidden="true">0{index + 1}</span>
                            </div>
                            <h3>{group.title}</h3>
                            <ul aria-label={group.title} className="skills-field__words">
                                {group.skills.map((skill, skillIndex) => (
                                    <Motion.li key={skill} initial={false}
                                        whileInView={reducedMotion ? undefined : { y: [9, 0] }}
                                        viewport={{ once: true, amount: .5 }}
                                        transition={{ duration: .45, delay: .035 * skillIndex }}
                                        whileHover={reducedMotion ? undefined : { y: -3 }}>
                                        {skill}
                                    </Motion.li>
                                ))}
                            </ul>
                        </Motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
