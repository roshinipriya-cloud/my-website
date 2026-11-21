import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Mail, Phone, Linkedin, Github, Send, CheckCircle, AlertCircle } from 'lucide-react';

export default function ContactSection() {
  const { data } = usePortfolio();
  const { personal } = data;

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus({ type: 'error', message: 'Please fill out all fields.' });
      return;
    }

    try {
      setSubmitting(true);
      setStatus({ type: '', message: '' });
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const resData = await res.json();
      if (!res.ok) {
        throw new Error(resData.error || 'Failed to send message');
      }
      setStatus({ type: 'success', message: 'Thank you! Your message has been sent successfully.' });
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Something went wrong. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-eyebrow">Get In Touch</span>
          <h2 className="section-title">Contact</h2>
          <div className="section-divider"></div>
        </div>

        <div className="contact-grid">
          {/* Contact Details Card */}
          <div className="contact-info-card glass-panel">
            <h3 className="contact-card-title">Contact Information</h3>
            <p className="contact-card-desc">
              Feel free to reach out for software development opportunities, collaborations, or hackathon discussions.
            </p>

            <div className="contact-channels">
              <a
                href={`mailto:${personal.email}`}
                className="channel-item glass-interactive"
                aria-label="Send email"
              >
                <div className="channel-icon-wrap">
                  <Mail size={20} className="accent-text" />
                </div>
                <div className="channel-meta">
                  <span className="channel-label">Email</span>
                  <span className="channel-value">{personal.email}</span>
                </div>
              </a>

              <a
                href={`tel:${personal.mobile}`}
                className="channel-item glass-interactive"
                aria-label="Call phone"
              >
                <div className="channel-icon-wrap">
                  <Phone size={20} className="accent-text" />
                </div>
                <div className="channel-meta">
                  <span className="channel-label">Mobile</span>
                  <span className="channel-value">+91 {personal.mobile}</span>
                </div>
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="channel-item glass-interactive"
                aria-label="LinkedIn profile"
              >
                <div className="channel-icon-wrap">
                  <Linkedin size={20} className="accent-text" />
                </div>
                <div className="channel-meta">
                  <span className="channel-label">LinkedIn</span>
                  <span className="channel-value">roshinipriya-elecombadu</span>
                </div>
              </a>

              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="channel-item glass-interactive"
                aria-label="GitHub profile"
              >
                <div className="channel-icon-wrap">
                  <Github size={20} className="accent-text" />
                </div>
                <div className="channel-meta">
                  <span className="channel-label">GitHub</span>
                  <span className="channel-value">roshinipriya-cloud</span>
                </div>
              </a>
            </div>
          </div>

          {/* Interactive Message Form */}
          <div className="contact-form-card glass-panel">
            <h3 className="contact-card-title">Send a Message</h3>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="contact-name" className="form-label">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  className="form-input"
                  placeholder="e.g. Alex Smith"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email" className="form-label">Your Email</label>
                <input
                  id="contact-email"
                  type="email"
                  className="form-input"
                  placeholder="e.g. alex@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">Message</label>
                <textarea
                  id="contact-message"
                  rows="4"
                  className="form-textarea"
                  placeholder="Write your message here..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                />
              </div>

              {status.message && (
                <div className={`form-status-alert ${status.type}`}>
                  {status.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
                  <span>{status.message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary-gradient btn-submit-message"
              >
                <Send size={16} />
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
