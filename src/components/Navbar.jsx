import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Rocket, UserCircle, Bell, Users, Mail } from 'lucide-react';

import ConnectionDropdown from './ConnectionDropdown';
import InvitationDropdown from './InvitationDropdown';
import NotificationDropdown from './NotificationDropdown';

import {
  mockConnectionRequests,
  mockSentInvitations,
  mockReceivedInvitations,
  mockNotifications,
} from '../assets/mockData';

import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const navRef = useRef(null);

  // ── Mobile menu ──
  const [isOpen, setIsOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(() =>
    Boolean(localStorage.getItem('token') || localStorage.getItem('authSession'))
  );

  // ── Which dropdown is open (null | 'connections' | 'invitations' | 'notifications') ──
  const [activeDropdown, setActiveDropdown] = useState(null);

  // ── State for networking data ──
  const [connRequests,     setConnRequests]     = useState(mockConnectionRequests);
  const [sentInvitations,  setSentInvitations]  = useState(mockSentInvitations);
  const [recvInvitations,  setRecvInvitations]  = useState(mockReceivedInvitations);
  const [notifications,    setNotifications]    = useState(mockNotifications);

  // ── Derived badge counts ──
  const connBadge  = connRequests.filter((r) => r.status === 'pending').length;
  const invBadge   = recvInvitations.filter((i) => i.status === 'pending').length;
  const notifBadge = notifications.filter((n) => !n.read).length;

  const navLinks = [
    { name: 'Home',       path: '/' },
    { name: 'About',      path: '/about' },
    { name: 'Projects',   path: '/projects' },
    { name: 'Hackathons', path: '/hackathons' },
    { name: 'Find Team',  path: '/find-team' },
  ];

  const isActive = (path) => location.pathname === path;

  useEffect(() => {
    const syncAuthState = () => {
      setIsAuthenticated(Boolean(localStorage.getItem('token') || localStorage.getItem('authSession')));
    };

    syncAuthState();
    window.addEventListener('authStateChanged', syncAuthState);
    window.addEventListener('storage', syncAuthState);

    return () => {
      window.removeEventListener('authStateChanged', syncAuthState);
      window.removeEventListener('storage', syncAuthState);
    };
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Toggle dropdown
  const toggleDropdown = (name) =>
    setActiveDropdown((prev) => (prev === name ? null : name));

  // ── Connection handlers ──
  const handleAcceptConn = (id) =>
    setConnRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'accepted' } : r))
    );

  const handleRejectConn = (id) =>
    setConnRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'rejected' } : r))
    );

  // ── Invitation handlers ──
  const handleDeleteSent = (id) =>
    setSentInvitations((prev) => prev.filter((i) => i.id !== id));

  const handleAcceptRecv = (id) =>
    setRecvInvitations((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: 'accepted' } : i))
    );

  const handleRejectRecv = (id) =>
    setRecvInvitations((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: 'rejected' } : i))
    );

  // ── Notification handlers ──
  const handleMarkRead   = (id) =>
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );

  const handleRemoveNotif = (id) =>
    setNotifications((prev) => prev.filter((n) => n.id !== id));

  const handleClearAll = () => setNotifications([]);

  const handleAuthAction = (e) => {
    if (!isAuthenticated) return;

    e.preventDefault();
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('authSession');
    setIsAuthenticated(false);
    window.dispatchEvent(new Event('authStateChanged'));
    navigate('/');
  };

  return (
    <nav className="navbar" ref={navRef}>
      <div className="nav-container">

        {/* ── Logo ── */}
        <Link to="/" className="nav-logo">
          <Rocket size={20} />
          DevCruise
        </Link>

        {/* ── Center links ── */}
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link to={link.path} className={isActive(link.path) ? 'active' : ''}>
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* ── Right icons ── */}
        <div className="nav-right">

          {/* Connection Requests */}
          <div className="nav-icon-wrap">
            <button
              className={`nav-icon-btn ${activeDropdown === 'connections' ? 'icon-active' : ''}`}
              onClick={() => toggleDropdown('connections')}
              title="Connection Requests"
            >
              <Users size={20} />
              {connBadge > 0 && <span className="nav-badge">{connBadge}</span>}
            </button>
            {activeDropdown === 'connections' && (
              <ConnectionDropdown
                requests={connRequests}
                onAccept={handleAcceptConn}
                onReject={handleRejectConn}
              />
            )}
          </div>

          {/* Project Invitations */}
          <div className="nav-icon-wrap">
            <button
              className={`nav-icon-btn ${activeDropdown === 'invitations' ? 'icon-active' : ''}`}
              onClick={() => toggleDropdown('invitations')}
              title="Project Invitations"
            >
              <Mail size={20} />
              {invBadge > 0 && <span className="nav-badge nav-badge--blue">{invBadge}</span>}
            </button>
            {activeDropdown === 'invitations' && (
              <InvitationDropdown
                sentInvitations={sentInvitations}
                receivedInvitations={recvInvitations}
                onDeleteSent={handleDeleteSent}
                onAcceptReceived={handleAcceptRecv}
                onRejectReceived={handleRejectRecv}
              />
            )}
          </div>

          {/* Notifications */}
          <div className="nav-icon-wrap">
            <button
              className={`nav-icon-btn ${activeDropdown === 'notifications' ? 'icon-active' : ''}`}
              onClick={() => toggleDropdown('notifications')}
              title="Notifications"
            >
              <Bell size={20} />
              {notifBadge > 0 && (
                <span className="nav-badge nav-badge--yellow nav-badge--pulse">{notifBadge}</span>
              )}
            </button>
            {activeDropdown === 'notifications' && (
              <NotificationDropdown
                notifications={notifications}
                onMarkRead={handleMarkRead}
                onRemove={handleRemoveNotif}
                onClearAll={handleClearAll}
              />
            )}
          </div>

          {/* Divider */}
          <span className="nav-divider" />

          {/* Profile */}
          <Link to="/profile" className="nav-icon-btn" title="My Profile">
            <UserCircle size={22} />
          </Link>

          {/* Auth */}
          {isAuthenticated ? (
            <Link to="/" className="login-btn" onClick={handleAuthAction}>
              Logout
            </Link>
          ) : (
            <Link to="/auth" className="login-btn">Login</Link>
          )}
        </div>

        {/* ── Hamburger ── */}
        <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* ── Mobile Menu ── */}
      {isOpen && (
        <div className="mobile-menu">
          <ul className="mobile-nav-links">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link to={link.path} onClick={() => setIsOpen(false)}>
                  {link.name}
                </Link>
              </li>
            ))}
            <li><Link to="/profile" onClick={() => setIsOpen(false)}>Profile</Link></li>
            <li>
              {isAuthenticated ? (
                <Link
                  to="/"
                  className="mobile-login-btn"
                  onClick={(e) => {
                    handleAuthAction(e);
                    setIsOpen(false);
                  }}
                >
                  Logout
                </Link>
              ) : (
                <Link to="/auth" className="mobile-login-btn" onClick={() => setIsOpen(false)}>
                  Login / Signup
                </Link>
              )}
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
