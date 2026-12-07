import React, { useState, useCallback } from "react";
import { PortfolioProvider, usePortfolio } from "./context/PortfolioContext";
import Loader from "./components/ui/Loader";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import AboutSection from "./components/sections/AboutSection";
import SkillsSection from "./components/sections/SkillsSection";
import ProjectsSection from "./components/sections/ProjectsSection";
import EducationSection from "./components/sections/EducationSection";
import ExperienceSection from "./components/sections/ExperienceSection";
import CertificationsSection from "./components/sections/CertificationsSection";
import AchievementsSection from "./components/sections/AchievementsSection";
import ContactSection from "./components/sections/ContactSection";
import Footer from "./components/layout/Footer";
import EditModal from "./components/edit/EditModal";

function PortfolioShell() {
  const { data } = usePortfolio();
  const [loaded, setLoaded] = useState(false);

  const handleLoadComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      {!loaded && (
        <Loader
          initials={data.personal.initials || "ER"}
          name={data.personal.name}
          onComplete={handleLoadComplete}
        />
      )}

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Subtle layered architectural background */}
      <div className="portfolio-bg-layer" aria-hidden="true">
        <div className="portfolio-bg-grid" />
        <div className="portfolio-bg-vignette" />
      </div>

      <div className="app-shell">
        <Navbar />
        <main id="main-content">
          <Hero />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <EducationSection />
          <ExperienceSection />
          <CertificationsSection />
          <AchievementsSection />
          <ContactSection />
        </main>
        <Footer />
        <EditModal />
      </div>
    </>
  );
}

export default function App() {
  return (
    <PortfolioProvider>
      <PortfolioShell />
    </PortfolioProvider>
  );
}
