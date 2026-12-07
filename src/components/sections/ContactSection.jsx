import React, { useState } from "react";
import { Mail, Phone, Linkedin, Github, ArrowUpRight, Send } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";
import Section from "../ui/Section";
import Card3D from "../ui/Card3D";
import Button3D from "../ui/Button3D";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection() {
  const { data } = usePortfolio();
  const { contact } = data;

  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState("");
  const [mailtoHref, setMailtoHref] = useState("");

  const validate = () => {
    const nextErrors = {};
    if (!formValues.name.trim() || formValues.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(formValues.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formValues.message.trim() || formValues.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (statusMessage) {
      setStatusMessage("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formValues.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${formValues.name.trim()}\nEmail: ${formValues.email.trim()}\n\nMessage:\n${formValues.message.trim()}`
    );
    const generatedMailto = `mailto:${contact.email}?subject=${subject}&body=${body}`;

    setMailtoHref(generatedMailto);
    setStatusMessage(
      "Your message is ready to send via your email client. If your mail app did not open automatically, use the direct link below."
    );
    window.location.href = generatedMailto;
  };

  const contactItems = [
    {
      id: "email",
      label: "Email",
      value: contact.email,
      href: `mailto:${contact.email}`,
      Icon: Mail,
      external: false
    },
    {
      id: "phone",
      label: "Mobile",
      value: contact.mobile,
      href: `tel:${contact.mobile}`,
      Icon: Phone,
      external: false
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: contact.linkedin.replace(/^https?:\/\//, ""),
      href: contact.linkedin,
      Icon: Linkedin,
      external: true
    },
    {
      id: "github",
      label: "GitHub",
      value: contact.github.replace(/^https?:\/\//, ""),
      href: contact.github,
      Icon: Github,
      external: true
    }
  ];

  return (
    <Section
      id="contact"
      eyebrow="Get in Touch"
      title="Contact Me"
      subtitle="Open to entry-level software development opportunities, internships, and collaborative technical projects."
    >
      <div className="contact-layout">
        <div className="contact-cards-grid">
          {contactItems.map((item) => {
            const Icon = item.Icon;
            return (
              <Card3D key={item.id} maxTilt={5}>
                <a
                  href={item.href}
                  className="contact-info-card"
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  aria-label={`${item.label}: ${item.value}`}
                >
                  <span className="honor-icon" aria-hidden="true">
                    <Icon size={19} strokeWidth={1.85} />
                  </span>
                  <div>
                    <p className="contact-card-label">{item.label}</p>
                    <p className="contact-card-value">{item.value}</p>
                  </div>
                  <ArrowUpRight size={18} className="contact-card-arrow" aria-hidden="true" />
                </a>
              </Card3D>
            );
          })}
        </div>

        <Card3D className="contact-form-card" maxTilt={4} enableTilt={false}>
          <form onSubmit={handleSubmit} noValidate aria-label="Contact message form">
            <div className="form-field">
              <label htmlFor="contact-name" className="form-label">
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                className="form-input"
                placeholder="Enter your full name"
                value={formValues.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
                required
              />
              {errors.name && (
                <p id="contact-name-error" className="form-error" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-email" className="form-label">
                Email Address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                className="form-input"
                placeholder="you@example.com"
                value={formValues.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "contact-email-error" : undefined}
                required
              />
              {errors.email && (
                <p id="contact-email-error" className="form-error" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message" className="form-label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                className="form-textarea"
                placeholder="Write your message..."
                value={formValues.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                required
              />
              {errors.message && (
                <p id="contact-message-error" className="form-error" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            <Button3D type="submit" variant="primary">
              <Send size={16} aria-hidden="true" />
              <span>Send Message</span>
            </Button3D>

            {statusMessage && (
              <div className="form-status" role="status">
                <p>{statusMessage}</p>
                {mailtoHref && (
                  <p style={{ marginTop: "8px" }}>
                    <a
                      href={mailtoHref}
                      style={{ textDecoration: "underline", fontWeight: 600 }}
                    >
                      Open email draft manually
                    </a>
                  </p>
                )}
              </div>
            )}
          </form>
        </Card3D>
      </div>
    </Section>
  );
}
