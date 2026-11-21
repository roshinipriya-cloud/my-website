import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Sparkles, Mail, Phone, MapPin, CheckCircle2, Github, Linkedin } from 'lucide-react';

export default function AboutSection() {
  const { data } = usePortfolio();
  const { personal, strengths } = data;

  return (
    <section id="about" className="section about-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-eyebrow">Overview</span>
          <h2 className="section-title">About Me</h2>
          <div className="section-divider"></div>
        </div>

        <div className="about-grid">
          {/* Main Summary Card */}
          <div className="about-summary-card glass-panel">
            <div className="card-top-icon">
              <Sparkles size={24} className="accent-text" />
            </div>
            <h3 className="about-subheading">Professional Profile</h3>
            <p className="about-text">{personal.summary}</p>

            <div className="about-contact-quick-list">
              <div className="quick-item">
                <Mail size={16} className="accent-text" />
                <a href={`mailto:${personal.email}`}>{personal.email}</a>
              </div>
              <div className="quick-item">
                <Phone size={16} className="accent-text" />
                <span>{personal.mobile}</span>
              </div>
              <div className="quick-item">
                <Linkedin size={16} className="accent-text" />
                <a href={personal.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn Profile
                </a>
              </div>
              <div className="quick-item">
                <Github size={16} className="accent-text" />
                <a href={personal.github} target="_blank" rel="noopener noreferrer">
                  GitHub Profile
                </a>
              </div>
            </div>
          </div>

          {/* Core Strengths Card */}
          <div className="about-strengths-card glass-panel">
            <h3 className="about-subheading">Core Strengths</h3>
            <p className="strengths-intro">
              Key interpersonal and analytical qualities guiding my development work:
            </p>
            <div className="strengths-tags">
              {strengths && strengths.map((strength, idx) => (
                <div key={idx} className="strength-chip">
                  <CheckCircle2 size={16} className="accent-icon" />
                  <span>{strength}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
