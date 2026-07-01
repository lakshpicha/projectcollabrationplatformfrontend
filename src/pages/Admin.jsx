import React from 'react';
import { Users, Code, Trophy, Activity } from 'lucide-react';
import './Admin.css';

const Admin = () => {
  return (
    <div className="admin-page">
      <h1 className="admin-title">Admin Dashboard</h1>

      {/* Stat Cards */}
      <div className="stats-row">
        <div className="stat-card">
          <Users size={28} color="#5a4fcf" />
          <div>
            <p className="stat-label">Total Users</p>
            <p className="stat-number">1,245</p>
          </div>
        </div>
        <div className="stat-card">
          <Code size={28} color="#5a4fcf" />
          <div>
            <p className="stat-label">Projects</p>
            <p className="stat-number">342</p>
          </div>
        </div>
        <div className="stat-card">
          <Trophy size={28} color="#5a4fcf" />
          <div>
            <p className="stat-label">Hackathons</p>
            <p className="stat-number">12</p>
          </div>
        </div>
        <div className="stat-card">
          <Activity size={28} color="#5a4fcf" />
          <div>
            <p className="stat-label">Active Teams</p>
            <p className="stat-number">89</p>
          </div>
        </div>
      </div>

      {/* Projects Table */}
      <div className="table-section">
        <h2>Pending Project Approvals</h2>
        <div className="table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Project Name</th>
                <th>Author</th>
                <th>Domain</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>AI Study Assistant</td>
                <td>Alice Smith</td>
                <td>Artificial Intelligence</td>
                <td>
                  <button className="approve-btn">Approve</button>
                  <button className="reject-btn">Reject</button>
                </td>
              </tr>
              <tr>
                <td>CryptoVote</td>
                <td>Charlie Davis</td>
                <td>Blockchain</td>
                <td>
                  <button className="approve-btn">Approve</button>
                  <button className="reject-btn">Reject</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Admin;
