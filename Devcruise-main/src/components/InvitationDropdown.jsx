import React, { useState } from 'react';
import { Trash2, Check, X, Search } from 'lucide-react';
import './InvitationDropdown.css';

const InvitationDropdown = ({
  sentInvitations,
  receivedInvitations,
  onDeleteSent,
  onAcceptReceived,
  onRejectReceived,
}) => {
  const [activeTab, setActiveTab] = useState('received');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSent = sentInvitations.filter(
    (inv) =>
      inv.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inv.receiverName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredReceived = receivedInvitations.filter(
    (inv) =>
      inv.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inv.senderName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const statusColors = {
    pending: 'status-pending',
    accepted: 'status-accepted',
    rejected: 'status-rejected',
  };

  return (
    <div className="inv-dropdown">
      {/* Header */}
      <div className="dropdown-header">
        <h3>Invitations</h3>
        <span className="badge-count">
          {receivedInvitations.filter((i) => i.status === 'pending').length} new
        </span>
      </div>

      {/* Tabs */}
      <div className="inv-tabs">
        <button
          className={`inv-tab ${activeTab === 'received' ? 'active' : ''}`}
          onClick={() => setActiveTab('received')}
        >
          Received
          {receivedInvitations.filter((i) => i.status === 'pending').length > 0 && (
            <span className="tab-dot" />
          )}
        </button>
        <button
          className={`inv-tab ${activeTab === 'sent' ? 'active' : ''}`}
          onClick={() => setActiveTab('sent')}
        >
          Sent
        </button>
      </div>

      {/* Search */}
      <div className="inv-search">
        <Search size={14} className="inv-search-icon" />
        <input
          type="text"
          placeholder="Search invitations..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="inv-search-input"
        />
      </div>

      {/* Body */}
      <div className="dropdown-body">
        {/* ===== RECEIVED TAB ===== */}
        {activeTab === 'received' && (
          <>
            {filteredReceived.length === 0 ? (
              <div className="empty-state">
                <p>No received invitations</p>
              </div>
            ) : (
              filteredReceived.map((inv) => (
                <div key={inv.id} className="inv-card">
                  <div className="inv-card-top">
                    <div className="inv-avatar">{inv.senderInitials}</div>
                    <div className="inv-meta">
                      <p className="inv-sender">{inv.senderName}</p>
                      <p className="inv-project">📁 {inv.projectName}</p>
                      <p className="inv-time">{inv.receivedAt}</p>
                    </div>
                    <span className={`inv-status ${statusColors[inv.status]}`}>
                      {inv.status}
                    </span>
                  </div>

                  <div className="inv-role-row">
                    <span className="inv-role-label">Role:</span>
                    <span className="inv-role">{inv.role}</span>
                  </div>

                  <div className="inv-tech">
                    {inv.techStack.map((t) => (
                      <span key={t} className="tech-pill">{t}</span>
                    ))}
                  </div>

                  {inv.status === 'pending' && (
                    <div className="inv-actions">
                      <button className="btn-accept" onClick={() => onAcceptReceived(inv.id)}>
                        <Check size={13} /> Accept
                      </button>
                      <button className="btn-reject" onClick={() => onRejectReceived(inv.id)}>
                        <X size={13} /> Reject
                      </button>
                      <button className="btn-view">View Project</button>
                    </div>
                  )}
                  {inv.status !== 'pending' && (
                    <div className={`resolved-label ${statusColors[inv.status]}`}>
                      {inv.status === 'accepted' ? '✓ Accepted' : '✗ Rejected'}
                    </div>
                  )}
                </div>
              ))
            )}
          </>
        )}

        {/* ===== SENT TAB ===== */}
        {activeTab === 'sent' && (
          <>
            {filteredSent.length === 0 ? (
              <div className="empty-state">
                <p>No sent invitations</p>
              </div>
            ) : (
              filteredSent.map((inv) => (
                <div key={inv.id} className="inv-card">
                  <div className="inv-card-top">
                    <div className="inv-avatar">{inv.receiverInitials}</div>
                    <div className="inv-meta">
                      <p className="inv-sender">{inv.receiverName}</p>
                      <p className="inv-project">📁 {inv.projectName}</p>
                      <p className="inv-time">{inv.sentAt}</p>
                    </div>
                    <span className={`inv-status ${statusColors[inv.status]}`}>
                      {inv.status}
                    </span>
                  </div>

                  <div className="inv-role-row">
                    <span className="inv-role-label">Role:</span>
                    <span className="inv-role">{inv.role}</span>
                  </div>

                  {inv.status === 'pending' && (
                    <button className="btn-delete" onClick={() => onDeleteSent(inv.id)}>
                      <Trash2 size={13} /> Cancel Invitation
                    </button>
                  )}
                </div>
              ))
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default InvitationDropdown;
