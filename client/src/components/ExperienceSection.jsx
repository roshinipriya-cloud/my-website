import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Briefcase, Calendar, CheckCircle, Building } from 'lucide-react';

export default function ExperienceSection() {
  const { data } = usePortfolio();
  const { experience } = data;

  return (
    <section id="experience" className="section experience-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-eyebrow">Professional History</span>
          <h2 className="section-title">Internship & Experience</h2>
          <div className="section-divider"></div>
        </div>

        <div className="experience-list">
          {experience && experience.map((item, idx) => (
            <div key={item.id || idx} className="experience-card glass-panel">
              <div className="exp-card-header">
                <div className="exp-role-info">
                  <div className="exp-icon-wrap">
                    <Briefcase size={22} className="accent-text" />
                  </div>
                  <div>
                    <h3 className="exp-role-title">{item.role}</h3>
                    <div className="exp-company-row">
                      <Building size={14} className="accent-text" />
                      <span className="exp-company-name">{item.company}</span>
                    </div>
                  </div>
                </div>

                <div className="exp-period-pill">
                  <Calendar size={13} />
                  <span>{item.period}</span>
                </div>
              </div>

              <div className="exp-responsibilities">
                <h4 className="exp-resp-title">Key Responsibilities & Contributions:</h4>
                <ul className="exp-points-list">
                  {item.points && item.points.map((pt, pIdx) => (
                    <li key={pIdx} className="exp-point-item">
                      <span className="exp-bullet-check">
                        <CheckCircle size={15} className="accent-text" />
                      </span>
                      <span className="exp-point-text">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
