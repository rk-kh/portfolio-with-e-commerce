import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      style={{
        position: 'fixed',
        bottom: '7.5rem',   /* above bottom nav on mobile */
        right: '1.5rem',
        zIndex: 7000,
        background: 'var(--gradient-main)',
        border: 'none',
        borderRadius: '50%',
        width: '44px', height: '44px',
        color: 'var(--bg-primary)',
        fontSize: '1.1rem',
        cursor: 'pointer',
        boxShadow: 'var(--glow-cyan)',
        transition: 'var(--transition)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: '700',
      }}
      title="Back to top"
    >↑</button>
  );
}
