import React from "react";
import { usePortfolio } from "../../context/PortfolioContext";
import Section from "../ui/Section";
import TimelineItem from "../ui/TimelineItem";

export default function ExperienceSection() {
  const { data } = usePortfolio();

  return (
    <Section
      id="experience"
      eyebrow="Industry Training"
      title="Internship & Experience"
      subtitle="Hands-on collaborative engineering building MERN full-stack web applications."
    >
      <div className="timeline-3d">
        {data.experience.map((exp, idx) => (
          <TimelineItem
            key={exp.id}
            index={idx}
            title={exp.role}
            subtitle={exp.organization}
            period={exp.period}
            highlights={exp.highlights}
          />
        ))}
      </div>
    </Section>
  );
}
