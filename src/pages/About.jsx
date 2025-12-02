import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page section">
      <div className="container">
        <div className="about-header fade-in">
          <h1>About Me</h1>
          <p className="about-subtitle">Get to know me better</p>
        </div>

        <div className="about-content">
          <div className="about-image-section glass-card fade-in">
            <div className="about-image">
              <img src="/afroz-profile.jpg" alt="Afroz Ali Shah" />
            </div>
          </div>

          <div className="about-text-section fade-in">
            <div className="about-section glass-card">
              <h2>My Story</h2>
              <p>
                I'm Afroz, a developer who builds real, practical solutions — not just demo projects. 
                I focus on Java development, AI-powered applications, and full-stack engineering that 
                actually solves problems people face. I enjoy taking an idea from rough concept to a 
                polished, working product.
              </p>
              <p>
                I'm currently sharpening my skills in Java, DSA, backend development, and intelligent 
                software systems. I like challenges — hackathons, complex problems, and anything that 
                forces me to grow fast. My goal is simple: become a top-tier software engineer capable 
                of building high-impact products and eventually launch something of my own.
              </p>
              <p>
                When I'm not coding, I analyze new tech, brainstorm product ideas, and explore how AI 
                can be used to solve everyday problems.
              </p>
            </div>

            <div className="about-section glass-card">
              <h2>What I Do</h2>
              <ul className="about-list">
                <li>Build AI-powered applications with Java Spring Boot and LLMs</li>
                <li>Develop full-stack solutions with Flutter and modern backends</li>
                <li>Create intelligent systems for real-world problem solving</li>
                <li>Participate in hackathons and build prototypes under pressure</li>
                <li>Work on scalable backend architectures and database design</li>
                <li>Continuously learn and improve through challenging projects</li>
              </ul>
            </div>

            <div className="about-section glass-card">
              <h2>Education</h2>
              <div className="timeline-item">
                <h3>B.Tech in Electronics & Telecommunication</h3>
                <p className="timeline-company">Anjuman College of Engineering and Technology, Nagpur</p>
                <p className="timeline-period">2024 - Present</p>
                <p>Pursuing Bachelor of Technology while building real-world projects and developing expertise in Java, AI, and full-stack development</p>
              </div>
              
              <div className="timeline-item">
                <h3>Focus Areas</h3>
                <p className="timeline-company">Current Learning Path</p>
                <p className="timeline-period">Ongoing</p>
                <p>Java Development, Data Structures & Algorithms, Spring Boot, AI Integration, Flutter Mobile Development, and Backend System Design</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
