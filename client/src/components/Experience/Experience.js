import React from 'react';
import { experiences, education, certifications } from '../../data/experience';
import './Experience.css';

const TimelineItem = ({ item, side }) => (
  <div className={`timeline-item ${side}`}>
    <div className="timeline-dot" style={{ background: item.color, boxShadow: `0 0 12px ${item.color}` }} />
    <div className="timeline-card glass-card">
      <div className="timeline-type-badge" style={{ color: item.color, borderColor: item.color }}>
        {item.type === 'work' ? '💼 Work' : '🎓 Education'}
      </div>
      <h3 className="timeline-title">{item.title}</h3>
      <p className="timeline-company" style={{ color: item.color }}>
        {item.company || item.institution}
      </p>
      <div className="timeline-meta">
        <span>📍 {item.location}</span>
        <span>📅 {item.period}</span>
      </div>
      <ul className="timeline-points">
        {item.description.map((d, i) => <li key={i}>{d}</li>)}
      </ul>
    </div>
  </div>
);

const Experience = () => {
  const combined = [
    ...experiences.map(e => ({ ...e, side: 'left' })),
    ...education.map(e => ({ ...e, side: 'right' })),
  ].sort((a, b) => b.id - a.id);

  return (
    <section id="experience" className="section-padding grid-bg">
      <div className="container">
        <div className="text-center mb-5">
          <div className="section-divider" />
          <h2 className="section-title">Experience & <span className="gradient-text">Education</span></h2>
          <p className="section-subtitle">My professional journey and academic background</p>
        </div>

        <div className="exp-tabs-row">
          <div className="exp-legend">
            <span><span className="legend-dot" style={{ background: 'var(--cyan)' }} /> Work Experience</span>
            <span><span className="legend-dot" style={{ background: 'var(--pink)' }} /> Education</span>
          </div>
        </div>

        {/* Desktop Timeline */}
        <div className="timeline-wrap">
          <div className="timeline-center-line" />
          {experiences.map(e => <TimelineItem key={`exp-${e.id}`} item={e} side="left" />)}
          {education.map(e => <TimelineItem key={`edu-${e.id}`} item={e} side="right" />)}
        </div>

        {/* Certifications */}
        <div className="certs-section">
          <h3 className="certs-title gradient-text">Certifications</h3>
          <div className="certs-grid">
            {certifications.map((c, i) => (
              <div key={i} className="cert-card glass-card">
                <span className="cert-icon">🏆</span>
                <div>
                  <p className="cert-name">{c.name}</p>
                  <p className="cert-issuer">{c.issuer} · {c.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
