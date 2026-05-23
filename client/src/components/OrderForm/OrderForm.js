import React, { useState } from 'react';
import api from '../../utils/api';
import './OrderForm.css';

const OrderForm = ({ project, onClose }) => {
  const [form, setForm] = useState({
    projectName: project?.title || '',
    customerName: '',
    phone: '',
    email: '',
    description: '',
    paymentMethod: 'cash_on_delivery',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.post('/api/orders', { ...form, basePrice: project?.price || '' });
      setSuccess(true);
    } catch (err) {
      setError('Failed to submit. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="order-overlay" onClick={e => e.target.className === 'order-overlay' && onClose()}>
      <div className="order-modal glass-card">
        <button className="modal-close" onClick={onClose}>✕</button>

        {success ? (
          <div className="success-msg">
            <div className="success-icon">✅</div>
            <h3 className="gradient-text">Order Submitted!</h3>
            <p>Thank you! I'll review your order and contact you within 24 hours via phone/email.</p>
            <button className="btn-solid mt-3" onClick={onClose}>Close</button>
          </div>
        ) : (
          <>
            <div className="modal-header">
              <h2 className="gradient-text">Place Order</h2>
              <p className="modal-subtitle">Project: <strong>{project?.title}</strong></p>
              {project?.price && <p className="modal-price">Base Price: <span className="gradient-text">{project.price}</span></p>}
              {project?.priceNote && <p className="modal-note">* {project.priceNote}</p>}
            </div>

            <form onSubmit={handleSubmit} className="order-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Project Name *</label>
                  <select name="projectName" value={form.projectName} onChange={handleChange} required>
                    <option value={project?.title}>{project?.title}</option>
                  </select>
                </div>
              </div>

              <div className="form-row two-col">
                <div className="form-group">
                  <label>Your Name *</label>
                  <input type="text" name="customerName" value={form.customerName} onChange={handleChange} placeholder="Muhammad Ali" required />
                </div>
                <div className="form-group">
                  <label>Phone Number *</label>
                  <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+92 300 0000000" required />
                </div>
              </div>

              <div className="form-group">
                <label>Email Address *</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
              </div>

              <div className="form-group">
                <label>Your Specific Requirements</label>
                <textarea name="description" value={form.description} onChange={handleChange}
                  placeholder="Describe your specific requirements, customizations, or any special requests..."
                  rows={4} />
              </div>

              <div className="form-group">
                <label>Payment Method *</label>
                <select name="paymentMethod" value={form.paymentMethod} onChange={handleChange} required>
                  <option value="cash_on_delivery">Cash on Delivery (Lahore Only)</option>
                  <option value="easypaisa">EasyPaisa</option>
                  <option value="jazzcash">JazzCash</option>
                  <option value="bank_transfer">Bank Transfer</option>
                </select>
              </div>

              {error && <div className="form-error">{error}</div>}

              <div className="form-note">
                📦 Cash on Delivery available for local orders in Lahore only.<br/>
                💬 Final price will be confirmed after reviewing your requirements.
              </div>

              <button type="submit" className="btn-solid w-100" disabled={loading}>
                {loading ? 'Submitting...' : 'Submit Order Request'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default OrderForm;
