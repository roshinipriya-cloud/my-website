import React from "react";

/**
 * Clean CSS 3D fallback used when WebGL is unavailable or while the 3D canvas lazy-loads.
 */
export default function Hero3DFallback({ initials = "ER" }) {
  return (
    <div className="hero-fallback-3d" aria-hidden="true">
      <div className="fallback-sculpture">
        <div className="fallback-ring fallback-ring--outer" />
        <div className="fallback-ring fallback-ring--mid" />
        <div className="fallback-core">{initials}</div>
      </div>
    </div>
  );
}
