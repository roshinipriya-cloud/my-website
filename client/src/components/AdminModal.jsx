import React, { useState, useEffect } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import {
  Lock,
  User,
  Key,
  X,
  LogOut,
  Save,
  RotateCcw,
  Download,
  Upload,
  Eye,
  EyeOff,
  Check,
  AlertTriangle,
  Plus,
  Trash2,
  Edit2,
  FileText,
  ShieldCheck,
  Layers,
  GraduationCap,
  Briefcase,
  Trophy,
  Code
} from 'lucide-react';

export default function AdminModal() {
  const {
    actualData,
    draftData,
    setDraftData,
    isLivePreview,
    setIsLivePreview,
    isAuthenticated,
    user,
    isAdminModalOpen,
    setIsAdminModalOpen,
    login,
    logout,
    changePassword,
    savePortfolio,
    resetPortfolio,
    exportPortfolioJSON,
    importPortfolioJSON
  } = usePortfolio();

  // Login form state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [lockoutTimer, setLockoutTimer] = useState(0);

  // Active editor tab
  const [activeTab, setActiveTab] = useState('personal');

  // Change password form state
  const [showChangePass, setShowChangePass] = useState(false);
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [passStatus, setPassStatus] = useState({ type: '', message: '' });

  // Save / Action feedback
  const [actionFeedback, setActionFeedback] = useState({ type: '', message: '' });
  const [isSaving, setIsSaving] = useState(false);

  // Countdown for lockout
  useEffect(() => {
    if (lockoutTimer <= 0) return;
    const interval = setInterval(() => {
      setLockoutTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setLoginError('');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [lockoutTimer]);

  if (!isAdminModalOpen) return null;

  // Handle Login
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (lockoutTimer > 0) return;
    setLoginLoading(true);
    setLoginError('');

    const res = await login(username, password);
    setLoginLoading(false);

    if (!res.success) {
      if (res.locked && res.retryAfterSeconds) {
        setLockoutTimer(res.retryAfterSeconds);
        setLoginError(`Account temporarily locked due to too many failed attempts. Try again in ${Math.ceil(res.retryAfterSeconds / 60)}m.`);
      } else {
        setLoginError(res.error || 'Invalid credentials');
      }
    } else {
      // Clear inputs upon success
      setUsername('');
      setPassword('');
      setLoginError('');
    }
  };

  // Handle Password Change
  const handleChangePasswordSubmit = async (e) => {
    e.preventDefault();
    if (newPass !== confirmPass) {
      setPassStatus({ type: 'error', message: 'New passwords do not match' });
      return;
    }
    if (newPass.length < 6) {
      setPassStatus({ type: 'error', message: 'New password must be at least 6 characters' });
      return;
    }

    const res = await changePassword(currentPass, newPass);
    if (res.success) {
      setPassStatus({ type: 'success', message: 'Password updated successfully!' });
      setCurrentPass('');
      setNewPass('');
      setConfirmPass('');
      setTimeout(() => setShowChangePass(false), 2000);
    } else {
      setPassStatus({ type: 'error', message: res.error || 'Failed to change password' });
    }
  };

  // Handle Save
  const handleSaveAll = async () => {
    setIsSaving(true);
    setActionFeedback({ type: '', message: '' });
    const res = await savePortfolio(draftData);
    setIsSaving(false);
    if (res.success) {
      setActionFeedback({ type: 'success', message: 'All changes saved to database successfully!' });
      setTimeout(() => setActionFeedback({ type: '', message: '' }), 4000);
    } else {
      setActionFeedback({ type: 'error', message: res.error || 'Failed to save changes' });
    }
  };

  // Handle Cancel
  const handleCancelEdits = () => {
    setDraftData(actualData);
    setIsLivePreview(false);
    setActionFeedback({ type: 'info', message: 'Unsaved edits discarded. Restored last saved data.' });
    setTimeout(() => setActionFeedback({ type: '', message: '' }), 3000);
  };

  // Handle Reset to Default
  const handleResetToDefault = async () => {
    const confirmReset = window.confirm(
      'Are you sure you want to reset all portfolio data to the original default information? All custom edits will be reverted.'
    );
    if (!confirmReset) return;

    setIsSaving(true);
    const res = await resetPortfolio();
    setIsSaving(false);
    if (res.success) {
      setActionFeedback({ type: 'success', message: 'Portfolio reset to original default state.' });
      setTimeout(() => setActionFeedback({ type: '', message: '' }), 4000);
    } else {
      setActionFeedback({ type: 'error', message: res.error || 'Failed to reset portfolio' });
    }
  };

  // Handle File Import
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        const res = await importPortfolioJSON(parsed);
        if (res.success) {
          setActionFeedback({ type: 'success', message: 'Backup JSON imported and saved successfully!' });
        } else {
          setActionFeedback({ type: 'error', message: res.error || 'Invalid portfolio JSON structure' });
        }
      } catch (err) {
        setActionFeedback({ type: 'error', message: 'Malformed JSON file. Please check syntax.' });
      }
    };
    reader.readAsText(file);
    e.target.value = ''; // Reset input
  };

  // Draft Mutators
  const updatePersonal = (field, val) => {
    setDraftData({
      ...draftData,
      personal: { ...draftData.personal, [field]: val }
    });
  };

  return (
    <div className="admin-modal-overlay">
      <div className="admin-modal-container glass-panel">
        {/* Top Header */}
        <div className="admin-modal-header">
          <div className="admin-modal-title">
            <Lock size={20} className="accent-text" />
            <span>Portfolio Admin Studio</span>
            {isAuthenticated && (
              <span className="admin-role-badge">Owner Mode ({user?.username})</span>
            )}
          </div>

          <div className="admin-header-actions">
            {isAuthenticated && (
              <>
                {/* Live Preview Toggle Button */}
                <button
                  type="button"
                  onClick={() => setIsLivePreview(!isLivePreview)}
                  className={`btn-preview-toggle ${isLivePreview ? 'active' : ''}`}
                  title={isLivePreview ? 'Live Preview is Active' : 'Enable Live Preview'}
                >
                  {isLivePreview ? <Eye size={15} /> : <EyeOff size={15} />}
                  <span>Live Preview: {isLivePreview ? 'ON' : 'OFF'}</span>
                </button>

                {/* Change Password Button */}
                <button
                  type="button"
                  onClick={() => setShowChangePass(!showChangePass)}
                  className="btn-header-secondary"
                  title="Change Password"
                >
                  <Key size={15} />
                  <span>Password</span>
                </button>

                {/* Logout Button */}
                <button
                  type="button"
                  onClick={logout}
                  className="btn-header-secondary"
                  title="Log Out"
                >
                  <LogOut size={15} />
                  <span>Log Out</span>
                </button>
              </>
            )}

            <button
              onClick={() => setIsAdminModalOpen(false)}
              className="btn-modal-close"
              aria-label="Close Admin Modal"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Change Password Dialog if opened */}
        {isAuthenticated && showChangePass && (
          <div className="admin-subpanel-box glass-panel">
            <h4 className="subpanel-title">Change Admin Password</h4>
            <form onSubmit={handleChangePasswordSubmit} className="change-pass-form">
              <div className="form-group-inline">
                <input
                  type="password"
                  placeholder="Current Password"
                  className="form-input"
                  value={currentPass}
                  onChange={(e) => setCurrentPass(e.target.value)}
                  required
                />
                <input
                  type="password"
                  placeholder="New Password (min 6 chars)"
                  className="form-input"
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  required
                />
                <input
                  type="password"
                  placeholder="Confirm New Password"
                  className="form-input"
                  value={confirmPass}
                  onChange={(e) => setConfirmPass(e.target.value)}
                  required
                />
                <button type="submit" className="btn-primary-gradient">
                  Update
                </button>
              </div>
              {passStatus.message && (
                <div className={`form-status-alert ${passStatus.type}`}>
                  <span>{passStatus.message}</span>
                </div>
              )}
            </form>
          </div>
        )}

        {/* Action Feedback Banner */}
        {actionFeedback.message && (
          <div className={`admin-feedback-banner ${actionFeedback.type}`}>
            {actionFeedback.type === 'success' ? <Check size={16} /> : <AlertTriangle size={16} />}
            <span>{actionFeedback.message}</span>
          </div>
        )}

        {/* Unauthenticated View: Owner Login Form */}
        {!isAuthenticated ? (
          <div className="admin-login-view">
            <div className="login-card">
              <div className="login-icon-wrap">
                <ShieldCheck size={36} className="accent-text" />
              </div>
              <h3 className="login-heading">Owner Authentication</h3>
              <p className="login-subtext">
                Enter your credentials to modify portfolio content, projects, education, and skills.
              </p>

              <form onSubmit={handleLoginSubmit} className="login-form">
                <div className="form-group">
                  <label className="form-label">Username</label>
                  <div className="input-with-icon">
                    <User size={16} className="field-icon" />
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                      disabled={lockoutTimer > 0}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Password</label>
                  <div className="input-with-icon">
                    <Key size={16} className="field-icon" />
                    <input
                      type="password"
                      className="form-input"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      disabled={lockoutTimer > 0}
                    />
                  </div>
                </div>

                {loginError && (
                  <div className="login-error-alert">
                    <AlertTriangle size={16} />
                    <span>{loginError}</span>
                  </div>
                )}

                {lockoutTimer > 0 && (
                  <div className="lockout-countdown">
                    Security Lockout Active: {Math.floor(lockoutTimer / 60)}m {lockoutTimer % 60}s remaining.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loginLoading || lockoutTimer > 0}
                  className="btn-primary-gradient btn-login"
                >
                  <Lock size={16} />
                  <span>{loginLoading ? 'Authenticating...' : 'Sign In as Owner'}</span>
                </button>
              </form>
            </div>
          </div>
        ) : (
          /* Authenticated View: Complete Content Editor */
          <div className="admin-editor-layout">
            {/* Sidebar Tabs */}
            <aside className="editor-tabs-sidebar">
              <button
                className={`tab-btn ${activeTab === 'personal' ? 'active' : ''}`}
                onClick={() => setActiveTab('personal')}
              >
                <User size={16} />
                <span>Personal & Intro</span>
              </button>
              <button
                className={`tab-btn ${activeTab === 'skills' ? 'active' : ''}`}
                onClick={() => setActiveTab('skills')}
              >
                <Code size={16} />
                <span>Skills</span>
              </button>
              <button
                className={`tab-btn ${activeTab === 'projects' ? 'active' : ''}`}
                onClick={() => setActiveTab('projects')}
              >
                <Layers size={16} />
                <span>Projects</span>
              </button>
              <button
                className={`tab-btn ${activeTab === 'education' ? 'active' : ''}`}
                onClick={() => setActiveTab('education')}
              >
                <GraduationCap size={16} />
                <span>Education</span>
              </button>
              <button
                className={`tab-btn ${activeTab === 'experience' ? 'active' : ''}`}
                onClick={() => setActiveTab('experience')}
              >
                <Briefcase size={16} />
                <span>Experience</span>
              </button>
              <button
                className={`tab-btn ${activeTab === 'achievements' ? 'active' : ''}`}
                onClick={() => setActiveTab('achievements')}
              >
                <Trophy size={16} />
                <span>Achievements</span>
              </button>
              <button
                className={`tab-btn ${activeTab === 'strengths' ? 'active' : ''}`}
                onClick={() => setActiveTab('strengths')}
              >
                <Check size={16} />
                <span>Strengths</span>
              </button>
              <button
                className={`tab-btn ${activeTab === 'backup' ? 'active' : ''}`}
                onClick={() => setActiveTab('backup')}
              >
                <Download size={16} />
                <span>Backup & Data</span>
              </button>
            </aside>

            {/* Tab Editor Content Area */}
            <main className="editor-main-area">
              {/* Tab 1: Personal & Intro */}
              {activeTab === 'personal' && (
                <div className="tab-pane">
                  <h3 className="tab-title">Personal Information & Intro</h3>
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label className="form-label">Full Name</label>
                      <input
                        type="text"
                        className="form-input"
                        value={draftData.personal?.name || ''}
                        onChange={(e) => updatePersonal('name', e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Professional Role / Headline</label>
                      <input
                        type="text"
                        className="form-input"
                        value={draftData.personal?.role || ''}
                        onChange={(e) => updatePersonal('role', e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        className="form-input"
                        value={draftData.personal?.email || ''}
                        onChange={(e) => updatePersonal('email', e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Mobile Number</label>
                      <input
                        type="text"
                        className="form-input"
                        value={draftData.personal?.mobile || ''}
                        onChange={(e) => updatePersonal('mobile', e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">LinkedIn URL</label>
                      <input
                        type="url"
                        className="form-input"
                        value={draftData.personal?.linkedin || ''}
                        onChange={(e) => updatePersonal('linkedin', e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">GitHub URL</label>
                      <input
                        type="url"
                        className="form-input"
                        value={draftData.personal?.github || ''}
                        onChange={(e) => updatePersonal('github', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Hero Tagline / Short Intro</label>
                    <textarea
                      rows="2"
                      className="form-textarea"
                      value={draftData.personal?.tagline || ''}
                      onChange={(e) => updatePersonal('tagline', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">About Me Summary</label>
                    <textarea
                      rows="4"
                      className="form-textarea"
                      value={draftData.personal?.summary || ''}
                      onChange={(e) => updatePersonal('summary', e.target.value)}
                    />
                  </div>
                </div>
              )}

              {/* Tab 2: Technical Skills */}
              {activeTab === 'skills' && (
                <div className="tab-pane">
                  <div className="tab-header-flex">
                    <h3 className="tab-title">Technical Skills Categories</h3>
                    <button
                      type="button"
                      onClick={() => {
                        const newCat = {
                          id: `skill-cat-${Date.now()}`,
                          category: 'New Category',
                          items: ['New Skill']
                        };
                        setDraftData({
                          ...draftData,
                          skills: [...(draftData.skills || []), newCat]
                        });
                      }}
                      className="btn-add-item"
                    >
                      <Plus size={15} />
                      <span>Add Category</span>
                    </button>
                  </div>

                  <div className="editor-items-stack">
                    {draftData.skills?.map((cat, cIdx) => (
                      <div key={cat.id || cIdx} className="editor-item-box glass-panel">
                        <div className="item-box-top">
                          <input
                            type="text"
                            className="form-input bold-input"
                            value={cat.category}
                            onChange={(e) => {
                              const updated = [...draftData.skills];
                              updated[cIdx].category = e.target.value;
                              setDraftData({ ...draftData, skills: updated });
                            }}
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const updated = draftData.skills.filter((_, idx) => idx !== cIdx);
                              setDraftData({ ...draftData, skills: updated });
                            }}
                            className="btn-item-delete"
                            title="Delete Category"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                        <div className="tag-editor-wrap">
                          <label className="form-label-mini">Skills (comma-separated):</label>
                          <input
                            type="text"
                            className="form-input"
                            value={cat.items ? cat.items.join(', ') : ''}
                            onChange={(e) => {
                              const updated = [...draftData.skills];
                              updated[cIdx].items = e.target.value
                                .split(',')
                                .map((s) => s.trim())
                                .filter(Boolean);
                              setDraftData({ ...draftData, skills: updated });
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 3: Projects */}
              {activeTab === 'projects' && (
                <div className="tab-pane">
                  <div className="tab-header-flex">
                    <h3 className="tab-title">Projects</h3>
                    <button
                      type="button"
                      onClick={() => {
                        const newProj = {
                          id: `proj-${Date.now()}`,
                          title: 'New Project',
                          github: '',
                          description: 'Project description...',
                          focus: 'Web Application Development',
                          technologies: ['React.js', 'Node.js']
                        };
                        setDraftData({
                          ...draftData,
                          projects: [...(draftData.projects || []), newProj]
                        });
                      }}
                      className="btn-add-item"
                    >
                      <Plus size={15} />
                      <span>Add Project</span>
                    </button>
                  </div>

                  <div className="editor-items-stack">
                    {draftData.projects?.map((proj, pIdx) => (
                      <div key={proj.id || pIdx} className="editor-item-box glass-panel">
                        <div className="item-box-top">
                          <input
                            type="text"
                            className="form-input bold-input"
                            placeholder="Project Title"
                            value={proj.title}
                            onChange={(e) => {
                              const updated = [...draftData.projects];
                              updated[pIdx].title = e.target.value;
                              setDraftData({ ...draftData, projects: updated });
                            }}
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const updated = draftData.projects.filter((_, idx) => idx !== pIdx);
                              setDraftData({ ...draftData, projects: updated });
                            }}
                            className="btn-item-delete"
                            title="Delete Project"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                        <div className="form-grid-2">
                          <div className="form-group">
                            <label className="form-label-mini">GitHub Repository URL</label>
                            <input
                              type="url"
                              className="form-input"
                              placeholder="https://github.com/..."
                              value={proj.github || ''}
                              onChange={(e) => {
                                const updated = [...draftData.projects];
                                updated[pIdx].github = e.target.value;
                                setDraftData({ ...draftData, projects: updated });
                              }}
                            />
                          </div>
                          <div className="form-group">
                            <label className="form-label-mini">Focus Area</label>
                            <input
                              type="text"
                              className="form-input"
                              placeholder="e.g. Healthcare Technology"
                              value={proj.focus || ''}
                              onChange={(e) => {
                                const updated = [...draftData.projects];
                                updated[pIdx].focus = e.target.value;
                                setDraftData({ ...draftData, projects: updated });
                              }}
                            />
                          </div>
                        </div>

                        <div className="form-group">
                          <label className="form-label-mini">Description</label>
                          <textarea
                            rows="2"
                            className="form-textarea"
                            value={proj.description || ''}
                            onChange={(e) => {
                              const updated = [...draftData.projects];
                              updated[pIdx].description = e.target.value;
                              setDraftData({ ...draftData, projects: updated });
                            }}
                          />
                        </div>

                        <div className="form-group">
                          <label className="form-label-mini">Technologies (comma-separated)</label>
                          <input
                            type="text"
                            className="form-input"
                            value={proj.technologies ? proj.technologies.join(', ') : ''}
                            onChange={(e) => {
                              const updated = [...draftData.projects];
                              updated[pIdx].technologies = e.target.value
                                .split(',')
                                .map((t) => t.trim())
                                .filter(Boolean);
                              setDraftData({ ...draftData, projects: updated });
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 4: Education */}
              {activeTab === 'education' && (
                <div className="tab-pane">
                  <div className="tab-header-flex">
                    <h3 className="tab-title">Education Entries</h3>
                    <button
                      type="button"
                      onClick={() => {
                        const newEdu = {
                          id: `edu-${Date.now()}`,
                          degree: 'Degree Name',
                          institution: 'Institution Name',
                          period: '2023–2027',
                          grade: 'CGPA 9.0/10'
                        };
                        setDraftData({
                          ...draftData,
                          education: [...(draftData.education || []), newEdu]
                        });
                      }}
                      className="btn-add-item"
                    >
                      <Plus size={15} />
                      <span>Add Education</span>
                    </button>
                  </div>

                  <div className="editor-items-stack">
                    {draftData.education?.map((edu, eIdx) => (
                      <div key={edu.id || eIdx} className="editor-item-box glass-panel">
                        <div className="item-box-top">
                          <input
                            type="text"
                            className="form-input bold-input"
                            placeholder="Degree"
                            value={edu.degree}
                            onChange={(e) => {
                              const updated = [...draftData.education];
                              updated[eIdx].degree = e.target.value;
                              setDraftData({ ...draftData, education: updated });
                            }}
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const updated = draftData.education.filter((_, idx) => idx !== eIdx);
                              setDraftData({ ...draftData, education: updated });
                            }}
                            className="btn-item-delete"
                            title="Delete Education"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                        <div className="form-group">
                          <label className="form-label-mini">Institution</label>
                          <input
                            type="text"
                            className="form-input"
                            value={edu.institution}
                            onChange={(e) => {
                              const updated = [...draftData.education];
                              updated[eIdx].institution = e.target.value;
                              setDraftData({ ...draftData, education: updated });
                            }}
                          />
                        </div>

                        <div className="form-grid-2">
                          <div className="form-group">
                            <label className="form-label-mini">Period / Years</label>
                            <input
                              type="text"
                              className="form-input"
                              value={edu.period}
                              onChange={(e) => {
                                const updated = [...draftData.education];
                                updated[eIdx].period = e.target.value;
                                setDraftData({ ...draftData, education: updated });
                              }}
                            />
                          </div>
                          <div className="form-group">
                            <label className="form-label-mini">Grade / CGPA</label>
                            <input
                              type="text"
                              className="form-input"
                              value={edu.grade}
                              onChange={(e) => {
                                const updated = [...draftData.education];
                                updated[eIdx].grade = e.target.value;
                                setDraftData({ ...draftData, education: updated });
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 5: Internship & Experience */}
              {activeTab === 'experience' && (
                <div className="tab-pane">
                  <div className="tab-header-flex">
                    <h3 className="tab-title">Internship & Experience</h3>
                    <button
                      type="button"
                      onClick={() => {
                        const newExp = {
                          id: `exp-${Date.now()}`,
                          role: 'Full Stack Developer Intern',
                          company: 'Company Name',
                          period: 'May 2026 – July 2026',
                          points: ['Developed web applications using MERN stack']
                        };
                        setDraftData({
                          ...draftData,
                          experience: [...(draftData.experience || []), newExp]
                        });
                      }}
                      className="btn-add-item"
                    >
                      <Plus size={15} />
                      <span>Add Experience</span>
                    </button>
                  </div>

                  <div className="editor-items-stack">
                    {draftData.experience?.map((exp, xIdx) => (
                      <div key={exp.id || xIdx} className="editor-item-box glass-panel">
                        <div className="item-box-top">
                          <input
                            type="text"
                            className="form-input bold-input"
                            placeholder="Job / Intern Title"
                            value={exp.role}
                            onChange={(e) => {
                              const updated = [...draftData.experience];
                              updated[xIdx].role = e.target.value;
                              setDraftData({ ...draftData, experience: updated });
                            }}
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const updated = draftData.experience.filter((_, idx) => idx !== xIdx);
                              setDraftData({ ...draftData, experience: updated });
                            }}
                            className="btn-item-delete"
                            title="Delete Experience"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                        <div className="form-grid-2">
                          <div className="form-group">
                            <label className="form-label-mini">Company / Organization</label>
                            <input
                              type="text"
                              className="form-input"
                              value={exp.company}
                              onChange={(e) => {
                                const updated = [...draftData.experience];
                                updated[xIdx].company = e.target.value;
                                setDraftData({ ...draftData, experience: updated });
                              }}
                            />
                          </div>
                          <div className="form-group">
                            <label className="form-label-mini">Period</label>
                            <input
                              type="text"
                              className="form-input"
                              value={exp.period}
                              onChange={(e) => {
                                const updated = [...draftData.experience];
                                updated[xIdx].period = e.target.value;
                                setDraftData({ ...draftData, experience: updated });
                              }}
                            />
                          </div>
                        </div>

                        <div className="form-group">
                          <div className="flex-between">
                            <label className="form-label-mini">Responsibilities (one per line)</label>
                          </div>
                          <textarea
                            rows="5"
                            className="form-textarea"
                            value={exp.points ? exp.points.join('\n') : ''}
                            onChange={(e) => {
                              const updated = [...draftData.experience];
                              updated[xIdx].points = e.target.value
                                .split('\n')
                                .map((p) => p.trim())
                                .filter(Boolean);
                              setDraftData({ ...draftData, experience: updated });
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 6: Achievements */}
              {activeTab === 'achievements' && (
                <div className="tab-pane">
                  <div className="tab-header-flex">
                    <h3 className="tab-title">Certifications & Achievements</h3>
                    <button
                      type="button"
                      onClick={() => {
                        const newAch = {
                          id: `ach-${Date.now()}`,
                          title: 'Hackathon / Event Name',
                          award: 'Winner / Finalist / Certification'
                        };
                        setDraftData({
                          ...draftData,
                          achievements: [...(draftData.achievements || []), newAch]
                        });
                      }}
                      className="btn-add-item"
                    >
                      <Plus size={15} />
                      <span>Add Achievement</span>
                    </button>
                  </div>

                  <div className="editor-items-stack">
                    {draftData.achievements?.map((ach, aIdx) => (
                      <div key={ach.id || aIdx} className="editor-item-box glass-panel">
                        <div className="item-box-top">
                          <input
                            type="text"
                            className="form-input bold-input"
                            placeholder="Event or Organization Title"
                            value={ach.title}
                            onChange={(e) => {
                              const updated = [...draftData.achievements];
                              updated[aIdx].title = e.target.value;
                              setDraftData({ ...draftData, achievements: updated });
                            }}
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const updated = draftData.achievements.filter((_, idx) => idx !== aIdx);
                              setDraftData({ ...draftData, achievements: updated });
                            }}
                            className="btn-item-delete"
                            title="Delete Achievement"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                        <div className="form-group">
                          <label className="form-label-mini">Award / Distinction / Role</label>
                          <input
                            type="text"
                            className="form-input"
                            placeholder="e.g. Finalist, Runner-up, Certification"
                            value={ach.award}
                            onChange={(e) => {
                              const updated = [...draftData.achievements];
                              updated[aIdx].award = e.target.value;
                              setDraftData({ ...draftData, achievements: updated });
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 7: Strengths */}
              {activeTab === 'strengths' && (
                <div className="tab-pane">
                  <div className="tab-header-flex">
                    <h3 className="tab-title">Core Strengths</h3>
                    <button
                      type="button"
                      onClick={() => {
                        setDraftData({
                          ...draftData,
                          strengths: [...(draftData.strengths || []), 'New Strength']
                        });
                      }}
                      className="btn-add-item"
                    >
                      <Plus size={15} />
                      <span>Add Strength</span>
                    </button>
                  </div>

                  <div className="strengths-editor-grid">
                    {draftData.strengths?.map((str, sIdx) => (
                      <div key={sIdx} className="strength-edit-row">
                        <input
                          type="text"
                          className="form-input"
                          value={str}
                          onChange={(e) => {
                            const updated = [...draftData.strengths];
                            updated[sIdx] = e.target.value;
                            setDraftData({ ...draftData, strengths: updated });
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const updated = draftData.strengths.filter((_, idx) => idx !== sIdx);
                            setDraftData({ ...draftData, strengths: updated });
                          }}
                          className="btn-item-delete"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 8: Backup & Data */}
              {activeTab === 'backup' && (
                <div className="tab-pane">
                  <h3 className="tab-title">Data Backup, Export & Import</h3>
                  <p className="tab-desc">
                    Export your current portfolio content as a single JSON file for safe offline backups, or import an existing backup.
                  </p>

                  <div className="backup-action-cards">
                    <div className="backup-card glass-panel">
                      <Download size={28} className="accent-text" />
                      <h4>Export Portfolio JSON</h4>
                      <p>Download a complete JSON snapshot of all your portfolio details.</p>
                      <button
                        type="button"
                        onClick={exportPortfolioJSON}
                        className="btn-secondary-glass"
                      >
                        <Download size={16} />
                        <span>Download JSON</span>
                      </button>
                    </div>

                    <div className="backup-card glass-panel">
                      <Upload size={28} className="accent-text" />
                      <h4>Import Portfolio JSON</h4>
                      <p>Restore or overwrite your portfolio from an exported JSON file.</p>
                      <label className="btn-secondary-glass cursor-pointer">
                        <Upload size={16} />
                        <span>Select File to Import</span>
                        <input
                          type="file"
                          accept=".json"
                          onChange={handleFileUpload}
                          style={{ display: 'none' }}
                        />
                      </label>
                    </div>
                  </div>
                </div>
              )}
            </main>
          </div>
        )}

        {/* Bottom Action Footer for Authenticated View */}
        {isAuthenticated && (
          <div className="admin-modal-footer">
            <div className="footer-left-info">
              {isLivePreview && (
                <span className="live-preview-indicator">
                  <Eye size={14} /> Live preview active on public page
                </span>
              )}
            </div>

            <div className="footer-action-buttons">
              <button
                type="button"
                onClick={handleResetToDefault}
                className="btn-footer-reset"
                title="Reset to default seed details"
              >
                <RotateCcw size={15} />
                <span>Reset to Default</span>
              </button>

              <button
                type="button"
                onClick={handleCancelEdits}
                className="btn-footer-cancel"
              >
                <span>Cancel</span>
              </button>

              <button
                type="button"
                onClick={handleSaveAll}
                disabled={isSaving}
                className="btn-primary-gradient btn-footer-save"
              >
                <Save size={16} />
                <span>{isSaving ? 'Saving to Database...' : 'Save Changes'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
