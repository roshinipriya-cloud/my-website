import React, { useState } from "react";
import {
  X,
  Lock,
  Unlock,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  RotateCcw,
  Save,
  Eye,
  EyeOff,
  PanelRight
} from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";
import { EDIT_PASSCODE } from "../../config/editConfig";
import Button3D from "../ui/Button3D";

const TABS = [
  { id: "intro", label: "Intro & Strengths" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" }
];

function moveItem(list, index, direction) {
  const target = index + direction;
  if (target < 0 || target >= list.length) return list;
  const copy = [...list];
  const [item] = copy.splice(index, 1);
  copy.splice(target, 0, item);
  return copy;
}

export default function EditModal() {
  const {
    draftData,
    setDraftData,
    isEditUnlocked,
    isEditModalOpen,
    isLivePreview,
    setIsLivePreview,
    unlockEditMode,
    lockEditMode,
    saveDraft,
    cancelDraft,
    resetToDefault
  } = usePortfolio();

  const [passcodeInput, setPasscodeInput] = useState("");
  const [passcodeError, setPasscodeError] = useState("");
  const [activeTab, setActiveTab] = useState("intro");
  const [peekMode, setPeekMode] = useState(false);

  if (!isEditModalOpen) return null;

  const handleUnlock = (e) => {
    e.preventDefault();
    if (passcodeInput === EDIT_PASSCODE) {
      setPasscodeError("");
      setPasscodeInput("");
      unlockEditMode();
    } else {
      setPasscodeError("Incorrect passcode. Please try again.");
    }
  };

  if (!isEditUnlocked) {
    return (
      <div className="edit-backdrop" role="dialog" aria-modal="true" aria-labelledby="passcode-title">
        <div className="edit-passcode-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span className="skill-card-badge" aria-hidden="true">
                <Lock size={17} />
              </span>
              <h2 id="passcode-title" style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem" }}>
                Unlock Edit Mode
              </h2>
            </div>
            <button
              type="button"
              className="edit-icon-btn"
              onClick={cancelDraft}
              aria-label="Close passcode prompt"
            >
              <X size={16} />
            </button>
          </div>

          <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem", marginBottom: "18px" }}>
            Enter your owner passcode to edit portfolio content in-browser with live preview.
          </p>

          <form onSubmit={handleUnlock}>
            <div className="form-field">
              <label htmlFor="edit-passcode-input" className="form-label">
                Passcode
              </label>
              <input
                id="edit-passcode-input"
                type="password"
                className="form-input"
                placeholder="Enter passcode"
                value={passcodeInput}
                onChange={(e) => {
                  setPasscodeInput(e.target.value);
                  if (passcodeError) setPasscodeError("");
                }}
                autoFocus
                required
              />
              {passcodeError && (
                <p className="form-error" role="alert">
                  {passcodeError}
                </p>
              )}
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
              <Button3D variant="secondary" size="sm" onClick={cancelDraft}>
                Cancel
              </Button3D>
              <Button3D type="submit" variant="primary" size="sm">
                <Unlock size={15} aria-hidden="true" />
                <span>Unlock</span>
              </Button3D>
            </div>
          </form>
        </div>
      </div>
    );
  }

  const updatePersonal = (field, value) => {
    setDraftData((prev) => {
      const nextPersonal = { ...prev.personal, [field]: value };
      if (field === "location" && Array.isArray(prev.personal.quickFacts)) {
        nextPersonal.quickFacts = prev.personal.quickFacts.map((fact) =>
          fact.id === "fact-location" || fact.label?.toLowerCase() === "location"
            ? { ...fact, value }
            : fact
        );
      }
      return {
        ...prev,
        personal: nextPersonal
      };
    });
  };

  const updateContact = (field, value) => {
    setDraftData((prev) => ({
      ...prev,
      contact: { ...prev.contact, [field]: value }
    }));
  };

  return (
    <div
      className={`edit-backdrop ${peekMode ? "is-peek" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-studio-title"
    >
      <div className="edit-studio-panel">
        {/* Header */}
        <div className="edit-studio-header">
          <div>
            <h2 id="edit-studio-title" style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem" }}>
              Portfolio Content Editor
            </h2>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
              Changes preview live and persist in browser localStorage when saved.
            </p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <button
              type="button"
              className={`edit-tab-btn ${isLivePreview ? "is-active" : ""}`}
              onClick={() => setIsLivePreview((p) => !p)}
              title="Toggle live preview on page"
            >
              {isLivePreview ? <Eye size={14} style={{ verticalAlign: "middle", marginRight: 5 }} /> : <EyeOff size={14} style={{ verticalAlign: "middle", marginRight: 5 }} />}
              Live Preview
            </button>

            <button
              type="button"
              className={`edit-tab-btn ${peekMode ? "is-active" : ""}`}
              onClick={() => setPeekMode((p) => !p)}
              title="Dock editor to side to inspect the page"
            >
              <PanelRight size={14} style={{ verticalAlign: "middle", marginRight: 5 }} />
              {peekMode ? "Expand" : "Side Dock"}
            </button>

            <button
              type="button"
              className="edit-icon-btn"
              onClick={lockEditMode}
              title="Lock Edit Mode"
              aria-label="Lock Edit Mode"
            >
              <Lock size={15} />
            </button>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="edit-studio-tabs" role="tablist" aria-label="Content sections">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`edit-tab-btn ${activeTab === tab.id ? "is-active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="edit-studio-body">
          {activeTab === "intro" && (
            <>
              <div className="edit-item-box">
                <div className="form-field" style={{ marginBottom: 0 }}>
                  <label className="form-label">Full Name</label>
                  <input
                    className="form-input"
                    value={draftData.personal.name}
                    onChange={(e) => updatePersonal("name", e.target.value)}
                  />
                </div>
                <div className="form-field" style={{ marginBottom: 0 }}>
                  <label className="form-label">Title</label>
                  <input
                    className="form-input"
                    value={draftData.personal.title}
                    onChange={(e) => updatePersonal("title", e.target.value)}
                  />
                </div>
                <div className="form-field" style={{ marginBottom: 0 }}>
                  <label className="form-label">Hero Tagline</label>
                  <textarea
                    className="form-textarea"
                    style={{ minHeight: "74px" }}
                    value={draftData.personal.tagline}
                    onChange={(e) => updatePersonal("tagline", e.target.value)}
                  />
                </div>
                <div className="form-field" style={{ marginBottom: 0 }}>
                  <label className="form-label">About Summary</label>
                  <textarea
                    className="form-textarea"
                    value={draftData.personal.summary}
                    onChange={(e) => updatePersonal("summary", e.target.value)}
                  />
                </div>
                <div className="form-field" style={{ marginBottom: 0 }}>
                  <label className="form-label">Location</label>
                  <input
                    className="form-input"
                    value={draftData.personal.location}
                    onChange={(e) => updatePersonal("location", e.target.value)}
                  />
                </div>
              </div>

              <div className="edit-item-box">
                <div className="edit-item-toolbar">
                  <strong style={{ fontSize: "0.95rem" }}>Strengths</strong>
                  <Button3D
                    size="sm"
                    variant="secondary"
                    onClick={() =>
                      setDraftData((prev) => ({
                        ...prev,
                        strengths: [...prev.strengths, "New Strength"]
                      }))
                    }
                  >
                    <Plus size={14} /> Add Strength
                  </Button3D>
                </div>

                {draftData.strengths.map((str, idx) => (
                  <div key={idx} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <input
                      className="form-input"
                      value={str}
                      onChange={(e) => {
                        const updated = [...draftData.strengths];
                        updated[idx] = e.target.value;
                        setDraftData((prev) => ({ ...prev, strengths: updated }));
                      }}
                    />
                    <button
                      type="button"
                      className="edit-icon-btn"
                      disabled={idx === 0}
                      onClick={() =>
                        setDraftData((prev) => ({
                          ...prev,
                          strengths: moveItem(prev.strengths, idx, -1)
                        }))
                      }
                      aria-label="Move strength up"
                    >
                      <ArrowUp size={14} />
                    </button>
                    <button
                      type="button"
                      className="edit-icon-btn"
                      disabled={idx === draftData.strengths.length - 1}
                      onClick={() =>
                        setDraftData((prev) => ({
                          ...prev,
                          strengths: moveItem(prev.strengths, idx, 1)
                        }))
                      }
                      aria-label="Move strength down"
                    >
                      <ArrowDown size={14} />
                    </button>
                    <button
                      type="button"
                      className="edit-icon-btn is-danger"
                      onClick={() =>
                        setDraftData((prev) => ({
                          ...prev,
                          strengths: prev.strengths.filter((_, i) => i !== idx)
                        }))
                      }
                      aria-label="Remove strength"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === "skills" && (
            <>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <Button3D
                  size="sm"
                  variant="secondary"
                  onClick={() =>
                    setDraftData((prev) => ({
                      ...prev,
                      skills: [
                        ...prev.skills,
                        { id: `skill-${Date.now()}`, category: "New Category", items: ["Skill"] }
                      ]
                    }))
                  }
                >
                  <Plus size={14} /> Add Skill Group
                </Button3D>
              </div>

              {draftData.skills.map((group, gIdx) => (
                <div key={group.id} className="edit-item-box">
                  <div className="edit-item-toolbar">
                    <span style={{ fontSize: "0.85rem", color: "var(--accent-light)" }}>
                      Group {gIdx + 1}
                    </span>
                    <div className="edit-mini-actions">
                      <button
                        type="button"
                        className="edit-icon-btn"
                        disabled={gIdx === 0}
                        onClick={() =>
                          setDraftData((prev) => ({
                            ...prev,
                            skills: moveItem(prev.skills, gIdx, -1)
                          }))
                        }
                        aria-label="Move group up"
                      >
                        <ArrowUp size={14} />
                      </button>
                      <button
                        type="button"
                        className="edit-icon-btn"
                        disabled={gIdx === draftData.skills.length - 1}
                        onClick={() =>
                          setDraftData((prev) => ({
                            ...prev,
                            skills: moveItem(prev.skills, gIdx, 1)
                          }))
                        }
                        aria-label="Move group down"
                      >
                        <ArrowDown size={14} />
                      </button>
                      <button
                        type="button"
                        className="edit-icon-btn is-danger"
                        onClick={() =>
                          setDraftData((prev) => ({
                            ...prev,
                            skills: prev.skills.filter((_, i) => i !== gIdx)
                          }))
                        }
                        aria-label="Remove group"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  <input
                    className="form-input"
                    value={group.category}
                    placeholder="Category label"
                    onChange={(e) => {
                      const next = [...draftData.skills];
                      next[gIdx] = { ...next[gIdx], category: e.target.value };
                      setDraftData((prev) => ({ ...prev, skills: next }));
                    }}
                  />

                  <label className="form-label" style={{ marginBottom: 0 }}>
                    Skills (comma-separated)
                  </label>
                  <input
                    className="form-input"
                    value={group.items.join(", ")}
                    onChange={(e) => {
                      const items = e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean);
                      const next = [...draftData.skills];
                      next[gIdx] = { ...next[gIdx], items };
                      setDraftData((prev) => ({ ...prev, skills: next }));
                    }}
                  />
                </div>
              ))}
            </>
          )}

          {activeTab === "projects" && (
            <>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <Button3D
                  size="sm"
                  variant="secondary"
                  onClick={() =>
                    setDraftData((prev) => ({
                      ...prev,
                      projects: [
                        ...prev.projects,
                        {
                          id: `proj-${Date.now()}`,
                          title: "New Project",
                          description: "Project description...",
                          tagLabel: "Technologies",
                          tags: ["Python"],
                          githubUrl: draftData.contact.github || ""
                        }
                      ]
                    }))
                  }
                >
                  <Plus size={14} /> Add Project
                </Button3D>
              </div>

              {draftData.projects.map((proj, idx) => (
                <div key={proj.id} className="edit-item-box">
                  <div className="edit-item-toolbar">
                    <span style={{ fontSize: "0.85rem", color: "var(--accent-light)" }}>
                      Project {idx + 1}
                    </span>
                    <div className="edit-mini-actions">
                      <button
                        type="button"
                        className="edit-icon-btn"
                        disabled={idx === 0}
                        onClick={() =>
                          setDraftData((prev) => ({
                            ...prev,
                            projects: moveItem(prev.projects, idx, -1)
                          }))
                        }
                        aria-label="Move project up"
                      >
                        <ArrowUp size={14} />
                      </button>
                      <button
                        type="button"
                        className="edit-icon-btn"
                        disabled={idx === draftData.projects.length - 1}
                        onClick={() =>
                          setDraftData((prev) => ({
                            ...prev,
                            projects: moveItem(prev.projects, idx, 1)
                          }))
                        }
                        aria-label="Move project down"
                      >
                        <ArrowDown size={14} />
                      </button>
                      <button
                        type="button"
                        className="edit-icon-btn is-danger"
                        onClick={() =>
                          setDraftData((prev) => ({
                            ...prev,
                            projects: prev.projects.filter((_, i) => i !== idx)
                          }))
                        }
                        aria-label="Remove project"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  <input
                    className="form-input"
                    value={proj.title}
                    placeholder="Project title"
                    onChange={(e) => {
                      const next = [...draftData.projects];
                      next[idx] = { ...next[idx], title: e.target.value };
                      setDraftData((prev) => ({ ...prev, projects: next }));
                    }}
                  />

                  <textarea
                    className="form-textarea"
                    style={{ minHeight: "88px" }}
                    value={proj.description}
                    placeholder="Description"
                    onChange={(e) => {
                      const next = [...draftData.projects];
                      next[idx] = { ...next[idx], description: e.target.value };
                      setDraftData((prev) => ({ ...prev, projects: next }));
                    }}
                  />

                  <input
                    className="form-input"
                    value={proj.tagLabel || ""}
                    placeholder="Tag label (e.g., Focus or Technologies)"
                    onChange={(e) => {
                      const next = [...draftData.projects];
                      next[idx] = { ...next[idx], tagLabel: e.target.value };
                      setDraftData((prev) => ({ ...prev, projects: next }));
                    }}
                  />

                  <input
                    className="form-input"
                    value={(proj.tags || []).join(", ")}
                    placeholder="Tags (comma-separated)"
                    onChange={(e) => {
                      const tags = e.target.value
                        .split(",")
                        .map((t) => t.trim())
                        .filter(Boolean);
                      const next = [...draftData.projects];
                      next[idx] = { ...next[idx], tags };
                      setDraftData((prev) => ({ ...prev, projects: next }));
                    }}
                  />

                  <input
                    className="form-input"
                    value={proj.githubUrl || ""}
                    placeholder="GitHub link URL (optional)"
                    onChange={(e) => {
                      const next = [...draftData.projects];
                      next[idx] = { ...next[idx], githubUrl: e.target.value };
                      setDraftData((prev) => ({ ...prev, projects: next }));
                    }}
                  />
                </div>
              ))}
            </>
          )}

          {activeTab === "education" && (
            <>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <Button3D
                  size="sm"
                  variant="secondary"
                  onClick={() =>
                    setDraftData((prev) => ({
                      ...prev,
                      education: [
                        ...prev.education,
                        {
                          id: `edu-${Date.now()}`,
                          degree: "Degree / Program",
                          institution: "Institution Name",
                          period: "2024–2028",
                          score: "CGPA: 9.0/10"
                        }
                      ]
                    }))
                  }
                >
                  <Plus size={14} /> Add Education
                </Button3D>
              </div>

              {draftData.education.map((edu, idx) => (
                <div key={edu.id} className="edit-item-box">
                  <div className="edit-item-toolbar">
                    <span style={{ fontSize: "0.85rem", color: "var(--accent-light)" }}>
                      Entry {idx + 1}
                    </span>
                    <div className="edit-mini-actions">
                      <button
                        type="button"
                        className="edit-icon-btn"
                        disabled={idx === 0}
                        onClick={() =>
                          setDraftData((prev) => ({
                            ...prev,
                            education: moveItem(prev.education, idx, -1)
                          }))
                        }
                        aria-label="Move education up"
                      >
                        <ArrowUp size={14} />
                      </button>
                      <button
                        type="button"
                        className="edit-icon-btn"
                        disabled={idx === draftData.education.length - 1}
                        onClick={() =>
                          setDraftData((prev) => ({
                            ...prev,
                            education: moveItem(prev.education, idx, 1)
                          }))
                        }
                        aria-label="Move education down"
                      >
                        <ArrowDown size={14} />
                      </button>
                      <button
                        type="button"
                        className="edit-icon-btn is-danger"
                        onClick={() =>
                          setDraftData((prev) => ({
                            ...prev,
                            education: prev.education.filter((_, i) => i !== idx)
                          }))
                        }
                        aria-label="Remove education"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  <input
                    className="form-input"
                    value={edu.degree}
                    placeholder="Degree"
                    onChange={(e) => {
                      const next = [...draftData.education];
                      next[idx] = { ...next[idx], degree: e.target.value };
                      setDraftData((prev) => ({ ...prev, education: next }));
                    }}
                  />
                  <input
                    className="form-input"
                    value={edu.institution}
                    placeholder="Institution"
                    onChange={(e) => {
                      const next = [...draftData.education];
                      next[idx] = { ...next[idx], institution: e.target.value };
                      setDraftData((prev) => ({ ...prev, education: next }));
                    }}
                  />
                  <input
                    className="form-input"
                    value={edu.period}
                    placeholder="Years"
                    onChange={(e) => {
                      const next = [...draftData.education];
                      next[idx] = { ...next[idx], period: e.target.value };
                      setDraftData((prev) => ({ ...prev, education: next }));
                    }}
                  />
                  <input
                    className="form-input"
                    value={edu.score}
                    placeholder="CGPA or Percentage"
                    onChange={(e) => {
                      const next = [...draftData.education];
                      next[idx] = { ...next[idx], score: e.target.value };
                      setDraftData((prev) => ({ ...prev, education: next }));
                    }}
                  />
                </div>
              ))}
            </>
          )}

          {activeTab === "experience" && (
            <>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <Button3D
                  size="sm"
                  variant="secondary"
                  onClick={() =>
                    setDraftData((prev) => ({
                      ...prev,
                      experience: [
                        ...prev.experience,
                        {
                          id: `exp-${Date.now()}`,
                          role: "Role Title",
                          organization: "Company Name",
                          period: "Month Year – Month Year",
                          highlights: ["Key contribution"]
                        }
                      ]
                    }))
                  }
                >
                  <Plus size={14} /> Add Experience
                </Button3D>
              </div>

              {draftData.experience.map((exp, idx) => (
                <div key={exp.id} className="edit-item-box">
                  <div className="edit-item-toolbar">
                    <span style={{ fontSize: "0.85rem", color: "var(--accent-light)" }}>
                      Experience {idx + 1}
                    </span>
                    <div className="edit-mini-actions">
                      <button
                        type="button"
                        className="edit-icon-btn"
                        disabled={idx === 0}
                        onClick={() =>
                          setDraftData((prev) => ({
                            ...prev,
                            experience: moveItem(prev.experience, idx, -1)
                          }))
                        }
                        aria-label="Move experience up"
                      >
                        <ArrowUp size={14} />
                      </button>
                      <button
                        type="button"
                        className="edit-icon-btn"
                        disabled={idx === draftData.experience.length - 1}
                        onClick={() =>
                          setDraftData((prev) => ({
                            ...prev,
                            experience: moveItem(prev.experience, idx, 1)
                          }))
                        }
                        aria-label="Move experience down"
                      >
                        <ArrowDown size={14} />
                      </button>
                      <button
                        type="button"
                        className="edit-icon-btn is-danger"
                        onClick={() =>
                          setDraftData((prev) => ({
                            ...prev,
                            experience: prev.experience.filter((_, i) => i !== idx)
                          }))
                        }
                        aria-label="Remove experience"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  <input
                    className="form-input"
                    value={exp.role}
                    placeholder="Role"
                    onChange={(e) => {
                      const next = [...draftData.experience];
                      next[idx] = { ...next[idx], role: e.target.value };
                      setDraftData((prev) => ({ ...prev, experience: next }));
                    }}
                  />
                  <input
                    className="form-input"
                    value={exp.organization}
                    placeholder="Company / Organization"
                    onChange={(e) => {
                      const next = [...draftData.experience];
                      next[idx] = { ...next[idx], organization: e.target.value };
                      setDraftData((prev) => ({ ...prev, experience: next }));
                    }}
                  />
                  <input
                    className="form-input"
                    value={exp.period}
                    placeholder="Duration"
                    onChange={(e) => {
                      const next = [...draftData.experience];
                      next[idx] = { ...next[idx], period: e.target.value };
                      setDraftData((prev) => ({ ...prev, experience: next }));
                    }}
                  />

                  <label className="form-label" style={{ marginBottom: 0 }}>
                    Bullet Points (one per line)
                  </label>
                  <textarea
                    className="form-textarea"
                    value={(exp.highlights || []).join("\n")}
                    onChange={(e) => {
                      const highlights = e.target.value.split("\n");
                      const next = [...draftData.experience];
                      next[idx] = { ...next[idx], highlights };
                      setDraftData((prev) => ({ ...prev, experience: next }));
                    }}
                  />
                </div>
              ))}
            </>
          )}

          {activeTab === "certifications" && (
            <>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <Button3D
                  size="sm"
                  variant="secondary"
                  onClick={() =>
                    setDraftData((prev) => ({
                      ...prev,
                      certifications: [
                        ...prev.certifications,
                        {
                          id: `cert-${Date.now()}`,
                          title: "Workshop / Hackathon Name",
                          recognition: "Recognition"
                        }
                      ]
                    }))
                  }
                >
                  <Plus size={14} /> Add Certification
                </Button3D>
              </div>

              {draftData.certifications.map((cert, idx) => (
                <div key={cert.id} className="edit-item-box">
                  <div className="edit-item-toolbar">
                    <span style={{ fontSize: "0.85rem", color: "var(--accent-light)" }}>
                      Certification {idx + 1}
                    </span>
                    <div className="edit-mini-actions">
                      <button
                        type="button"
                        className="edit-icon-btn"
                        disabled={idx === 0}
                        onClick={() =>
                          setDraftData((prev) => ({
                            ...prev,
                            certifications: moveItem(prev.certifications, idx, -1)
                          }))
                        }
                        aria-label="Move certification up"
                      >
                        <ArrowUp size={14} />
                      </button>
                      <button
                        type="button"
                        className="edit-icon-btn"
                        disabled={idx === draftData.certifications.length - 1}
                        onClick={() =>
                          setDraftData((prev) => ({
                            ...prev,
                            certifications: moveItem(prev.certifications, idx, 1)
                          }))
                        }
                        aria-label="Move certification down"
                      >
                        <ArrowDown size={14} />
                      </button>
                      <button
                        type="button"
                        className="edit-icon-btn is-danger"
                        onClick={() =>
                          setDraftData((prev) => ({
                            ...prev,
                            certifications: prev.certifications.filter((_, i) => i !== idx)
                          }))
                        }
                        aria-label="Remove certification"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  <input
                    className="form-input"
                    value={cert.title}
                    placeholder="Certification / Event Title"
                    onChange={(e) => {
                      const next = [...draftData.certifications];
                      next[idx] = { ...next[idx], title: e.target.value };
                      setDraftData((prev) => ({ ...prev, certifications: next }));
                    }}
                  />
                  <input
                    className="form-input"
                    value={cert.recognition}
                    placeholder="Recognition / Award"
                    onChange={(e) => {
                      const next = [...draftData.certifications];
                      next[idx] = { ...next[idx], recognition: e.target.value };
                      setDraftData((prev) => ({ ...prev, certifications: next }));
                    }}
                  />
                </div>
              ))}
            </>
          )}

          {activeTab === "achievements" && (
            <>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <Button3D
                  size="sm"
                  variant="secondary"
                  onClick={() =>
                    setDraftData((prev) => ({
                      ...prev,
                      achievements: [
                        ...prev.achievements,
                        {
                          id: `ach-${Date.now()}`,
                          title: "New Achievement",
                          category: "Milestone"
                        }
                      ]
                    }))
                  }
                >
                  <Plus size={14} /> Add Achievement
                </Button3D>
              </div>

              {draftData.achievements.map((ach, idx) => (
                <div key={ach.id} className="edit-item-box">
                  <div className="edit-item-toolbar">
                    <span style={{ fontSize: "0.85rem", color: "var(--accent-light)" }}>
                      Achievement {idx + 1}
                    </span>
                    <div className="edit-mini-actions">
                      <button
                        type="button"
                        className="edit-icon-btn"
                        disabled={idx === 0}
                        onClick={() =>
                          setDraftData((prev) => ({
                            ...prev,
                            achievements: moveItem(prev.achievements, idx, -1)
                          }))
                        }
                        aria-label="Move achievement up"
                      >
                        <ArrowUp size={14} />
                      </button>
                      <button
                        type="button"
                        className="edit-icon-btn"
                        disabled={idx === draftData.achievements.length - 1}
                        onClick={() =>
                          setDraftData((prev) => ({
                            ...prev,
                            achievements: moveItem(prev.achievements, idx, 1)
                          }))
                        }
                        aria-label="Move achievement down"
                      >
                        <ArrowDown size={14} />
                      </button>
                      <button
                        type="button"
                        className="edit-icon-btn is-danger"
                        onClick={() =>
                          setDraftData((prev) => ({
                            ...prev,
                            achievements: prev.achievements.filter((_, i) => i !== idx)
                          }))
                        }
                        aria-label="Remove achievement"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  <input
                    className="form-input"
                    value={ach.title}
                    placeholder="Achievement description"
                    onChange={(e) => {
                      const next = [...draftData.achievements];
                      next[idx] = { ...next[idx], title: e.target.value };
                      setDraftData((prev) => ({ ...prev, achievements: next }));
                    }}
                  />
                  <input
                    className="form-input"
                    value={ach.category || ""}
                    placeholder="Category (e.g., Academics or Hackathon)"
                    onChange={(e) => {
                      const next = [...draftData.achievements];
                      next[idx] = { ...next[idx], category: e.target.value };
                      setDraftData((prev) => ({ ...prev, achievements: next }));
                    }}
                  />
                </div>
              ))}
            </>
          )}

          {activeTab === "contact" && (
            <div className="edit-item-box">
              <div className="form-field" style={{ marginBottom: 0 }}>
                <label className="form-label">Email Address</label>
                <input
                  className="form-input"
                  value={draftData.contact.email}
                  onChange={(e) => updateContact("email", e.target.value)}
                />
              </div>
              <div className="form-field" style={{ marginBottom: 0 }}>
                <label className="form-label">Mobile Number</label>
                <input
                  className="form-input"
                  value={draftData.contact.mobile}
                  onChange={(e) => updateContact("mobile", e.target.value)}
                />
              </div>
              <div className="form-field" style={{ marginBottom: 0 }}>
                <label className="form-label">LinkedIn URL</label>
                <input
                  className="form-input"
                  value={draftData.contact.linkedin}
                  onChange={(e) => updateContact("linkedin", e.target.value)}
                />
              </div>
              <div className="form-field" style={{ marginBottom: 0 }}>
                <label className="form-label">GitHub URL</label>
                <input
                  className="form-input"
                  value={draftData.contact.github}
                  onChange={(e) => updateContact("github", e.target.value)}
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <div className="edit-studio-footer">
          <Button3D variant="secondary" size="sm" onClick={resetToDefault}>
            <RotateCcw size={14} aria-hidden="true" />
            <span>Reset to Default</span>
          </Button3D>

          <div style={{ display: "flex", gap: "10px" }}>
            <Button3D variant="secondary" size="sm" onClick={cancelDraft}>
              Cancel
            </Button3D>
            <Button3D variant="primary" size="sm" onClick={saveDraft}>
              <Save size={14} aria-hidden="true" />
              <span>Save</span>
            </Button3D>
          </div>
        </div>
      </div>
    </div>
  );
}
