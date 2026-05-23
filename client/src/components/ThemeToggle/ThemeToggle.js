import React, { useState, useEffect, useRef } from 'react';
import './ThemeToggle.css';

const THEMES = [
  {
    key: 'dark',
    label: 'Dark',
    icon: '🌑',
    vars: {
      '--bg-primary': '#050510',
      '--bg-secondary': '#0a0a1a',
      '--bg-card': '#0f0f22',
      '--bg-glass': 'rgba(15,15,34,0.8)',
      '--cyan': '#00f5ff',
      '--purple': '#7b2ff7',
      '--pink': '#ff6b6b',
      '--green': '#00c896',
      '--white': '#f0f0ff',
      '--gray': '#8892b0',
      '--border': 'rgba(0,245,255,0.15)',
    },
  },
  {
    key: 'light',
    label: 'Light',
    icon: '☀️',
    vars: {
      '--bg-primary': '#f0f4ff',
      '--bg-secondary': '#e4eaf8',
      '--bg-card': '#ffffff',
      '--bg-glass': 'rgba(255,255,255,0.85)',
      '--cyan': '#0066cc',
      '--purple': '#6633cc',
      '--pink': '#cc3355',
      '--green': '#00875a',
      '--white': '#111133',
      '--gray': '#445566',
      '--border': 'rgba(0,102,204,0.18)',
    },
  },
  {
    key: 'sunset',
    label: 'Sunset',
    icon: '🌅',
    vars: {
      '--bg-primary': '#0d0510',
      '--bg-secondary': '#150a1a',
      '--bg-card': '#1a0f22',
      '--bg-glass': 'rgba(20,10,30,0.85)',
      '--cyan': '#ff9500',
      '--purple': '#ff3d7f',
      '--pink': '#ff6b00',
      '--green': '#ffcc00',
      '--white': '#fff0e8',
      '--gray': '#aa8899',
      '--border': 'rgba(255,149,0,0.2)',
    },
  },
  {
    key: 'matrix',
    label: 'Matrix',
    icon: '💚',
    vars: {
      '--bg-primary': '#000800',
      '--bg-secondary': '#001200',
      '--bg-card': '#001a00',
      '--bg-glass': 'rgba(0,20,0,0.85)',
      '--cyan': '#00ff41',
      '--purple': '#00cc33',
      '--pink': '#39ff14',
      '--green': '#00ff41',
      '--white': '#e0ffe0',
      '--gray': '#558855',
      '--border': 'rgba(0,255,65,0.18)',
    },
  },
  {
    key: 'custom',
    label: 'Custom',
    icon: '🎨',
    vars: null, // user-defined
  },
];

const ThemeToggle = () => {
  const [open, setOpen] = useState(false);
  const [activeTheme, setActiveTheme] = useState('dark');
  const [customColor, setCustomColor] = useState('#00f5ff');
  const panelRef = useRef(null);

  const applyTheme = (theme, custom = null) => {
    const root = document.documentElement;
    if (theme.key === 'custom' && custom) {
      // Build a dark theme with custom accent
      const hex = custom;
      const r = parseInt(hex.slice(1,3),16);
      const g = parseInt(hex.slice(3,5),16);
      const b = parseInt(hex.slice(5,7),16);
      root.style.setProperty('--cyan', hex);
      root.style.setProperty('--purple', `rgb(${Math.min(r+60,255)},${Math.min(g+20,255)},${Math.min(b+80,255)})`);
      root.style.setProperty('--pink', `rgb(${Math.min(r+40,255)},${Math.max(g-60,0)},${Math.max(b-40,0)})`);
      root.style.setProperty('--border', `rgba(${r},${g},${b},0.2)`);
      root.style.setProperty('--bg-primary', '#050510');
      root.style.setProperty('--bg-secondary', '#0a0a1a');
      root.style.setProperty('--bg-card', '#0f0f22');
      root.style.setProperty('--bg-glass', 'rgba(15,15,34,0.8)');
      root.style.setProperty('--white', '#f0f0ff');
      root.style.setProperty('--gray', '#8892b0');
      root.style.setProperty('--green', '#00c896');
    } else if (theme.vars) {
      Object.entries(theme.vars).forEach(([k, v]) => root.style.setProperty(k, v));
    }
    setActiveTheme(theme.key);
    localStorage.setItem('portfolio-theme', theme.key);
    if (theme.key === 'custom') localStorage.setItem('portfolio-custom-color', custom || customColor);
  };

  // Restore saved theme
  useEffect(() => {
    const saved = localStorage.getItem('portfolio-theme');
    const savedColor = localStorage.getItem('portfolio-custom-color') || '#00f5ff';
    if (saved) {
      const theme = THEMES.find(t => t.key === saved);
      if (theme) {
        setCustomColor(savedColor);
        applyTheme(theme, savedColor);
      }
    }
  }, []);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = e => { if (panelRef.current && !panelRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  return (
    <div className="theme-toggle-wrap" ref={panelRef}>
      <button className="theme-fab" onClick={() => setOpen(!open)} title="Change Theme">
        🎨
      </button>

      {open && (
        <div className="theme-panel glass-card">
          <div className="theme-panel-header">
            <span className="theme-panel-title">Theme</span>
            <button className="theme-panel-close" onClick={() => setOpen(false)}>✕</button>
          </div>

          <div className="theme-grid">
            {THEMES.filter(t => t.key !== 'custom').map(theme => (
              <button
                key={theme.key}
                className={`theme-btn ${activeTheme === theme.key ? 'active' : ''}`}
                onClick={() => { applyTheme(theme); }}
              >
                <span className="theme-icon">{theme.icon}</span>
                <span className="theme-name">{theme.label}</span>
              </button>
            ))}
          </div>

          <div className="theme-divider" />

          <div className="custom-color-section">
            <label className="custom-label">🎨 Custom Accent Color</label>
            <div className="custom-row">
              <input
                type="color"
                value={customColor}
                onChange={e => setCustomColor(e.target.value)}
                className="color-picker"
              />
              <input
                type="text"
                value={customColor}
                onChange={e => {
                  if (/^#[0-9a-fA-F]{0,6}$/.test(e.target.value)) setCustomColor(e.target.value);
                }}
                className="color-input"
                placeholder="#00f5ff"
                maxLength={7}
              />
              <button
                className="apply-btn"
                onClick={() => applyTheme(THEMES.find(t => t.key === 'custom'), customColor)}
              >Apply</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ThemeToggle;
