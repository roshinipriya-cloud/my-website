import React from "react";
import { usePortfolio } from "../../context/PortfolioContext";
import Section from "../ui/Section";
import ProjectCard from "./ProjectCard";

export default function ProjectsSection() {
  const { data } = usePortfolio();

  return (
    <Section
      id="projects"
      eyebrow="Selected Work"
      title="Projects"
      subtitle="Practical software applications focused on full-stack web architecture and automated data extraction."
    >
      <div className="projects-grid">
        {data.projects.map((project, idx) => (
          <ProjectCard key={project.id} project={project} index={idx} />
        ))}
      </div>
    </Section>
  );
}
