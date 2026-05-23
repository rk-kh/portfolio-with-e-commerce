import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const navLinks = [
  { label: 'Home', href: '#home', icon: '🏠' },
  { label: 'About', href: '#about', icon: '👤' },
  { label: 'What I Build', href: '#services', icon: '🔧' },
  { label: 'Projects', href: '#projects', icon: '💼' },
  { label: 'Skills', href: '#skills', icon: '⚡' },
  { label: 'Experience', href: '#experience', icon: '📋' },
  { label: 'Contact', href: '#contact', icon: '✉️' },
];

const bottomNavLinks = [
  { label: 'Home', href: '#home', icon: '🏠' },
  { label: 'About', href: '#about', icon: '👤' },
  { label: 'Projects', href: '#projects', icon: '💼' },
  { label: 'Services', href: '#services', icon: '🔧' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on outside click
  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e) => {
      if (!e.target.closest('.navbar-main')) setMenuOpen(false);
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, [menuOpen]);

  const handleNav = (href) => {
    setMenuOpen(false);
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <>
      {/* TOP NAVBAR */}
      <nav className={`navbar-main ${scrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-active' : ''}`}>
        <div className="nav-inner">
          {/* Logo */}
          <div className="nav-logo" onClick={() => handleNav('#home')}>
            <span className="logo-bracket">&lt;</span>
            <span className="logo-name">R.Rashid</span>
            <span className="logo-bracket">/&gt;</span>
          </div>

          {/* Desktop Links */}
          <ul className="nav-links">
            {navLinks.map((l) => (
              <li key={l.label}>
                <button className="nav-link-btn" onClick={() => handleNav(l.href)}>
                  {l.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Action Buttons (desktop) */}
          <div className="nav-actions">
            <button className="btn-hire" onClick={() => handleNav('#contact')}>
              Hire Me
            </button>
            <Link to="/admin/login" className="btn-admin">
              Admin
            </Link>
            {/* Hamburger — tablet only */}
            <button
              className={`hamburger ${menuOpen ? 'open' : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span /><span /><span />
            </button>
          </div>
        </div>

        {/* MOBILE DROPDOWN MENU */}
        {menuOpen && (
          <div className="mobile-menu">
            <div className="mobile-menu-inner">
              {navLinks.map((l) => (
                <button key={l.label} className="mobile-link" onClick={() => handleNav(l.href)}>
                  <span className="mobile-link-icon">{l.icon}</span>
                  <span>{l.label}</span>
                </button>
              ))}
              <div className="mobile-divider" />
              <div className="mobile-actions">
                <button className="btn-hire w-full" onClick={() => handleNav('#contact')}>✉ Hire Me</button>
                <Link to="/admin/login" className="btn-admin w-full-link" onClick={() => setMenuOpen(false)}>🔐 Admin</Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* BOTTOM NAV BAR — mobile only */}
      <nav className="bottom-nav">
        {bottomNavLinks.map((l) => (
          <button key={l.label} className="bottom-nav-btn" onClick={() => handleNav(l.href)}>
            <span className="bottom-nav-icon">{l.icon}</span>
            <span className="bottom-nav-label">{l.label}</span>
          </button>
        ))}
        <Link to="/admin/login" className="bottom-nav-btn bottom-nav-admin">
          <span className="bottom-nav-icon">🔐</span>
          <span className="bottom-nav-label">Admin</span>
        </Link>
      </nav>
    </>
  );
};

export default Navbar;
