import React from 'react';
import { personalInfo } from '../../data/personalInfo';
import './About.css';

const About = () => (
  <section id="about" className="section-padding">
    <div className="container">
      <div className="about-grid">
        {/* Left: visual with profile photo */}
        <div className="about-visual">
          <div className="about-img-bg" />
          <div className="about-img-inner">
            {/* Spinning gradient ring */}
            <div className="about-img-ring" />
            {/*
              TO USE YOUR OWN PHOTO:
              1. Place your photo in /client/public/images/ as "profile.jpg"
              2. The image below already points to it — just replace the file
            */}
            <img
              src="/images/profile.jpg"
              alt={personalInfo.name}
              className="avatar-photo"
              onError={(e) => {
                // Fallback: show initials if photo not found
                e.target.style.display = 'none';
                e.target.parentNode.querySelector('.avatar-fallback').style.display = 'flex';
              }}
            />
            {/* Fallback initials — hidden by default */}
            <div className="avatar-fallback" style={{
              display: 'none', position: 'absolute', inset: 0,
              borderRadius: '50%', background: 'var(--bg-card)',
              border: '3px solid var(--cyan)',
              alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-heading)', fontSize: '3.5rem', color: 'var(--cyan)',
              zIndex: 1,
            }}>MR</div>

            <div className="float-badge badge-1"><span>🎨</span> UI/UX Designer</div>
            <div className="float-badge badge-2"><span>⚡</span> Electronics</div>
            <div className="float-badge badge-3"><span>💻</span> Full Stack</div>
          </div>
        </div>

        {/* Right: content */}
        <div className="about-content">
          <div className="section-divider" style={{ margin: '0 0 0.5rem 0' }} />
          <h2 className="section-title">About <span className="gradient-text">Me</span></h2>
          <p className="section-subtitle" style={{ textAlign: 'left' }}>Getting to know me better</p>

          <p className="about-text">{personalInfo.aboutDescription}</p>

          <div className="about-info-grid">
            {[
              { label: 'Name', value: personalInfo.name },
              { label: 'Location', value: personalInfo.location },
              { label: 'Email', value: personalInfo.email },
              { label: 'Phone', value: personalInfo.phone },
              { label: 'Status', value: null, available: true },
            ].map(item => (
              <div key={item.label} className="info-item">
                <span className="info-label">{item.label}</span>
                {item.available ? (
                  <span className="info-value available">
                    <span className="dot" /> Available for Hire
                  </span>
                ) : (
                  <span className="info-value">{item.value}</span>
                )}
              </div>
            ))}
          </div>

          <div className="about-actions">
            <a href={personalInfo.cv} className="btn-solid" target="_blank" rel="noopener noreferrer">
              Download CV
            </a>
            <a href={personalInfo.github} className="btn-glow" target="_blank" rel="noopener noreferrer">
              GitHub Profile
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
