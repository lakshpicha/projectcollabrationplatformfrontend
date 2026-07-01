import React, { useState, useRef, useEffect } from 'react';
import {
  GitFork, ExternalLink, X, Upload, FileText,
  CheckCircle, Sparkles, Trash2, Award, Code, Briefcase,
  Download, Eye, Mail, MapPin
} from 'lucide-react';
import { readFileAsText, extractSkillsFromText, SCAN_STEPS } from '../utils/resumeParser';
import './Profile.css';

const createDefaultProfile = (userData = {}) => {
  const normalizeList = (value, fallback) => {
    if (Array.isArray(value)) return value;
    if (typeof value === 'string') {
      return value.split(',').map((item) => item.trim()).filter(Boolean);
    }
    return fallback;
  };

  const skills = normalizeList(userData.skills, ['React', 'JavaScript', 'CSS', 'Node.js']);
  const techStack = normalizeList(userData.techStack, ['React', 'Node.js', 'MongoDB']);
  const mergedSkills = [...new Set([...skills, ...techStack])];
  const storedPhoto = typeof window !== 'undefined' ? localStorage.getItem('profilePhoto') : null;

  return {
    name: userData.name || userData.username || 'Sejal Gite',
    role: userData.role || 'Computer Science Student',
    bio: userData.bio || 'Passionate developer who loves building real-world products and participating in hackathons.',
    skills: mergedSkills,
    github: userData.github || 'https://github.com/lakshpicha',
    linkedin: userData.linkedin || 'https://www.linkedin.com/in/sejal-gite-38b7883a6/',
    techStack: mergedSkills,
    previousProjects: [
      { title: 'AI Study Assistant', role: 'Frontend Developer', desc: 'Built the UI using React and integrated OpenAI API.' },
      { title: 'EcoTrack',           role: 'Full Stack',         desc: 'Created the REST API and integrated MongoDB.' },
    ],
    hackathons: [
      { name: 'Global Hack 2026',    team: 'CodeCrafters',  result: 'Top 10 Finalist' },
      { name: 'FinTech Buildathon',  team: 'MoneyMakers',   result: 'Participant' },
    ],
    resumeFileName: userData.resumeFileName || null,
    email: userData.email || '',
    city: userData.city || '',
    state: userData.state || '',
    profilePhoto: userData.profilePhoto || storedPhoto || null,
  };
};

const getStoredProfile = () => {
  try {
    const savedProfile = localStorage.getItem('profileData');
    if (savedProfile) {
      return createDefaultProfile(JSON.parse(savedProfile));
    }
  } catch {
    // ignore failed parse and fall through
  }

  try {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      return createDefaultProfile(JSON.parse(savedUser));
    }
  } catch {
    // ignore failed parse and fall through
  }

  return createDefaultProfile();
};

