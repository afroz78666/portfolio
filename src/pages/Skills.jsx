import React from 'react';
import SkillTag from '../components/SkillTag';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      category: "Frontend",
      skills: [
        { name: "HTML/CSS", level: "Advanced" },
        { name: "JavaScript", level: "Advanced" },
        { name: "React", level: "Intermediate" },
        { name: "Flutter", level: "Advanced" },
        { name: "UI/UX Design", level: "Intermediate" },
      ]
    },
    {
      category: "Backend",
      skills: [
        { name: "Java", level: "Expert" },
        { name: "Spring Boot", level: "Advanced" },
        { name: "Python", level: "Intermediate" },
        { name: "Flask", level: "Intermediate" },
        { name: "PostgreSQL", level: "Advanced" },
        { name: "MongoDB", level: "Intermediate" },
        { name: "Firebase", level: "Advanced" },
        { name: "SQLite", level: "Advanced" },
        { name: "JDBC", level: "Advanced" },
      ]
    },
    {
      category: "Tools",
      skills: [
        { name: "Git", level: "Advanced" },
        { name: "OpenAI API", level: "Advanced" },
        { name: "Google Maps API", level: "Intermediate" },
        { name: "Machine Learning", level: "Intermediate" },
        { name: "DSA", level: "Advanced" },
        { name: "System Design", level: "Intermediate" },
        { name: "VS Code", level: "Expert" },
      ]
    }
  ];

  return (
    <div className="skills-page section">
      <div className="container">
        <div className="skills-header fade-in">
          <h1>Skills & Technologies</h1>
          <p className="skills-subtitle">Tools and technologies I work with</p>
        </div>

        <div className="skills-content">
          {skillCategories.map((categoryData, index) => (
            <div key={index} className="skill-category glass-card fade-in" style={{ animationDelay: `${index * 0.2}s` }}>
              <h2>{categoryData.category}</h2>
              <div className="skills-tags">
                {categoryData.skills.map((skill, skillIndex) => (
                  <SkillTag
                    key={skillIndex}
                    name={skill.name}
                    category={categoryData.category}
                    level={skill.level}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="skills-additional glass-card fade-in">
          <h2>Additional Expertise</h2>
          <div className="expertise-grid grid grid-3">
            <div className="expertise-item">
              <h3>🎯 Problem Solving</h3>
              <p>Strong DSA skills and ability to tackle complex challenges under pressure</p>
            </div>
            <div className="expertise-item">
              <h3>🤝 Hackathon Experience</h3>
              <p>Building working prototypes quickly and efficiently in competitive environments</p>
            </div>
            <div className="expertise-item">
              <h3>📚 Continuous Learning</h3>
              <p>Always exploring AI, backend systems, and emerging technologies</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
