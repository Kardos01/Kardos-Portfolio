import { useCallback } from "react";
import Background from "@/components/layout/Background";
import CustomCursor from "@/components/layout/CustomCursor";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import ScrollProgress from "@/components/layout/ScrollProgress";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Education from "@/components/sections/Education";
import Experience from "@/components/sections/Experience";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import { useScrollSpy } from "@/hooks/useScrollSpy";

export default function Index() {
  const { activeSection, isScrolled } = useScrollSpy("about");

  const navigate = useCallback((id: string) => {
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth" });
    // Move keyboard / screen-reader focus to the section without a second jump.
    el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  }, []);

  return (
    <div className="bg-[#0A0A0F] text-[#F4F4F4] min-h-screen font-inter overflow-x-hidden">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <CustomCursor />
      <ScrollProgress />
      <Background />

      <Navbar activeSection={activeSection} isScrolled={isScrolled} onNavigate={navigate} />

      <main id="main">
        <Hero onNavigate={navigate} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer onBackToTop={() => navigate("top")} />
    </div>
  );
}
