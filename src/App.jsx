import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import TechStack from "./components/TechStack";
import Experience from "./components/Experience";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import { ThemeProvider } from "./context/ThemeContext";
import "./workbench.css";

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <a className="skip-content" href="#projects">Skip to projects</a>
        <Navbar />
        <main className="portfolio-story">
          <Hero />
          <Projects />
          <About />
          <TechStack />
          <Experience />
          <Certificates />
          <Contact />
        </main>
        <footer className="story-footer">
          <a href="#home" className="story-footer__brand">Sameer Ahmed G.</a>
          <a href="#home" className="story-footer__top">Back to top ↑</a>
        </footer>
      </MotionConfig>
    </ThemeProvider>
  );
}
