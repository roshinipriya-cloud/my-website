import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Code, Globe, Wrench, Cpu, Check } from 'lucide-react';

const categoryIcons = {
  'Programming Languages': Code,
  'Web Technologies': Globe,
  'Tools and Platforms': Wrench,
  'Core Concepts': Cpu
};

export default function SkillsSection() {
  const { data } = usePortfolio();
  const { skills } = data;

  return (
    <section id="skills" className="section skills-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-eyebrow">Capabilities</span>
          <h2 className="section-title">Technical Skills</h2>
          <div className="section-divider"></div>
        </div>

        <div className="skills-grid">
          {skills && skills.map((group, idx) => {
            const IconComponent = categoryIcons[group.category] || Code;
            return (
              <div key={group.id || idx} className="skill-category-card glass-panel">
                <div className="skill-card-header">
                  <div className="skill-cat-icon">
                    <IconComponent size={22} className="accent-text" />
                  </div>
                  <h3 className="skill-cat-title">{group.category}</h3>
                </div>

                <div className="skill-items-wrap">
                  {group.items && group.items.map((skill, sIdx) => (
                    <div key={sIdx} className="skill-badge-animated">
                      <span className="skill-badge-dot"></span>
                      <span className="skill-badge-name">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
