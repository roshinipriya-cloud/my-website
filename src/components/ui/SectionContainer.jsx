import React from "react";

/**
 * Elevated 3D panel container with subtle bevel edge highlight and ambient drop shadow.
 */
export default function SectionContainer({ children, className = "" }) {
  return <div className={`section-container-3d ${className}`}>{children}</div>;
}
