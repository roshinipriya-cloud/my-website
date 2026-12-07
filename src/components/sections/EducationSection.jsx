import React from "react";
import { usePortfolio } from "../../context/PortfolioContext";
import Section from "../ui/Section";
import TimelineItem from "../ui/TimelineItem";

export default function EducationSection() {
  const { data } = usePortfolio();

  return (
    <Section
      id="education"
      eyebrow="Academic Background"
      title="Education"
      subtitle="Consistent academic performance across undergraduate engineering, intermediate, and secondary education."
    >
      <div className="timeline-3d">
        {data.education.map((edu, idx) => (
          <TimelineItem
            key={edu.id}
            index={idx}
            title={edu.degree}
            subtitle={edu.institution}
            period={edu.period}
            score={edu.score}
          />
        ))}
      </div>
    </Section>
  );
}
