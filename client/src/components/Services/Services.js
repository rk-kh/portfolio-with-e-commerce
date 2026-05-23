import React from 'react';
import { hireMeInfo } from '../../data/personalInfo';
import './Services.css';

const services = [
  {
    icon: '🌐',
    title: 'Web Development',
    color: 'var(--cyan)',
    description: 'Full-stack web applications built with React, Node.js, Express, and MongoDB. From portfolio sites to complex web platforms.',
    features: ['Responsive Design', 'RESTful APIs', 'Database Design', 'Authentication & Security'],
    price: hireMeInfo.webPortfolioRange,
  },
  {
    icon: '🎨',
    title: 'UI/UX Design',
    color: 'var(--purple)',
    description: 'Clean, intuitive, and visually stunning user interface designs with seamless user experiences using Figma and Adobe XD.',
    features: ['Wireframing', 'Prototyping', 'Mobile App UI', 'Design Systems'],
    price: 'Custom Pricing',
  },
  {
    icon: '🔌',
    title: 'Electronics Projects',
    color: 'var(--pink)',
    description: 'Handmade custom electronics projects — Arduino, ESP8266/32, IoT systems, robotics, and automation circuits.',
    features: ['Arduino Programming', 'IoT Systems', 'Circuit Design', 'PCB Design'],
    price: hireMeInfo.electronicsRange,
  },
  {
    icon: '📱',
    title: 'Full Stack Apps',
    color: 'var(--green)',
    description: 'Complete web applications with MERN stack — secure backend, beautiful frontend, and database integration.',
    features: ['MERN Stack', 'JWT Authentication', 'Admin Dashboard', 'API Integration'],
    price: hireMeInfo.webAppRange,
  },
];

const Services = () => (
  <section id="services" className="section-padding grid-bg">
    <div className="container">
      <div className="text-center mb-5">
        <div className="section-divider" />
        <h2 className="section-title">What I <span className="gradient-text">Build</span></h2>
        <p className="section-subtitle">Services I offer — web development, design, and electronics</p>
      </div>

      <div className="services-grid">
        {services.map((s) => (
          <div key={s.title} className="service-card glass-card">
            <div className="service-icon-wrap" style={{ background: `${s.color}15`, border: `1px solid ${s.color}30` }}>
              <span className="service-icon">{s.icon}</span>
            </div>
            <h3 className="service-title" style={{ color: s.color }}>{s.title}</h3>
            <p className="service-desc">{s.description}</p>
            <ul className="service-features">
              {s.features.map(f => (
                <li key={f}><span className="check" style={{ color: s.color }}>▸</span> {f}</li>
              ))}
            </ul>
            <div className="service-price">
              <span className="price-label">Starting from</span>
              <span className="price-val" style={{ color: s.color }}>{s.price}</span>
            </div>
          </div>
        ))}
      </div>

      <p className="services-note">
        * {hireMeInfo.note}
      </p>
    </div>
  </section>
);

export default Services;
