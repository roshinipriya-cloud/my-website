import React from "react";
import { Linkedin, Github, Mail, Phone } from "lucide-react";

const ICON_MAP = {
  linkedin: Linkedin,
  github: Github,
  email: Mail,
  phone: Phone
};

/**
 * Extruded/beveled 3D social media button with smooth lift and gentle rotate on hover.
 */
export default function SocialIcon3D({ type, href, label }) {
  const Icon = ICON_MAP[type] || Mail;
  const isExternal = type === "linkedin" || type === "github";

  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      className="social-icon-3d"
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
    >
      <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
    </a>
  );
}
