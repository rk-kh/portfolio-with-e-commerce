import React from 'react';

const PageLoader = () => (
  <div className="page-loader">
    <div style={{ textAlign: 'center' }}>
      <div style={{
        width: '60px', height: '60px', border: '3px solid rgba(0,245,255,0.1)',
        borderTop: '3px solid var(--cyan)', borderRadius: '50%',
        animation: 'rotate360 1s linear infinite', margin: '0 auto 1.5rem'
      }} />
      <div className="loader-text">RASHID.DEV</div>
      <div style={{ color: 'var(--gray)', fontSize: '0.75rem', letterSpacing: '3px', marginBottom: '1.5rem', fontFamily: 'var(--font-text)' }}>
        LOADING PORTFOLIO
      </div>
      <div className="loader-bar">
        <div className="loader-fill" />
      </div>
    </div>
  </div>
);

export default PageLoader;
