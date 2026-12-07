import React, { useRef, useState } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

/**
 * 3D perspective tilt card with cursor-driven glare highlight and shifting shadow.
 * Automatically disables tilt motion when prefers-reduced-motion is enabled.
 */
export default function Card3D({
  children,
  className = "",
  maxTilt = 7,
  enableTilt = true
}) {
  const cardRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [tiltStyle, setTiltStyle] = useState({
    transform: "rotateX(0deg) rotateY(0deg) translateZ(0px)",
    boxShadow: "var(--shadow-card)"
  });
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });

  const canTilt = enableTilt && !reducedMotion;

  const handleMouseMove = (e) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    const rotateY = (relX - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - relY) * (maxTilt * 2);
    const shadowX = -rotateY * 1.8;
    const shadowY = 22 + rotateX * 1.4;

    setTiltStyle({
      transform: `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) translateZ(6px)`,
      boxShadow: `${shadowX.toFixed(1)}px ${shadowY.toFixed(
        1
      )}px 46px -14px rgba(2, 5, 14, 0.9), 0 8px 24px -8px rgba(212, 175, 55, 0.14)`
    });

    setGlarePos({
      x: Math.round(relX * 100),
      y: Math.round(relY * 100)
    });
  };

  const handleMouseLeave = () => {
    if (!canTilt) return;
    setTiltStyle({
      transform: "rotateX(0deg) rotateY(0deg) translateZ(0px)",
      boxShadow: "var(--shadow-card)"
    });
  };

  return (
    <div className="card-3d-perspective" style={{ height: "100%" }}>
      <div
        ref={cardRef}
        className={`card-3d ${className}`}
        style={canTilt ? tiltStyle : undefined}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {canTilt && (
          <div
            className="card-3d-glare"
            style={{
              background: `radial-gradient(circle 240px at ${glarePos.x}% ${glarePos.y}%, rgba(232, 206, 122, 0.14), rgba(255, 255, 255, 0.03) 42%, transparent 72%)`
            }}
          />
        )}
        <div className="card-3d-content" style={{ height: "100%" }}>
          {children}
        </div>
      </div>
    </div>
  );
}
