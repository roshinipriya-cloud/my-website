import React from "react";
import { Award } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";
import Section from "../ui/Section";
import Card3D from "../ui/Card3D";

export default function CertificationsSection() {
  const { data } = usePortfolio();

  return (
    <Section
      id="certifications"
      eyebrow="Hackathons & Workshops"
      title="Certifications"
      subtitle="Recognition earned through competitive hackathons and technical workshops."
    >
      <div className="certs-grid">
        {data.certifications.map((cert) => (
          <Card3D key={cert.id} className="honor-card" maxTilt={6}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: "18px" }}>
              <span className="honor-icon" aria-hidden="true">
                <Award size={22} strokeWidth={1.85} />
              </span>
              <div>
                <p className="honor-kicker">{cert.recognition}</p>
                <h3 className="honor-title">{cert.title}</h3>
              </div>
            </div>
          </Card3D>
        ))}
      </div>
    </Section>
  );
}
