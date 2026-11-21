import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import Hero3D from './Hero3D';
import { ArrowRight, Mail, Edit3 } from 'lucide-react';

export default function HeroSection() {
  const { data, setIsAdminModalOpen } = usePortfolio();
  const { personal } = data;

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const topOffset = 85;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        {/* Left Content Column */}
        <div className="hero-content">
          <div className="hero-role-badge">
            {personal.role}
          </div>

          <h1 className="hero-name">
            <span className="hero-name-first">{personal.name.split(' ')[0]}</span>
            <span className="hero-name-second">{personal.name.split(' ').slice(1).join(' ')}</span>
          </h1>

          <p className="hero-tagline">
            {personal.tagline || personal.summary}
          </p>

          <div className="hero-cta-group">
            <button
              onClick={() => scrollTo('projects')}
              className="btn-primary-gradient"
            >
              <span>View projects</span>
            </button>

            <button
              onClick={() => scrollTo('contact')}
              className="btn-secondary-glass"
            >
              <span>Contact me</span>
            </button>
          </div>
        </div>

        {/* Right 3D Scene Column */}
        <div className="hero-visual">
          <Hero3D />
        </div>
      </div>

      {/* Floating "Edit portfolio" button matching reference image bottom-right */}
      <button
        onClick={() => setIsAdminModalOpen(true)}
        className="floating-edit-btn"
        aria-label="Edit Portfolio"
      >
        <Edit3 size={16} />
        <span>Edit portfolio</span>
      </button>
    </section>
  );
}
