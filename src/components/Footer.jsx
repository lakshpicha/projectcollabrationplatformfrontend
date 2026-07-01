import React from 'react';
import { Link } from 'react-router-dom';
import { GitFork, X, ExternalLink, Rocket } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <div className="footer-logo">
            <Rocket size={20} />
            <span>DevCruise</span>
          </div>
          <p className="footer-tagline">
            Connect. Collaborate. Build Together.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/hackathons">Hackathons</Link></li>
            <li><Link to="/find-team">Find Team</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* Account */}
        <div className="footer-section">
          <h4>Account</h4>
          <ul>
            <li><Link to="/auth">Login</Link></li>
            <li><Link to="/auth">Sign Up</Link></li>
            <li><Link to="/profile">Profile</Link></li>
          </ul>
        </div>

        {/* Social */}
        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <a href="https://github.com" target="_blank" rel="noreferrer" title="GitHub">
              <GitFork size={22} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" title="Twitter / X">
              <X size={22} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" title="LinkedIn">
              <ExternalLink size={22} />
            </a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 DevCruise. All rights reserved. Built for student developers.</p>
      </div>
    </footer>
  );
};

export default Footer;
