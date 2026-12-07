import React from "react";
import { usePortfolio } from "../../context/PortfolioContext";
import Section from "../ui/Section";
import SkillCard from "./SkillCard";

export default function SkillsSection() {
  const { data } = usePortfolio();

  return (
    <Section
      id="skills"
      eyebrow="Capabilities"
      title="Technical Skills"
      subtitle="Core programming languages, foundational concepts, and full-stack technologies applied during internship development."
    >
      <div className="skills-grid">
        {data.skills.map((group) => (
          <SkillCard
            key={group.id}
            category={group.category}
            items={group.items}
          />
        ))}
      </div>
    </Section>
  );
}