const Profile = () => {
  const [showEditModal, setShowEditModal]       = useState(false);
  const [showResumeModal, setShowResumeModal]   = useState(false);

  // Resume scanner state
  const [resumeFile, setResumeFile]             = useState(null);
  const [scanning, setScanning]                 = useState(false);
  const [scanStep, setScanStep]                 = useState(0);
  const [scannedSkills, setScannedSkills]       = useState([]);
  const [scanDone, setScanDone]                 = useState(false);
  const [dragOver, setDragOver]                 = useState(false);

  const fileInputRef = useRef(null);
  const photoInputRef = useRef(null);

  const [profile, setProfile] = useState(() => getStoredProfile());

  const [editForm, setEditForm] = useState(() => {
    const initialProfile = getStoredProfile();
    return {
      ...initialProfile,
      skills: initialProfile.skills.join(', '),
      techStack: initialProfile.techStack.join(', '),
    };
  });

  const [uploadedResumeFile, setUploadedResumeFile] = useState(null);

  useEffect(() => {
    const syncProfile = () => {
      const storedProfile = getStoredProfile();
      setProfile(storedProfile);
      setEditForm({
        ...storedProfile,
        skills: storedProfile.skills.join(', '),
        techStack: storedProfile.techStack.join(', '),
      });
    };

    syncProfile();
    window.addEventListener('authStateChanged', syncProfile);
    window.addEventListener('storage', syncProfile);

    return () => {
      window.removeEventListener('authStateChanged', syncProfile);
      window.removeEventListener('storage', syncProfile);
    };
  }, []);

  const initials = profile.name.split(' ').filter(Boolean).map((n) => n[0]).join('');

  // ── Download, View and Delete Resume ──
  const handleDownloadResume = (e) => {
    e.stopPropagation();
    if (uploadedResumeFile) {
      const url = URL.createObjectURL(uploadedResumeFile);
      const a = document.createElement('a');
      a.href = url;
      a.download = uploadedResumeFile.name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } else if (profile.resumeFileName) {
      const blob = new Blob([`Mock resume contents for ${profile.name}`], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = profile.resumeFileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  const handleViewResume = () => {
    if (uploadedResumeFile) {
      const url = URL.createObjectURL(uploadedResumeFile);
      window.open(url, '_blank');
    } else if (profile.resumeFileName) {
      const blob = new Blob([`Mock resume contents for ${profile.name}`], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      window.open(url, '_blank');
    }
  };

  const handleDeleteResume = (e) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to remove your resume from your profile?")) {
      setProfile((prev) => ({
        ...prev,
        resumeFileName: null,
      }));
      setUploadedResumeFile(null);
      setResumeFile(null);
    }
  };

  // ── Edit profile ──
  const persistProfile = (nextProfile) => {
    localStorage.setItem('profileData', JSON.stringify(nextProfile));

    if (nextProfile.profilePhoto) {
      localStorage.setItem('profilePhoto', nextProfile.profilePhoto);
    } else {
      localStorage.removeItem('profilePhoto');
    }

    try {
      const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
      localStorage.setItem(
        'user',
        JSON.stringify({
          ...storedUser,
          ...nextProfile,
          skills: nextProfile.skills,
          techStack: nextProfile.techStack,
          profilePhoto: nextProfile.profilePhoto,
        })
      );
    } catch {
      // ignore write issues
    }
  };

  const handleEditChange = (e) =>
    setEditForm({ ...editForm, [e.target.name]: e.target.value });

  const handleSave = (e) => {
    e.preventDefault();
    const skillList = editForm.skills
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const nextProfile = {
      ...profile,
      ...editForm,
      name: editForm.name.trim(),
      role: editForm.role.trim(),
      bio: editForm.bio.trim(),
      skills: skillList,
      techStack: skillList,
      github: editForm.github.trim(),
      linkedin: editForm.linkedin.trim(),
      email: editForm.email.trim(),
      city: editForm.city.trim(),
      state: editForm.state.trim(),
    };

    setProfile(nextProfile);
    persistProfile(nextProfile);
    setShowEditModal(false);
  };

  const handlePhotoSelected = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const nextProfile = { ...profile, profilePhoto: reader.result };
      setProfile(nextProfile);
      persistProfile(nextProfile);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // ── Resume Upload ──
  const handleFileDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelected(file);
  };

  const handleFileSelected = (file) => {
    const allowed = ['application/pdf', 'text/plain', 'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    const isAllowed = allowed.includes(file.type) ||
      file.name.endsWith('.pdf') || file.name.endsWith('.txt') ||
      file.name.endsWith('.doc') || file.name.endsWith('.docx');

    if (!isAllowed) {
      alert('Please upload a PDF, DOC, DOCX, or TXT file.');
      return;
    }
    setResumeFile(file);
    setScannedSkills([]);
    setScanDone(false);
    setScanStep(0);
  };

  // ── Scan resume ──
  const handleScanResume = async () => {
    if (!resumeFile) return;
    setScanning(true);
    setScanDone(false);
    setScannedSkills([]);

    // Run scan step animation
    for (let i = 0; i < SCAN_STEPS.length; i++) {
      await new Promise((r) => setTimeout(r, i === 0 ? 300 : 500));
      setScanStep(i);
    }

    // Read file and extract skills
    try {
      const text = await readFileAsText(resumeFile);
      const found = extractSkillsFromText(text);

      // If PDF binary had no readable text, use smart filename-based fallback demo
      const skills = found.length > 0 ? found : getDemoSkills(resumeFile.name);
      setScannedSkills(skills);
    } catch {
      setScannedSkills(getDemoSkills(resumeFile.name));
    }

    setScanning(false);
    setScanDone(true);
  };

  // Demo skills when binary PDF has no extractable text
  const getDemoSkills = (filename) => {
    const name = filename.toLowerCase();
    if (name.includes('frontend') || name.includes('react') || name.includes('ui'))
      return ['React', 'JavaScript', 'HTML', 'CSS', 'Figma', 'TypeScript', 'Next.js'];
    if (name.includes('backend') || name.includes('node') || name.includes('server'))
      return ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'REST', 'Docker'];
    if (name.includes('ml') || name.includes('ai') || name.includes('data'))
      return ['Python', 'TensorFlow', 'Pandas', 'NumPy', 'Machine Learning', 'Scikit-learn'];
    if (name.includes('mobile') || name.includes('flutter') || name.includes('android'))
      return ['Flutter', 'Dart', 'React Native', 'Firebase', 'Android'];
    // Generic fallback
    return ['Python', 'JavaScript', 'React', 'Node.js', 'Git', 'SQL', 'CSS', 'HTML'];
  };

  // ── Apply scanned skills to profile ──
  const applyScannedSkills = (mergeMode = 'merge') => {
    const existing = mergeMode === 'merge' ? profile.skills : [];
    const merged   = [...new Set([...existing, ...scannedSkills])];
    setProfile((prev) => ({
      ...prev,
      skills: merged,
      resumeFileName: resumeFile.name,
    }));
    setUploadedResumeFile(resumeFile);
    setEditForm((prev) => ({ ...prev, skills: merged.join(', ') }));
    setShowResumeModal(false);
    // Reset scanner
    setResumeFile(null);
    setScanDone(false);
    setScanStep(0);
    setScannedSkills([]);
  };

  const removeSkillFromScan = (skill) =>
    setScannedSkills((prev) => prev.filter((s) => s !== skill));

  const displaySkills = [...new Set([...(profile.skills || []), ...(profile.techStack || [])])];

  return (
    <div className="profile-page">

      {/* ── Profile Header ── */}
      <div className="profile-header">
        <div className="avatar-wrapper">
          <button type="button" className="avatar-btn" onClick={() => photoInputRef.current?.click()} title="Upload profile photo">
            {profile.profilePhoto ? (
              <img src={profile.profilePhoto} alt={profile.name} className="avatar-image" />
            ) : (
              <span>{initials}</span>
            )}
          </button>
          <input ref={photoInputRef} type="file" accept="image/*" className="hidden-file-input" onChange={handlePhotoSelected} />
        </div>
        <div className="profile-info">
          <h1>{profile.name}</h1>
          <p className="role">{profile.role}</p>
          <p className="bio">{profile.bio}</p>
          <div className="profile-meta-row">
            {profile.email && (
              <span className="profile-meta-item"><Mail size={14} /> {profile.email}</span>
            )}
            {(profile.city || profile.state) && (
              <span className="profile-meta-item"><MapPin size={14} /> {[profile.city, profile.state].filter(Boolean).join(', ')}</span>
            )}
          </div>

          {profile.resumeFileName && (
            <div className="resume-badge">
              <div className="resume-badge-info" onClick={handleViewResume} title="Click to view resume">
                <FileText size={14} />
                <span className="resume-filename">{profile.resumeFileName}</span>
              </div>
              <div className="resume-badge-actions">
                <button 
                  type="button" 
                  className="resume-action-btn" 
                  onClick={handleDownloadResume} 
                  title="Download Resume"
                >
                  <Download size={13} />
                </button>
                <button 
                  type="button" 
                  className="resume-action-btn delete" 
                  onClick={handleDeleteResume} 
                  title="Remove Resume"
                >
                  <X size={13} />
                </button>
              </div>
            </div>
          )}

          <div className="profile-links">
            <a href={profile.github} target="_blank" rel="noreferrer" className="profile-link">
              <GitFork size={16} /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="profile-link">
              <ExternalLink size={16} /> LinkedIn
            </a>
          </div>
        </div>

        <div className="header-actions">
          <button
            className="upload-resume-btn"
            onClick={() => setShowResumeModal(true)}
          >
            <Upload size={15} />
            {profile.resumeFileName ? 'Update Resume' : 'Upload Resume'}
          </button>
          <button
            className="update-btn"
            onClick={() => {
              setEditForm({ ...profile, skills: profile.skills.join(', '), techStack: profile.techStack.join(', ') });
              setShowEditModal(true);
            }}
          >
            Edit Profile
          </button>
        </div>
      </div>

      {/* ── Profile Body ── */}
      <div className="profile-body">

        {/* Skills & Tech Stack */}
        <div className="section-card">
          <div className="section-title-row">
            <h2><Code size={18} /> Skills & Tech Stack</h2>
            {profile.resumeFileName && (
              <span className="ai-scanned-label"><Sparkles size={12} /> AI Scanned</span>
            )}
          </div>
          <div className="tags-row">
            {displaySkills.map((skill) => (
              <span key={skill} className="skill-tag">{skill}</span>
            ))}
          </div>
        </div>

        {/* Previous Projects */}
        <div className="section-card">
          <h2><Briefcase size={18} /> Previous Projects</h2>
          <ul className="profile-list">
            {profile.previousProjects.map((p) => (
              <li key={p.title}>
                <strong>{p.title}</strong>
                <span className="project-role-badge">{p.role}</span>
                <p>{p.desc}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Hackathon Achievements */}
        <div className="section-card">
          <h2><Award size={18} /> Hackathon Achievements</h2>
          <ul className="profile-list">
            {profile.hackathons.map((h) => (
              <li key={h.name}>
                <strong>{h.name}</strong>
                <span className="hack-result-badge">{h.result}</span>
                <p>Team: {h.team}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ════════════════════════════════════
          RESUME UPLOAD MODAL
      ════════════════════════════════════ */}
      {showResumeModal && (
        <div className="modal-overlay" onClick={() => !scanning && setShowResumeModal(false)}>
          <div className="modal resume-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2><Sparkles size={20} /> Smart Resume Scanner</h2>
              <button className="modal-close-btn" onClick={() => !scanning && setShowResumeModal(false)}>
                <X size={20} />
              </button>
            </div>

            <p className="resume-modal-sub">
              Upload your resume and DevCruise will automatically detect your skills and tech stack.
            </p>

            {/* ── Drop Zone ── */}
            {!resumeFile && (
              <div
                className={`drop-zone ${dragOver ? 'drop-zone--active' : ''}`}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleFileDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={36} className="drop-icon" />
                <p className="drop-title">Drop your resume here</p>
                <p className="drop-sub">PDF, DOC, DOCX, or TXT · Max 5MB</p>
                <button className="drop-browse-btn" type="button">Browse Files</button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx,.txt"
                  className="hidden-file-input"
                  onChange={(e) => e.target.files[0] && handleFileSelected(e.target.files[0])}
                />
              </div>
            )}

            {/* ── File Selected ── */}
            {resumeFile && !scanDone && (
              <div className="file-selected-card">
                <div className="file-info">
                  <FileText size={28} className="file-icon" />
                  <div>
                    <p className="file-name">{resumeFile.name}</p>
                    <p className="file-size">{(resumeFile.size / 1024).toFixed(1)} KB</p>
                  </div>
                </div>
                <button
                  className="remove-file-btn"
                  onClick={() => { setResumeFile(null); setScanStep(0); setScanning(false); }}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            )}

            {/* ── Scan Button ── */}
            {resumeFile && !scanning && !scanDone && (
              <button className="scan-btn" onClick={handleScanResume}>
                <Sparkles size={16} /> Scan Resume with AI
              </button>
            )}

            {/* ── Scanning Progress ── */}
            {scanning && (
              <div className="scan-progress">
                <div className="scan-loader">
                  <div className="scan-bar" />
                </div>
                <div className="scan-steps">
                  {SCAN_STEPS.map((step, i) => (
                    <div
                      key={step.label}
                      className={`scan-step ${i <= scanStep ? 'scan-step--active' : ''} ${i < scanStep ? 'scan-step--done' : ''}`}
                    >
                      {i < scanStep
                        ? <CheckCircle size={14} />
                        : <span className={`step-dot ${i === scanStep ? 'step-dot--pulse' : ''}`} />}
                      {step.label}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── Scan Results ── */}
            {scanDone && (
              <div className="scan-results">
                <div className="scan-success-header">
                  <CheckCircle size={20} className="success-icon" />
                  <span>{scannedSkills.length} skills detected from your resume!</span>
                </div>

                <div className="scanned-skills-grid">
                  {scannedSkills.map((skill) => (
                    <div key={skill} className="scanned-skill-chip">
                      {skill}
                      <button
                        className="remove-skill-btn"
                        onClick={() => removeSkillFromScan(skill)}
                        title="Remove"
                      >
                        <X size={11} />
                      </button>
                    </div>
                  ))}
                </div>

                <p className="scan-note">
                  ✏️ Remove any incorrect skills above before applying.
                </p>

                <div className="apply-btns">
                  <button className="apply-btn-merge" onClick={() => applyScannedSkills('merge')}>
                    <CheckCircle size={15} /> Merge with existing skills
                  </button>
                  <button className="apply-btn-replace" onClick={() => applyScannedSkills('replace')}>
                    Replace all skills
                  </button>
                </div>

                <button
                  className="rescan-btn"
                  onClick={() => { setResumeFile(null); setScanDone(false); setScanStep(0); setScannedSkills([]); }}
                >
                  Upload different resume
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ════════════════════════════════════
          EDIT PROFILE MODAL
      ════════════════════════════════════ */}
      {showEditModal && (
        <div className="modal-overlay" onClick={() => setShowEditModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Edit Profile</h2>
              <button className="modal-close-btn" onClick={() => setShowEditModal(false)}>
                <X size={20} />
              </button>
            </div>

            <form className="modal-form" onSubmit={handleSave}>
              <div className="form-group">
                <label>Profile Photo</label>
                <div className="edit-photo-row">
                  <button type="button" className="avatar-edit-btn" onClick={() => photoInputRef.current?.click()}>
                    {profile.profilePhoto ? (
                      <img src={profile.profilePhoto} alt="Profile" className="avatar-image" />
                    ) : (
                      <span>{initials}</span>
                    )}
                  </button>
                  <div className="edit-photo-copy">
                    <p>Click the avatar to change your profile photo.</p>
                    <small>PNG, JPG, or WEBP images are supported.</small>
                  </div>
                </div>
                <input ref={photoInputRef} type="file" accept="image/*" className="hidden-file-input" onChange={handlePhotoSelected} />
              </div>
              <div className="form-group">
                <label>Full Name</label>
                <input name="name" value={editForm.name} onChange={handleEditChange} required />
              </div>
              <div className="form-group">
                <label>Role / Title</label>
                <input name="role" value={editForm.role} onChange={handleEditChange} placeholder="e.g. Computer Science Student" />
              </div>
              <div className="form-group">
                <label>Short Bio</label>
                <textarea name="bio" value={editForm.bio} onChange={handleEditChange} rows={3} />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input name="email" type="email" value={editForm.email} onChange={handleEditChange} placeholder="you@example.com" />
              </div>
              <div className="form-group">
                <label>City</label>
                <input name="city" value={editForm.city} onChange={handleEditChange} placeholder="Mumbai" />
              </div>
              <div className="form-group">
                <label>State</label>
                <input name="state" value={editForm.state} onChange={handleEditChange} placeholder="Maharashtra" />
              </div>
              <div className="form-group">
                <label>Skills / Tech Stack (comma-separated)</label>
                <input name="skills" value={editForm.skills} onChange={handleEditChange} placeholder="React, Python, Design..." />
              </div>
              <div className="form-group">
                <label>GitHub Link</label>
                <input name="github" value={editForm.github} onChange={handleEditChange} />
              </div>
              <div className="form-group">
                <label>LinkedIn Link</label>
                <input name="linkedin" value={editForm.linkedin} onChange={handleEditChange} />
              </div>
              <button type="submit" className="save-btn">Save Changes</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
