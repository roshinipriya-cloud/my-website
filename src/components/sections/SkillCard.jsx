import React from "react";
import { Code2, Globe, Layers, Briefcase } from "lucide-react";
import Card3D from "../ui/Card3D";

const CATEGORY_ICONS = {
  "Programming Languages": Code2,
  "Web Technologies": Globe,
  "Core Concepts": Layers,
  "Internship Stack": Briefcase
};

export default function SkillCard({ category, items = [] }) {
  const Icon = CATEGORY_ICONS[category] || Code2;

  return (
    <Card3D className="skill-card" maxTilt={6}>
      <div className="skill-card-header">
        <h3 className="skill-card-title">{category}</h3>
        <span className="skill-card-badge" aria-hidden="true">
          <Icon size={18} strokeWidth={1.85} />
        </span>
      </div>

      <ul className="skill-pill-list" aria-label={category}>
        {items.map((skill, idx) => (
          <li key={`${skill}-${idx}`} className="skill-pill">
            {skill}
          </li>
        ))}
      </ul>
    </Card3D>
  );
}
