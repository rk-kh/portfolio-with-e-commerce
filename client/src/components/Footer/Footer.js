import React from 'react';
import { personalInfo } from '../../data/personalInfo';
import './Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-glow" />
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="footer-logo">
                <span className="logo-bracket">&lt;</span>
                <span className="logo-name">R.Rashid</span>
                <span className="logo-bracket">/&gt;</span>
              </div>
              <p className="footer-tagline">{personalInfo.tagline}</p>
              <p className="footer-desc">
                Frontend Developer · UI/UX Designer · Electronics Engineer<br />
                Based in {personalInfo.location}
              </p>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">Quick Links</h4>
              {['#home', '#about', '#services', '#projects', '#skills', '#experience', '#contact'].map(href => (
                <button key={href} className="footer-link"
                  onClick={() => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })}>
                  {href.replace('#', '').charAt(0).toUpperCase() + href.replace('#', '').slice(1)}
                </button>
              ))}
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">Services</h4>
              {['Web Development', 'UI/UX Design', 'Full Stack Apps', 'Electronics Projects', 'Portfolio Websites'].map(s => (
                <span key={s} className="footer-text">{s}</span>
              ))}
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">Contact</h4>
              <a href={`mailto:${personalInfo.email}`} className="footer-link">{personalInfo.email}</a>
              <a href={`tel:${personalInfo.phone}`} className="footer-link">{personalInfo.phone}</a>
              <span className="footer-text">{personalInfo.location}</span>
              <div className="footer-socials">
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="footer-social">GH</a>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="footer-social">LI</a>
                <a href={personalInfo.instagram} target="_blank" rel="noopener noreferrer" className="footer-social">IG</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-inner">
            <p>© {year} <span className="gradient-text">{personalInfo.name}</span> — All rights reserved.</p>
            <p className="footer-built">Built with <span style={{ color: 'var(--pink)' }}>♥</span> using React + Node.js</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
