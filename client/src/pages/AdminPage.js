import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import './AdminPage.css';

// ---- Stats Card ----
const StatCard = ({ icon, label, value, color, sub }) => (
  <div className="stat-card glass-card">
    <div className="stat-icon" style={{ color }}>{icon}</div>
    <div>
      <div className="stat-value" style={{ color }}>{value}</div>
      <div className="stat-label">{label}</div>
      {sub && <div className="stat-sub">{sub}</div>}
    </div>
  </div>
);

// ---- Order Row ----
const OrderRow = ({ order, onStatusChange, onDelete, onRead }) => {
  const [expanded, setExpanded] = useState(false);
  const statusColors = {
    pending: '#ff6b6b', reviewing: '#ffa500', confirmed: '#00f5ff',
    in_progress: '#7b2ff7', completed: '#00c896', cancelled: '#666',
  };

  useEffect(() => { if (!order.isRead) onRead(order._id); }, []);

  return (
    <>
      <tr className={`order-row ${!order.isRead ? 'unread' : ''}`} onClick={() => setExpanded(!expanded)}>
        <td><span className="order-name">{order.customerName}</span></td>
        <td className="hide-sm">{order.projectName}</td>
        <td className="hide-md">{order.email}</td>
        <td className="hide-md">{order.phone}</td>
        <td>
          <span className="status-badge" style={{ color: statusColors[order.status], borderColor: statusColors[order.status] }}>
            {order.status.replace('_', ' ')}
          </span>
        </td>
        <td className="hide-sm">{new Date(order.createdAt).toLocaleDateString()}</td>
        <td className="action-td" onClick={e => e.stopPropagation()}>
          <select value={order.status} onChange={e => onStatusChange(order._id, e.target.value)} className="status-select">
            {['pending','reviewing','confirmed','in_progress','completed','cancelled'].map(s => (
              <option key={s} value={s}>{s.replace('_', ' ')}</option>
            ))}
          </select>
          <button className="del-btn" onClick={() => onDelete(order._id)}>🗑</button>
        </td>
      </tr>
      {expanded && (
        <tr className="order-detail-row">
          <td colSpan={7}>
            <div className="order-detail-box">
              <div><strong>Payment:</strong> {order.paymentMethod?.replace('_', ' ')}</div>
              <div><strong>Base Price:</strong> {order.basePrice || 'N/A'}</div>
              <div><strong>Requirements:</strong> {order.description}</div>
              <div><strong>Submitted:</strong> {new Date(order.createdAt).toLocaleString()}</div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
};

// ---- Contact Row ----
const ContactRow = ({ contact, onDelete, onRead }) => {
  const [expanded, setExpanded] = useState(false);
  useEffect(() => { if (!contact.isRead) onRead(contact._id); }, []);

  return (
    <>
      <tr className={`order-row ${!contact.isRead ? 'unread' : ''}`} onClick={() => setExpanded(!expanded)}>
        <td><span className="order-name">{contact.name}</span></td>
        <td className="hide-sm">{contact.email}</td>
        <td>{contact.subject}</td>
        <td className="hide-md">{new Date(contact.createdAt).toLocaleDateString()}</td>
        <td className="action-td" onClick={e => e.stopPropagation()}>
          <button className="del-btn" onClick={() => onDelete(contact._id)}>🗑</button>
        </td>
      </tr>
      {expanded && (
        <tr className="order-detail-row">
          <td colSpan={5}>
            <div className="order-detail-box">
              <div><strong>Message:</strong> {contact.message}</div>
              <div><strong>Received:</strong> {new Date(contact.createdAt).toLocaleString()}</div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
};

// ---- Main Admin Dashboard ----
const AdminPage = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [orders, setOrders] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [ordRes, conRes] = await Promise.all([
        api.get('/api/orders'),
        api.get('/api/contact'),
      ]);
      setOrders(ordRes.data);
      setContacts(conRes.data);
    } catch (err) {
      console.error('Fetch error:', err);
    }
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, []);

  const handleStatusChange = async (id, status) => {
    await api.patch(`/api/orders/${id}/status`, { status });
    setOrders(orders.map(o => o._id === id ? { ...o, status } : o));
  };

  const handleDeleteOrder = async (id) => {
    if (!window.confirm('Delete this order?')) return;
    await api.delete(`/api/orders/${id}`);
    setOrders(orders.filter(o => o._id !== id));
  };

  const handleReadOrder = async (id) => {
    await api.patch(`/api/orders/${id}/read`, {});
    setOrders(orders.map(o => o._id === id ? { ...o, isRead: true } : o));
  };

  const handleDeleteContact = async (id) => {
    if (!window.confirm('Delete this message?')) return;
    await api.delete(`/api/contact/${id}`);
    setContacts(contacts.filter(c => c._id !== id));
  };

  const handleReadContact = async (id) => {
    await api.patch(`/api/contact/${id}/read`, {});
    setContacts(contacts.map(c => c._id === id ? { ...c, isRead: true } : c));
  };

  const handleLogout = () => { logout(); navigate('/'); };

  const unreadOrders = orders.filter(o => !o.isRead).length;
  const unreadContacts = contacts.filter(c => !c.isRead).length;
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const completedOrders = orders.filter(o => o.status === 'completed').length;

  return (
    <div className="admin-page">
      <aside className="admin-sidebar">
        <div className="sidebar-logo">
          <span className="logo-bracket">&lt;</span>Admin<span className="logo-bracket">/&gt;</span>
        </div>
        {[
          { key: 'dashboard', icon: '📊', label: 'Dashboard' },
          { key: 'orders', icon: '📦', label: 'Orders', badge: unreadOrders },
          { key: 'contacts', icon: '💬', label: 'Messages', badge: unreadContacts },
        ].map(tab => (
          <button key={tab.key} className={`sidebar-btn ${activeTab === tab.key ? 'active' : ''}`} onClick={() => setActiveTab(tab.key)}>
            <span>{tab.icon}</span><span>{tab.label}</span>
            {tab.badge > 0 && <span className="sidebar-badge">{tab.badge}</span>}
          </button>
        ))}
        <div className="sidebar-divider" />
        <Link to="/" className="sidebar-btn"><span>🌐</span><span>View Site</span></Link>
        <button className="sidebar-btn logout-btn" onClick={handleLogout}><span>🚪</span><span>Logout</span></button>
      </aside>

      <main className="admin-main">
        <div className="admin-topbar">
          <h1 className="admin-page-title">
            {activeTab === 'dashboard' && 'Dashboard'}
            {activeTab === 'orders' && `Orders ${unreadOrders > 0 ? `(${unreadOrders} new)` : ''}`}
            {activeTab === 'contacts' && `Messages ${unreadContacts > 0 ? `(${unreadContacts} new)` : ''}`}
          </h1>
          <button className="refresh-btn" onClick={fetchData}>🔄 Refresh</button>
        </div>

        {loading ? (
          <div className="admin-loading"><div className="loader-spinner" /><p>Loading...</p></div>
        ) : (
          <>
            {activeTab === 'dashboard' && (
              <div className="dashboard-content">
                <div className="stats-row">
                  <StatCard icon="📦" label="Total Orders" value={orders.length} color="var(--cyan)" sub={`${pendingOrders} pending`} />
                  <StatCard icon="✅" label="Completed" value={completedOrders} color="var(--green)" />
                  <StatCard icon="💬" label="Messages" value={contacts.length} color="var(--purple)" sub={`${unreadContacts} unread`} />
                  <StatCard icon="🔔" label="Unread Orders" value={unreadOrders} color="var(--pink)" />
                </div>
                <div className="dashboard-tables">
                  <div className="dash-section">
                    <h3 className="dash-section-title gradient-text">Recent Orders</h3>
                    <div className="table-wrap">
                      <table className="admin-table">
                        <thead><tr><th>Customer</th><th>Project</th><th>Status</th><th>Date</th></tr></thead>
                        <tbody>
                          {orders.slice(0, 5).map(o => (
                            <tr key={o._id} className={!o.isRead ? 'unread' : ''}>
                              <td>{o.customerName}</td><td>{o.projectName}</td>
                              <td><span className="status-badge" style={{ color: 'var(--cyan)', borderColor: 'var(--cyan)' }}>{o.status}</span></td>
                              <td>{new Date(o.createdAt).toLocaleDateString()}</td>
                            </tr>
                          ))}
                          {orders.length === 0 && <tr><td colSpan={4} className="empty-row">No orders yet</td></tr>}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <div className="dash-section">
                    <h3 className="dash-section-title gradient-text">Recent Messages</h3>
                    <div className="table-wrap">
                      <table className="admin-table">
                        <thead><tr><th>Name</th><th>Subject</th><th>Date</th></tr></thead>
                        <tbody>
                          {contacts.slice(0, 5).map(c => (
                            <tr key={c._id} className={!c.isRead ? 'unread' : ''}>
                              <td>{c.name}</td><td>{c.subject}</td>
                              <td>{new Date(c.createdAt).toLocaleDateString()}</td>
                            </tr>
                          ))}
                          {contacts.length === 0 && <tr><td colSpan={3} className="empty-row">No messages yet</td></tr>}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="table-wrap">
                <table className="admin-table">
                  <thead><tr><th>Customer</th><th className="hide-sm">Project</th><th className="hide-md">Email</th><th className="hide-md">Phone</th><th>Status</th><th className="hide-sm">Date</th><th>Actions</th></tr></thead>
                  <tbody>
                    {orders.map(order => (
                      <OrderRow key={order._id} order={order} onStatusChange={handleStatusChange} onDelete={handleDeleteOrder} onRead={handleReadOrder} />
                    ))}
                    {orders.length === 0 && <tr><td colSpan={7} className="empty-row">No orders yet.</td></tr>}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'contacts' && (
              <div className="table-wrap">
                <table className="admin-table">
                  <thead><tr><th>Name</th><th className="hide-sm">Email</th><th>Subject</th><th className="hide-md">Date</th><th>Actions</th></tr></thead>
                  <tbody>
                    {contacts.map(contact => (
                      <ContactRow key={contact._id} contact={contact} onDelete={handleDeleteContact} onRead={handleReadContact} />
                    ))}
                    {contacts.length === 0 && <tr><td colSpan={5} className="empty-row">No messages yet.</td></tr>}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default AdminPage;
