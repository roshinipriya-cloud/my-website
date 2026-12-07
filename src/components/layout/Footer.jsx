import React from "react";
import { usePortfolio } from "../../context/PortfolioContext";
import SocialIcon3D from "../ui/SocialIcon3D";

export default function Footer() {
  const { data } = usePortfolio();
  const { personal, contact } = data;

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <p className="footer-name">{personal.name}</p>
          <p className="footer-role">{personal.title}</p>
        </div>

        <div className="social-3d-group" aria-label="Social and contact links">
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
      </div>
    </footer>
  );
}
