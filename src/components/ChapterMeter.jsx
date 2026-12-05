import { useEffect, useState } from "react";
const chapters = [["home","Home"],["about","About"],["skills","Tech stack"],["experience","Experience"],["projects","Projects"],["certificates","Certificates"],["contact","Contact"]];
export default function ChapterMeter() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const line = window.innerHeight * .45;
        let current = "home";
        for (const [id] of chapters) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= line) current = id;
        }
        setActive(current);
      });
    };
    update(); window.addEventListener("scroll", update, { passive:true }); window.addEventListener("resize",update);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll",update); window.removeEventListener("resize",update); };
  }, []);
  return <nav aria-label="Chapter navigation" className="cinema-chapter-meter">
    {chapters.map(([id,label])=><a key={id} href={`#${id}`} aria-label={label} title={label} aria-current={active===id ? "true" : undefined} />)}
  </nav>;
}
