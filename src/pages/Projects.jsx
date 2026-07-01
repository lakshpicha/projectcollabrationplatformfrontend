import React, { useState } from 'react';
import { Search, Plus, X } from 'lucide-react';
import { mockProjects } from '../assets/mockData';
import './Projects.css';

const Projects = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [projects, setProjects] = useState(mockProjects);
  const [showModal, setShowModal] = useState(false);

  // Form state
  const [form, setForm] = useState({
    title: '',
    description: '',
    skillsRequired: '',
    teamSize: '',
    githubLink: '',
    domain: '',
  });

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddProject = (e) => {
    e.preventDefault();
    const newProject = {
      id: Date.now(),
      title: form.title,
      description: form.description,
      domain: form.domain || 'General',
      techStack: form.skillsRequired.split(',').map((s) => s.trim()).filter(Boolean),
      teamSize: Number(form.teamSize) || 3,
      membersNeeded: Number(form.teamSize) || 3,
      author: 'You',
    };
    setProjects([newProject, ...projects]);
    setForm({ title: '', description: '', skillsRequired: '', teamSize: '', githubLink: '', domain: '' });
    setShowModal(false);
  };

  const filteredProjects = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.domain.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="projects-page">
      <div className="page-header">
        <h1>Explore <span className="accent">Projects</span></h1>
        <p>Find your next big idea or join an existing team to build something amazing.</p>
      </div>

      {/* Search */}
      <div className="controls-row">
        <div className="search-wrapper">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by project name or domain..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {/* Projects Grid */}
      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="card-top">
              <h3 className="project-title">{project.title}</h3>
              <span className="domain-tag">{project.domain}</span>
            </div>
            <p className="project-desc">{project.description}</p>
            <div className="tech-tags">
              {project.techStack.map((tech) => (
                <span key={tech} className="tech-tag">{tech}</span>
              ))}
            </div>
            <div className="card-footer">
              <div className="team-info">
                <div>Team Size: {project.teamSize}</div>
                <div className="needed">Spots open: {project.membersNeeded}</div>
              </div>
              <button className="apply-btn">Apply</button>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Add Button */}
      <button className="float-btn" title="Add Project" onClick={() => setShowModal(true)}>
        <Plus size={24} />
      </button>

      {/* Add Project Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New Project</h2>
              <button className="modal-close-btn" onClick={() => setShowModal(false)}>
                <X size={22} />
              </button>
            </div>

            <form className="modal-form" onSubmit={handleAddProject}>
              <div className="form-group">
                <label>Project Name *</label>
                <input
                  name="title"
                  value={form.title}
                  onChange={handleFormChange}
                  placeholder="e.g. AI Study Assistant"
                  required
                />
              </div>
              <div className="form-group">
                <label>Description *</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleFormChange}
                  placeholder="What is your project about?"
                  required
                />
              </div>
              <div className="form-group">
                <label>Domain</label>
                <input
                  name="domain"
                  value={form.domain}
                  onChange={handleFormChange}
                  placeholder="e.g. AI, Blockchain, Web Dev"
                />
              </div>
              <div className="form-group">
                <label>Skills Required (comma-separated)</label>
                <input
                  name="skillsRequired"
                  value={form.skillsRequired}
                  onChange={handleFormChange}
                  placeholder="e.g. React, Node.js, Python"
                />
              </div>
              <div className="form-group">
                <label>Team Size Needed</label>
                <input
                  name="teamSize"
                  type="number"
                  min="1"
                  value={form.teamSize}
                  onChange={handleFormChange}
                  placeholder="e.g. 4"
                />
              </div>
              <div className="form-group">
                <label>GitHub Link</label>
                <input
                  name="githubLink"
                  value={form.githubLink}
                  onChange={handleFormChange}
                  placeholder="https://github.com/..."
                />
              </div>
              <button type="submit" className="modal-submit-btn">Add Project</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
