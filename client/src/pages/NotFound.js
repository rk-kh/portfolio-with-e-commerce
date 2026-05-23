import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => (
  <div style={{
    minHeight: '100vh', display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center', gap: '1.5rem',
    background: 'var(--bg-primary)', padding: '2rem', textAlign: 'center'
  }}>
    <div style={{ fontSize: '6rem', fontFamily: 'var(--font-heading)', color: 'var(--cyan)', opacity: 0.2 }}>404</div>
    <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', letterSpacing: '4px', color: 'var(--white)', textTransform: 'uppercase' }}>
      Page Not Found
    </h1>
    <p style={{ color: 'var(--gray)', fontFamily: 'var(--font-text)' }}>
      The page you're looking for doesn't exist or has been moved.
    </p>
    <Link to="/" className="btn-solid">← Go Home</Link>
  </div>
);

export default NotFound;
