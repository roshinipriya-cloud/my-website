import React from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import SectionContainer from "./SectionContainer";

/**
 * Reusable Section wrapper with semantic landmark, scroll-triggered reveal animation,
 * and consistent elevated 3D container styling.
 */
export default function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className = ""
}) {
  const reducedMotion = useReducedMotion();
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`section-wrapper ${className}`}
    >
      <div className="section-inner">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionContainer>
            <header className="section-header">
              {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
              <h2 id={headingId} className="section-title">
                {title}
              </h2>
              {subtitle && <p className="section-subtitle">{subtitle}</p>}
            </header>
            {children}
          </SectionContainer>
        </motion.div>
      </div>
    </section>
  );
}
