import React, { useState } from 'react';
import { Search, Calendar, MapPin, Trophy } from 'lucide-react';
import { mockHackathons } from '../assets/mockData';
import './Hackathons.css';

const Hackathons = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredHackathons = mockHackathons.filter(
    (h) =>
      h.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      h.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="hackathons-page">
      <div className="page-header">
        <h1>Upcoming <span className="accent">Hackathons</span></h1>
        <p>Compete, learn, and win big in the latest hackathons.</p>
      </div>

      {/* Search */}
      <div className="search-wrapper">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search by event name or category..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Grid */}
      <div className="hackathons-grid">
        {filteredHackathons.map((hack) => (
          <div key={hack.id} className="hack-card">
            <div className="hack-card-top">
              <h3 className="hack-title">{hack.name}</h3>
              <span className="category-tag">{hack.category}</span>
            </div>

            <div className="hack-details">
              <div className="detail-item">
                <Calendar size={16} />
                <span>{hack.date}</span>
              </div>
              <div className="detail-item">
                <MapPin size={16} />
                <span>{hack.mode}</span>
              </div>
              <div className="detail-item">
                <Trophy size={16} />
                <span className="prize-text">{hack.prizePool}</span>
              </div>
            </div>

            <button className="register-btn">Register Now</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hackathons;
