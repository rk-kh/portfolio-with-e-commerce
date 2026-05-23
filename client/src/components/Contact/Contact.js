import React, { useState } from 'react';
import api from '../../utils/api';
import { personalInfo } from '../../data/personalInfo';
import './Contact.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.post('/api/contact', form);
      setSuccess(true);
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setError('Failed to send. Please email me directly.');
    }
    setLoading(false);
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container">
        <div className="text-center mb-5">
          <div className="section-divider" />
          <h2 className="section-title">Get In <span className="gradient-text">Touch</span></h2>
          <p className="section-subtitle">Have a project in mind? Let's build something amazing together.</p>
        </div>

        <div className="contact-grid">
          {/* Info cards */}
          <div className="contact-info">
            <h3 className="contact-info-title">Let's Talk</h3>
            <p className="contact-info-desc">
              Whether you need a web application, UI/UX design, or a custom electronics project — I'm here to help. Reach out through any channel.
            </p>

            {[
              { icon: '📧', label: 'Email', val: personalInfo.email, href: `mailto:${personalInfo.email}` },
              { icon: '📱', label: 'Phone', val: personalInfo.phone, href: `tel:${personalInfo.phone}` },
              { icon: '📍', label: 'Location', val: personalInfo.location, href: null },
            ].map(item => (
              <div key={item.label} className="contact-detail glass-card">
                <span className="contact-detail-icon">{item.icon}</span>
                <div>
                  <p className="contact-detail-label">{item.label}</p>
                  {item.href
                    ? <a href={item.href} className="contact-detail-val">{item.val}</a>
                    : <p className="contact-detail-val">{item.val}</p>
                  }
                </div>
              </div>
            ))}

            <div className="contact-socials">
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="social-pill">GitHub</a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="social-pill">LinkedIn</a>
              <a href={personalInfo.instagram} target="_blank" rel="noopener noreferrer" className="social-pill">Instagram</a>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-wrap glass-card">
            {success ? (
              <div className="contact-success">
                <div style={{ fontSize: '3rem' }}>🎉</div>
                <h3 className="gradient-text">Message Sent!</h3>
                <p>Thanks for reaching out! I'll get back to you within 24 hours.</p>
                <button className="btn-solid" onClick={() => setSuccess(false)}>Send Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <h3 className="form-title">Send a Message</h3>

                <div className="cf-row two-col">
                  <div className="cf-group">
                    <label>Your Name *</label>
                    <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Muhammad Ali" required />
                  </div>
                  <div className="cf-group">
                    <label>Email Address *</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="ali@example.com" required />
                  </div>
                </div>

                <div className="cf-group">
                  <label>Subject *</label>
                  <input type="text" name="subject" value={form.subject} onChange={handleChange} placeholder="Project Inquiry / Collaboration / Other" required />
                </div>

                <div className="cf-group">
                  <label>Message *</label>
                  <textarea name="message" value={form.message} onChange={handleChange}
                    placeholder="Tell me about your project, requirements, timeline..." rows={5} required />
                </div>

                {error && <div className="cf-error">{error}</div>}

                <button type="submit" className="btn-solid" disabled={loading} style={{ width: '100%' }}>
                  {loading ? 'Sending...' : '🚀 Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
