import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Github, ExternalLink, FolderGit2, Layers, Tag } from 'lucide-react';

export default function ProjectsSection() {
  const { data } = usePortfolio();
  const { projects } = data;

  return (
    <section id="projects" className="section projects-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-eyebrow">Featured Work</span>
          <h2 className="section-title">Projects</h2>
          <div className="section-divider"></div>
        </div>

        <div className="projects-grid">
          {projects && projects.map((project, idx) => (
            <div key={project.id || idx} className="project-card glass-panel">
              <div className="project-card-top">
                <div className="project-icon-box">
                  <FolderGit2 size={24} className="accent-text" />
                </div>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-github-link"
                    title="View GitHub Repository"
                    aria-label={`View GitHub repository for ${project.title}`}
                  >
                    <Github size={18} />
                    <span>GitHub</span>
                  </a>
                )}
              </div>

              <h3 className="project-title">{project.title}</h3>

              <p className="project-description">{project.description}</p>

              {project.focus && (
                <div className="project-focus-box">
                  <span className="focus-label">Focus Area:</span>
                  <span className="focus-text">{project.focus}</span>
                </div>
              )}

              <div className="project-tech-tags">
                {project.technologies && project.technologies.map((tech, tIdx) => (
                  <span key={tIdx} className="tech-tag">
                    <Tag size={11} className="tech-tag-icon" />
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
