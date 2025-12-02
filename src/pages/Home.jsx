import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-background"></div>
        <div className="container hero-content">
          <div className="hero-text fade-in">
            <h1>Hi, I'm Afroz Ali Shah</h1>
            <p className="hero-subtitle">
              Building real, practical solutions — not just demos. Focused on Java development, AI-powered applications, and full-stack engineering that solves real problems.
            </p>
            <div className="hero-cta">
              <Link to="/projects" className="btn btn-primary">
                View My Work
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Get In Touch
              </Link>
            </div>
          </div>
          
          <div className="hero-visual float">
            <div className="code-card glass-card">
              <div className="code-header">
                <span className="code-dot"></span>
                <span className="code-dot"></span>
                <span className="code-dot"></span>
              </div>
              <div className="code-content">
                <pre>
{`const developer = {
  name: "Afroz Ali Shah",
  role: "Software Developer",
  passion: ["Java", "AI", "Problem Solving"],
  currentFocus: "Building intelligent systems",
  location: "Nagpur, India"
};`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="home-highlights">
        <div className="container">
          <div className="grid grid-3">
            <div className="highlight-card glass-card fade-in">
              <div className="highlight-icon">☕</div>
              <h3>Java & Backend Development</h3>
              <p>Building robust backend systems with Java Spring Boot and modern architectures</p>
            </div>
            
            <div className="highlight-card glass-card fade-in">
              <div className="highlight-icon">🤖</div>
              <h3>AI-Powered Applications</h3>
              <p>Developing intelligent systems using LLMs and machine learning for real-world solutions</p>
            </div>
            
            <div className="highlight-card glass-card fade-in">
              <div className="highlight-icon">⚡</div>
              <h3>Full-Stack Engineering</h3>
              <p>Creating complete solutions from concept to deployment with modern tech stacks</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
