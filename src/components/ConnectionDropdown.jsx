import React from 'react';
import { Check, X, User } from 'lucide-react';
import './ConnectionDropdown.css';

const ConnectionDropdown = ({ requests, onAccept, onReject }) => {
  const pendingRequests = requests.filter((r) => r.status === 'pending');

  return (
    <div className="conn-dropdown">
      <div className="dropdown-header">
        <h3>Connection Requests</h3>
        <span className="badge-count">{pendingRequests.length} pending</span>
      </div>

      <div className="dropdown-body">
        {requests.length === 0 ? (
          <div className="empty-state">
            <User size={36} className="empty-icon" />
            <p>No connection requests</p>
          </div>
        ) : (
          requests.map((req) => (
            <div key={req.id} className={`conn-card ${req.status !== 'pending' ? 'conn-card--resolved' : ''}`}>
              {/* Avatar + Info */}
              <div className="conn-top">
                <div className="conn-avatar">{req.initials}</div>
                <div className="conn-info">
                  <p className="conn-name">{req.name}</p>
                  <p className="conn-college">{req.college}</p>
                  <p className="conn-mutual">{req.mutualConnections} mutual connections</p>
                </div>
              </div>

              {/* Skills */}
              <div className="conn-skills">
                {req.skills.map((s) => (
                  <span key={s} className="skill-pill">{s}</span>
                ))}
              </div>

              {/* Actions */}
              {req.status === 'pending' && (
                <div className="conn-actions">
                  <button className="btn-accept" onClick={() => onAccept(req.id)}>
                    <Check size={14} /> Accept
                  </button>
                  <button className="btn-reject" onClick={() => onReject(req.id)}>
                    <X size={14} /> Reject
                  </button>
                  <button className="btn-profile">View Profile</button>
                </div>
              )}

              {req.status === 'accepted' && (
                <div className="status-badge status-accepted">✓ Connected</div>
              )}
              {req.status === 'rejected' && (
                <div className="status-badge status-rejected">✗ Rejected</div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ConnectionDropdown;
