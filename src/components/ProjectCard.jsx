import React from 'react';
import './ProjectCard.css';

const ProjectCard = ({ title, description, image, technologies, demoLink, githubLink }) => {
    return (
        <div className="project-card glass-card">
            <div className="project-image">
                <img src={image} alt={title} />
                <div className="project-overlay">
                    <div className="project-links">
                        {demoLink && (
                            <a href={demoLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                                Live Demo
                            </a>
                        )}
                        {githubLink && (
                            <a href={githubLink} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                                GitHub
                            </a>
                        )}
                    </div>
                </div>
            </div>

            <div className="project-content">
                <h3>{title}</h3>
                <p>{description}</p>

                <div className="project-tech">
                    {technologies.map((tech, index) => (
                        <span key={index} className="tech-tag">
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;
