import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-header">
        <h1>About <span className="accent">DevCruise</span></h1>
        <p>A platform built by students, for students.</p>
      </div>

      {/* Mission */}
      <div className="about-section">
        <div className="section-label">01</div>
        <h2>Our Mission</h2>
        <p>
          We want to help students connect with each other, find the right team,
          and build amazing projects. No one should have to hack alone! DevCruise
          makes it easy to post your idea, find collaborators, and ship something real.
        </p>
      </div>

      {/* Vision */}
      <div className="about-section">
        <div className="section-label">02</div>
        <h2>Our Vision</h2>
        <p>
          To become the go-to platform for university students worldwide to collaborate,
          learn, and launch successful startups and open-source tools. We believe every
          student with a great idea deserves a great team.
        </p>
      </div>

      {/* Why DevCruise */}
      <div className="about-section">
        <div className="section-label">03</div>
        <h2>Why DevCruise?</h2>
        <p>
          Because finding talented developers, designers, and thinkers with similar interests
          should be easy. DevCruise makes teaming up simple and fun — no complicated processes,
          just real collaboration between passionate people.
        </p>
      </div>

      {/* Simple stats row */}
      <div className="stats-row">
        <div className="stat-item">
          <div className="stat-number">3</div>
          <div className="stat-label">Students</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">4</div>
          <div className="stat-label">Projects</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">1</div>
          <div className="stat-label">Hackathons</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">2</div>
          <div className="stat-label">Active Teams</div>
        </div>
      </div>
    </div>
  );
};

export default About;
