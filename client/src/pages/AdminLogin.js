import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './AdminLogin.css';

const AdminLogin = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (isAuthenticated) { navigate('/admin'); return null; }

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(form.email, form.password);
      navigate('/admin');
    } catch {
      setError('Invalid email or password. Access denied.');
    }
    setLoading(false);
  };

  return (
    <div className="admin-login-page">
      {/* Animated bg */}
      <div className="login-orb login-orb-1" />
      <div className="login-orb login-orb-2" />

      <div className="login-box glass-card">
        <div className="login-header">
          <div className="lock-icon">🔐</div>
          <h1 className="login-title gradient-text">Admin Access</h1>
          <p className="login-subtitle">Restricted area — authorized personnel only</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="lg-group">
            <label>Email Address</label>
            <input
              type="email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              placeholder="admin@portfolio.com"
              required
              autoComplete="email"
            />
          </div>
          <div className="lg-group">
            <label>Password</label>
            <input
              type="password"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
              required
              autoComplete="current-password"
            />
          </div>

          {error && <div className="login-error">⚠ {error}</div>}

          <button type="submit" className="btn-solid login-btn" disabled={loading}>
            {loading ? 'Authenticating...' : 'Login to Dashboard'}
          </button>
        </form>

        <div className="login-back">
          <Link to="/" className="back-link">← Back to Portfolio</Link>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
