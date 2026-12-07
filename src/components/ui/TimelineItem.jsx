import React from "react";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import Card3D from "./Card3D";

/**
 * 3D vertical timeline entry with raised metallic node and depth-layered card.
 */
export default function TimelineItem({
  title,
  subtitle,
  period,
  score,
  highlights,
  index = 0
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className="timeline-item-wrap"
      initial={reducedMotion ? false : { opacity: 0, x: -16 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.08, 0.25),
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      <span className="timeline-node" aria-hidden="true" />
      <Card3D className="timeline-card" maxTilt={4.5}>
        <div className="timeline-header">
          <div>
            <h3 className="timeline-title">{title}</h3>
            {subtitle && <p className="timeline-subtitle">{subtitle}</p>}
          </div>
          {period && (
            <span className="timeline-period">
              <Calendar size={14} aria-hidden="true" />
              {period}
            </span>
          )}
        </div>

        {score && <span className="timeline-score">{score}</span>}

        {Array.isArray(highlights) && highlights.length > 0 && (
          <ul className="timeline-bullets">
            {highlights.map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>
        )}
      </Card3D>
    </motion.div>
  );
}
