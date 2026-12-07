import React, { useState, useMemo } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, PenLine } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";
import { useActiveSection } from "../../hooks/useActiveSection";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" }
];

export default function Navbar() {
  const { data, isEditUnlocked, openEditModal } = usePortfolio();
  const [mobileOpen, setMobileOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeId = useActiveSection(sectionIds);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001
  });

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="navbar-shell">
      <nav className="navbar-bar" aria-label="Primary navigation">
        <a href="#home" className="nav-brand" aria-label={`${data.personal.name} home`}>
          <span className="nav-monogram" aria-hidden="true">
            {data.personal.initials || "ER"}
          </span>
          <span className="nav-brand-name">{data.personal.name}</span>
        </a>

        <div className="nav-links" role="menubar">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                role="menuitem"
                aria-current={isActive ? "page" : undefined}
                className={`nav-link-item ${isActive ? "is-active" : ""}`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            onClick={openEditModal}
            className={`nav-edit-btn ${isEditUnlocked ? "is-unlocked" : ""}`}
            aria-label={isEditUnlocked ? "Open Edit Mode Studio" : "Unlock Edit Mode"}
          >
            <PenLine size={14} aria-hidden="true" />
            <span>{isEditUnlocked ? "Editing" : "Edit"}</span>
          </button>

          <button
            type="button"
            className="nav-mobile-toggle"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Scroll progress indicator */}
        <div className="navbar-progress-line" aria-hidden="true">
          <motion.div
            className="navbar-progress-fill"
            style={{ scaleX: reducedMotion ? scrollYProgress : scaleX }}
          />
        </div>
      </nav>

      {mobileOpen && (
        <div className="nav-mobile-drawer" role="menu" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                role="menuitem"
                onClick={handleLinkClick}
                className={`nav-link-item ${isActive ? "is-active" : ""}`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
}
