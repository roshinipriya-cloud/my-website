import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useReducedMotion } from "../../hooks/useReducedMotion";

/**
 * Professional 3D loading screen with rotating beveled emblem ("ER")
 * and smooth progress indicator before fading into the Hero.
 */
export default function Loader({ initials = "ER", name = "Elecombadu Roshinipriya", onComplete }) {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(100);
      const t = setTimeout(() => {
        setVisible(false);
        onComplete?.();
      }, 220);
      return () => clearTimeout(t);
    }

    let current = 0;
    const interval = setInterval(() => {
      current += current < 75 ? 14 : 9;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 260);
      } else {
        setProgress(current);
      }
    }, 65);

    return () => clearInterval(interval);
  }, [reducedMotion, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loader-overlay"
          role="status"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.15 : 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="loader-stage">
            <div className="loader-emblem-wrap" aria-hidden="true">
              <div className="loader-ring" />
              <div className="loader-ring-inner" />
              <div className="loader-cube">{initials}</div>
            </div>

            <div className="loader-progress-meta">
              <span className="loader-label">{name}</span>
              <div className="loader-track" aria-hidden="true">
                <div className="loader-fill" style={{ width: `${progress}%` }} />
              </div>
              <span className="loader-percent">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
