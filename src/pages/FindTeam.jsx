import React, { useState } from 'react';
import { Search, UserPlus } from 'lucide-react';
import { mockTeamMembers } from '../assets/mockData';
import './FindTeam.css';

// Get all unique regions from data
const allRegions = ['All', ...new Set(mockTeamMembers.map((m) => m.region))];

const FindTeam = () => {
  const [searchSkill, setSearchSkill] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');

  const filtered = mockTeamMembers.filter((member) => {
    const skillMatch =
      searchSkill === '' ||
      member.skills.some((s) => s.toLowerCase().includes(searchSkill.toLowerCase()));

    const regionMatch =
      selectedRegion === 'All' || member.region === selectedRegion;

    return skillMatch && regionMatch;
  });

  return (
    <div className="find-team-page">
      <div className="page-header">
        <h1>Find <span className="accent">Team Members</span></h1>
        <p>Search for talented students by skill or region and build your dream team.</p>
      </div>

      {/* Search + Filter inline */}
      <div className="filters-row">
        <div className="search-wrapper">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by skill (e.g. React, Python)..."
            value={searchSkill}
            onChange={(e) => setSearchSkill(e.target.value)}
            className="search-input"
          />
        </div>
        <select
          className="region-select"
          value={selectedRegion}
          onChange={(e) => setSelectedRegion(e.target.value)}
        >
          {allRegions.map((region) => (
            <option key={region} value={region}>
              {region}
            </option>
          ))}
        </select>
      </div>

      {/* Results count */}
      <p className="results-count">{filtered.length} member{filtered.length !== 1 ? 's' : ''} found</p>

      {/* Team Members Grid */}
      <div className="members-grid">
        {filtered.length === 0 ? (
          <p className="no-results">No members match your search. Try different filters.</p>
        ) : (
          filtered.map((member) => (
            <div key={member.id} className="member-card">
              {/* Top row: avatar + name + region side by side */}
              <div className="card-top-row">
                <div className="member-avatar">
                  {member.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div className="member-identity">
                  <h3 className="member-name">{member.name}</h3>
                  <p className="member-region">📍 {member.region}</p>
                </div>
              </div>

              {/* Bottom: bio, skills, connect button */}
              <div className="card-body">
                <p className="member-bio">{member.bio}</p>
                <div className="member-skills">
                  {member.skills.map((skill) => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                </div>
                <button className="connect-btn">
                  <UserPlus size={16} /> Connect
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default FindTeam;
