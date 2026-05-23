import React, { useEffect, useRef, useState } from 'react';
import { skillCategories } from '../../data/skills';
import './Skills.css';

const SkillBar = ({ name, level, color, animate }) => (
  <div className="skill-item">
    <div className="skill-header">
      <span className="skill-name">{name}</span>
      <span className="skill-pct" style={{ color }}>{level}%</span>
    </div>
    <div className="skill-bar-bg">
      <div
        className="skill-bar-fill"
        style={{
          width: animate ? `${level}%` : '0%',
          background: `linear-gradient(90deg, ${color}, ${color}88)`,
          boxShadow: animate ? `0 0 10px ${color}60` : 'none',
        }}
      />
    </div>
  </div>
);

const Skills = () => {
  const ref = useRef(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setAnimate(true); obs.disconnect(); }
    }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" className="section-padding" ref={ref}>
      <div className="container">
        <div className="text-center mb-5">
          <div className="section-divider" />
          <h2 className="section-title">My <span className="gradient-text">Skills</span></h2>
          <p className="section-subtitle">Technologies and tools I work with daily</p>
        </div>

        <div className="skills-grid">
          {skillCategories.map(cat => (
            <div key={cat.category} className="skill-category glass-card">
              <div className="cat-header">
                <span className="cat-icon">{cat.icon}</span>
                <h3 className="cat-title" style={{ color: cat.color }}>{cat.category}</h3>
              </div>
              <div className="skills-list">
                {cat.skills.map(s => (
                  <SkillBar key={s.name} name={s.name} level={s.level} color={cat.color} animate={animate} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
