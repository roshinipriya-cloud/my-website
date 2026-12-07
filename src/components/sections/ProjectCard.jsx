import React from "react";
import { FolderGit2, ExternalLink, Github } from "lucide-react";
import Card3D from "../ui/Card3D";
import Button3D from "../ui/Button3D";

export default function ProjectCard({ project, index = 0 }) {
  const numberLabel = String(index + 1).padStart(2, "0");

  return (
    <Card3D className="project-card" maxTilt={7}>
      <article className="project-card-inner">
        <div className="project-top">
          <div>
            <p className="project-index">Project {numberLabel}</p>
            <h3 className="project-title">{project.title}</h3>
          </div>
          <span className="project-icon-box" aria-hidden="true">
            <FolderGit2 size={20} strokeWidth={1.85} />
          </span>
        </div>

        <p className="project-desc">{project.description}</p>

        {Array.isArray(project.tags) && project.tags.length > 0 && (
          <div className="project-tag-group">
            <span className="project-tag-label">{project.tagLabel || "Focus"}</span>
            <div className="project-tags">
              {project.tags.map((tag, idx) => (
                <span key={`${tag}-${idx}`} className="project-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {project.githubUrl && project.githubUrl.trim() !== "" && (
          <div className="project-actions">
            <Button3D
              href={project.githubUrl}
              external
              variant="secondary"
              size="sm"
              ariaLabel={`Open ${project.title} on GitHub`}
            >
              <Github size={15} aria-hidden="true" />
              <span>GitHub</span>
              <ExternalLink size={14} aria-hidden="true" />
            </Button3D>
          </div>
        )}
      </article>
    </Card3D>
  );
}
