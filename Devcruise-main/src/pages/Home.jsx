import React from 'react';
import { Link } from 'react-router-dom';
import { Code, Users, Trophy, ArrowRight } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Connect. <span className="hero-accent">Collaborate.</span> Build Together.
          </h1>
          <p className="hero-subtitle">
            DevCruise is the ultimate platform for student developers to team up,
            build real-world projects, and conquer hackathons.
          </p>
          <div className="hero-buttons">
            <Link to="/auth" className="btn-primary">
              Get Started <ArrowRight size={18} />
            </Link>
            <Link to="/projects" className="btn-secondary">
              Explore Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="features-section">
        <h2 className="features-heading">What can you do on DevCruise?</h2>
        <div className="features-grid">

          <Link to="/projects" className="feature-card">
            <div className="feature-icon">
              <Code size={32} color="#5a4fcf" />
            </div>
            <h3>Join Projects</h3>
            <p>Find exciting projects needing your skills and collaborate with talented peers.</p>
            <span className="feature-link">Explore <ArrowRight size={15} /></span>
          </Link>

          <Link to="/find-team" className="feature-card">
            <div className="feature-icon">
              <Users size={32} color="#5a4fcf" />
            </div>
            <h3>Find Team Members</h3>
            <p>Got an idea? Recruit skilled developers and designers for your next big thing.</p>
            <span className="feature-link">Explore <ArrowRight size={15} /></span>
          </Link>

          <Link to="/hackathons" className="feature-card">
            <div className="feature-icon">
              <Trophy size={32} color="#5a4fcf" />
            </div>
            <h3>Explore Hackathons</h3>
            <p>Discover upcoming hackathons, form a squad, and compete for glory.</p>
            <span className="feature-link">Explore <ArrowRight size={15} /></span>
          </Link>

        </div>
      </section>
    </div>
  );
};

export default Home;
