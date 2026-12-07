import React, { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useWebGLSupport } from "../../hooks/useWebGLSupport";
import FloatingObjects from "./FloatingObjects";
import Hero3DFallback from "./Hero3DFallback";

/**
 * Lazy-loaded React Three Fiber Canvas with capped DPR, soft depth fog,
 * responsive mobile simplification, and automatic CSS 3D fallback.
 */
export default function Hero3DCanvas({ initials = "ER" }) {
  const reducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!webglSupported) {
    return <Hero3DFallback initials={initials} />;
  }

  return (
    <div className="hero-canvas-wrap" aria-hidden="true">
      <Canvas
        dpr={isMobile ? [1, 1.3] : [1, 1.75]}
        camera={{ position: [0, 0, 5.6], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <fog attach="fog" args={["#0A0F1E", 6.5, 14]} />
        <ambientLight intensity={0.55} color="#CBD5E1" />
        <hemisphereLight args={["#E8CE7A", "#0A0F1E", 0.55]} />
        <directionalLight position={[5, 5, 5]} intensity={1.8} color="#FFF3D1" />
        <directionalLight position={[-4, -3, 2]} intensity={0.75} color="#93C5FD" />
        <pointLight position={[0, 2.5, 3]} intensity={0.9} color="#D4AF37" />

        <FloatingObjects isMobile={isMobile} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
