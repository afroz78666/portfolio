import React from 'react';
import ProjectCard from '../components/ProjectCard';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: "EduMentor AI",
      description: "An AI-powered mobile learning assistant for college students. Analyzes syllabus topics, generates explanations, solves doubts, provides quizzes, and gives smart study suggestions using LLMs.",
      image: "https://via.placeholder.com/400x240/16161d/a78bfa?text=EduMentor+AI",
      technologies: ["Flutter", "Java Spring Boot", "OpenAI API", "PostgreSQL", "Firebase"],
      demoLink: "",
      githubLink: "https://github.com/afroz78666/MyPractice"
    },
    {
      title: "ResQ-AI",
      description: "AI-powered disaster prediction and response system with live incident reporting, severity analysis, rescue-team allocation, and geolocation-based alerts for emergency authorities and civilians.",
      image: "https://via.placeholder.com/400x240/16161d/ec4899?text=ResQ-AI",
      technologies: ["HTML", "CSS", "JavaScript", "Python Flask", "Google Maps API", "Machine Learning"],
      demoLink: "",
      githubLink: "https://github.com/afroz78666/MyPractice"
    },
    {
      title: "Library Management System",
      description: "A complete Java-based system for managing books, users, issuance, returns, fines, and inventory. Features a fully functional UI with SQLite-based local storage.",
      image: "https://via.placeholder.com/400x240/16161d/06b6d4?text=Library+Management",
      technologies: ["Java", "Swing/JavaFX", "SQLite", "JDBC"],
      demoLink: "",
      githubLink: "https://github.com/afroz78666/MyPractice"
    }
  ];

  return (
    <div className="projects-page section">
      <div className="container">
        <div className="projects-header fade-in">
          <h1>My Projects</h1>
          <p className="projects-subtitle">Real-world applications solving actual problems</p>
        </div>

        <div className="projects-grid grid grid-2">
          {projects.map((project, index) => (
            <div key={index} className="fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
