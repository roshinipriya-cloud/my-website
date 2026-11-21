import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { GraduationCap, Calendar, Award } from 'lucide-react';

export default function EducationSection() {
  const { data } = usePortfolio();
  const { education } = data;

  return (
    <section id="education" className="section education-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-eyebrow">Academic Background</span>
          <h2 className="section-title">Education</h2>
          <div className="section-divider"></div>
        </div>

        <div className="education-timeline">
          {education && education.map((edu, idx) => (
            <div key={edu.id || idx} className="education-card glass-panel">
              <div className="edu-icon-wrap">
                <GraduationCap size={24} className="accent-text" />
              </div>

              <div className="edu-content">
                <div className="edu-header-row">
                  <h3 className="edu-degree">{edu.degree}</h3>
                  <div className="edu-period-badge">
                    <Calendar size={13} />
                    <span>{edu.period}</span>
                  </div>
                </div>

                <p className="edu-institution">{edu.institution}</p>

                <div className="edu-grade-pill">
                  <Award size={14} className="accent-text" />
                  <span>Score: {edu.grade}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
