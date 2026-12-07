import React from "react";
import { usePortfolio } from "../../context/PortfolioContext";
import Section from "../ui/Section";
import Card3D from "../ui/Card3D";

export default function AboutSection() {
  const { data } = usePortfolio();
  const { personal, strengths } = data;

  return (
    <Section
      id="about"
      eyebrow="Overview"
      title="About Me"
      subtitle="Academic foundation, practical software engineering mindset, and personal strengths."
    >
      <div className="about-grid">
        <div>
          <p className="about-summary">{personal.summary}</p>

          <div className="facts-grid">
            {personal.quickFacts?.map((fact) => {
              const displayValue =
                fact.id === "fact-location" || fact.label?.toLowerCase() === "location"
                  ? personal.location
                  : fact.value;
              return (
                <Card3D key={fact.id} className="fact-card" maxTilt={6}>
                  <p className="fact-label">{fact.label}</p>
                  <p className="fact-value">{displayValue}</p>
                </Card3D>
              );
            })}
          </div>
        </div>

        <Card3D className="strengths-panel" maxTilt={5}>
          <h3 className="strengths-heading">Core Strengths</h3>
          <div className="strengths-chips">
            {strengths.map((strength, idx) => (
              <span key={`${strength}-${idx}`} className="chip-3d">
                {strength}
              </span>
            ))}
          </div>
        </Card3D>
      </div>
    </Section>
  );
}
