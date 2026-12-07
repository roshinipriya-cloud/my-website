import React from "react";
import { Trophy } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";
import Section from "../ui/Section";
import Card3D from "../ui/Card3D";

export default function AchievementsSection() {
  const { data } = usePortfolio();

  return (
    <Section
      id="achievements"
      eyebrow="Highlights"
      title="Achievements"
      subtitle="Competitive hackathon distinctions and recognitions."
    >
      <div className="achievements-grid">
        {data.achievements.map((item) => (
          <Card3D key={item.id} className="honor-card" maxTilt={6}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: "18px" }}>
              <span className="honor-icon" aria-hidden="true">
                <Trophy size={20} strokeWidth={1.85} />
              </span>
              <div>
                {item.category && <p className="honor-kicker">{item.category}</p>}
                <h3 className="honor-title">{item.title}</h3>
              </div>
            </div>
          </Card3D>
        ))}
      </div>
    </Section>
  );
}
