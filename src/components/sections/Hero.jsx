import React, { Suspense, lazy } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Mail } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import Button3D from "../ui/Button3D";
import SocialIcon3D from "../ui/SocialIcon3D";
import Hero3DFallback from "../three/Hero3DFallback";

const Hero3DCanvas = lazy(() => import("../three/Hero3DCanvas"));

export default function Hero() {
  const { data } = usePortfolio();
  const { personal, contact } = data;
  const reducedMotion = useReducedMotion();

  return (
    <section id="home" className="hero-section" aria-label="Introduction">
      <div className="hero-grid">
        <motion.div
          className="hero-copy"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true" />
            <span>{personal.location}</span>
          </div>

          <h1 className="hero-name-3d">{personal.name}</h1>

          <p className="hero-title">{personal.title}</p>

          <p className="hero-tagline">{personal.tagline}</p>

          <div className="hero-cta-row">
            <Button3D href="#projects" variant="primary">
              <span>View Projects</span>
              <ArrowDownRight size={17} aria-hidden="true" />
            </Button3D>

            <Button3D href="#contact" variant="secondary">
              <Mail size={16} aria-hidden="true" />
              <span>Contact Me</span>
            </Button3D>
          </div>

          <div className="social-3d-group" aria-label="Direct links">
            {contact.linkedin && (
              <SocialIcon3D type="linkedin" href={contact.linkedin} label="LinkedIn profile" />
            )}
            {contact.github && (
              <SocialIcon3D type="github" href={contact.github} label="GitHub profile" />
            )}
            {contact.email && (
              <SocialIcon3D type="email" href={`mailto:${contact.email}`} label="Send email" />
            )}
            {contact.mobile && (
              <SocialIcon3D type="phone" href={`tel:${contact.mobile}`} label="Call mobile number" />
            )}
          </div>
        </motion.div>

        <motion.div
          className="hero-visual-stage"
          initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <Suspense fallback={<Hero3DFallback initials={personal.initials || "ER"} />}>
            <Hero3DCanvas initials={personal.initials || "ER"} />
          </Suspense>
        </motion.div>
      </div>
    </section>
  );
}
