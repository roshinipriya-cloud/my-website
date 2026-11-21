import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Trophy, Award, Medal, Star } from 'lucide-react';

export default function AchievementsSection() {
  const { data } = usePortfolio();
  const { achievements } = data;

  const getBadgeIcon = (title, award) => {
    if (award.toLowerCase().includes('second') || award.toLowerCase().includes('runner-up')) {
      return Medal;
    }
    if (award.toLowerCase().includes('coordinator') || award.toLowerCase().includes('best')) {
      return Star;
    }
    if (award.toLowerCase().includes('certification')) {
      return Award;
    }
    return Trophy;
  };

  return (
    <section id="achievements" className="section achievements-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-eyebrow">Honors & Credentials</span>
          <h2 className="section-title">Certifications & Achievements</h2>
          <div className="section-divider"></div>
        </div>

        <div className="achievements-grid">
          {achievements && achievements.map((item, idx) => {
            const IconComponent = getBadgeIcon(item.title, item.award);
            return (
              <div key={item.id || idx} className="achievement-card glass-panel">
                <div className="achievement-icon-circle">
                  <IconComponent size={22} className="accent-text" />
                </div>
                <div className="achievement-body">
                  <h3 className="achievement-title">{item.title}</h3>
                  <div className="achievement-award-pill">
                    <span>{item.award}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
