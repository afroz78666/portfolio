import React from 'react';
import './SkillTag.css';

const SkillTag = ({ name, category, level }) => {
    const getCategoryColor = (category) => {
        const colors = {
            frontend: 'var(--color-accent-primary)',
            backend: 'var(--color-accent-secondary)',
            tools: 'var(--color-accent-tertiary)',
            other: 'var(--color-text-secondary)',
        };
        return colors[category.toLowerCase()] || colors.other;
    };

    return (
        <div className="skill-tag" style={{ '--skill-color': getCategoryColor(category) }}>
            <span className="skill-name">{name}</span>
            {level && <span className="skill-level">{level}</span>}
        </div>
    );
};

export default SkillTag;
