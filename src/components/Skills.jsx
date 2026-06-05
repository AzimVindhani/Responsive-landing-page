import React from 'react';

const Skills = ({ skillsList }) => {
  return (
    <section className="skills">
      <div className="skills-card">
        <h2>Skills</h2>
        <ul className="skills-list">
          {skillsList.map((skill, index) => (
            <li key={index} className="skill-item">
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Skills;
