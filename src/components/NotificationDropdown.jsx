import React from 'react';
import { Bell, Users, Check, Briefcase, Zap, X } from 'lucide-react';
import './NotificationDropdown.css';

const typeConfig = {
  connection_request: { icon: <Users size={15} />, color: '#5a4fcf' },
  request_accepted:  { icon: <Check size={15} />, color: '#16a34a' },
  project_invitation:{ icon: <Briefcase size={15} />, color: '#0ea5e9' },
  invitation_accepted:{ icon: <Check size={15} />, color: '#16a34a' },
  invitation_rejected:{ icon: <X size={15} />, color: '#dc2626' },
  team_update:       { icon: <Zap size={15} />, color: '#d97706' },
  project_update:    { icon: <Briefcase size={15} />, color: '#0ea5e9' },
};

const NotificationDropdown = ({ notifications, onMarkRead, onRemove, onClearAll }) => {
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="notif-dropdown">
      {/* Header */}
      <div className="notif-header">
        <div className="notif-header-left">
          <h3>Notifications</h3>
          {unreadCount > 0 && (
            <span className="unread-pill">{unreadCount} unread</span>
          )}
        </div>
        {notifications.length > 0 && (
          <button className="clear-all-btn" onClick={onClearAll}>
            Clear all
          </button>
        )}
      </div>

      {/* List */}
      <div className="notif-body">
        {notifications.length === 0 ? (
          <div className="empty-state">
            <Bell size={36} className="empty-icon" />
            <p>You're all caught up!</p>
          </div>
        ) : (
          notifications.map((notif) => {
            const cfg = typeConfig[notif.type] || typeConfig.team_update;
            return (
              <div
                key={notif.id}
                className={`notif-item ${notif.read ? 'notif-read' : 'notif-unread'}`}
                onClick={() => !notif.read && onMarkRead(notif.id)}
              >
                {/* Type icon */}
                <div className="notif-icon-wrap" style={{ color: cfg.color, borderColor: cfg.color + '40' }}>
                  {cfg.icon}
                </div>

                {/* Message */}
                <div className="notif-content">
                  <p className="notif-message">{notif.message}</p>
                  <span className="notif-time">{notif.timestamp}</span>
                </div>

                {/* Unread dot + remove */}
                <div className="notif-right">
                  {!notif.read && <span className="unread-dot" />}
                  <button
                    className="notif-remove-btn"
                    onClick={(e) => { e.stopPropagation(); onRemove(notif.id); }}
                    title="Dismiss"
                  >
                    <X size={13} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default NotificationDropdown;
