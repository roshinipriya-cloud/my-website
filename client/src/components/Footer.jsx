import React from 'react';
import { ArrowUp, Heart } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="portfolio-footer">
      <div className="footer-container">
        <div className="footer-left">
          <div className="footer-brand">
            <span className="brand-badge-mini">ER</span>
            <span className="footer-name">Elecombadu Roshinipriya</span>
          </div>
          <p className="footer-role">Computer Science undergraduate and MERN full stack intern</p>
        </div>

        <div className="footer-right">
          <button
            onClick={scrollToTop}
            className="back-to-top-btn"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
      <div className="footer-bottom">
        <p className="copyright-text">
          &copy; {new Date().getFullYear()} Elecombadu Roshinipriya. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
