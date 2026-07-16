import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { MOCK_COMPLAINTS, MOCK_NOTIFICATIONS, COMPLAINT_STATUSES } from '../../services/mockData';
import DashboardSidebar from '../../components/layout/DashboardSidebar';
import '../Dashboard.css';

export default function CitizenDashboard() {
  const { user } = useAuth();
  const [complaints] = useState(MOCK_COMPLAINTS);
  const [notifications] = useState(MOCK_NOTIFICATIONS.slice(0, 3));

  const citizenComplaints = complaints.filter(c => c.citizenId === user?.id || c.citizenId === 'usr_001');
  const totalCount = citizenComplaints.length;
  const resolvedCount = citizenComplaints.filter(c => c.status === 'resolved' || c.status === 'closed').length;
  const pendingCount = citizenComplaints.filter(c => c.status !== 'resolved' && c.status !== 'closed').length;

  const stats = [
    { label: 'Total Complaints', value: totalCount, icon: '📋', color: '#2563EB', bg: '#EFF6FF' },
    { label: 'Pending', value: pendingCount, icon: '⏳', color: '#F59E0B', bg: '#FFFBEB' },
    { label: 'Resolved', value: resolvedCount, icon: '✅', color: '#10B981', bg: '#ECFDF5' },
    { label: 'Avg. Response', value: '2.3d', icon: '⚡', color: '#7C3AED', bg: '#F5F3FF' },
  ];

  return (
    <div className="dashboard-layout">
      <DashboardSidebar />
      <main className="dashboard-main">
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-greeting">Welcome back, <span className="gradient-text">{user?.name?.split(' ')[0] || 'Citizen'}</span> 👋</h1>
            <p className="dashboard-subtitle">Here's what's happening with your complaints today</p>
          </div>
          <Link to="/report" className="btn btn-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
            Report New Issue
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="dashboard-stats">
          {stats.map((s, i) => (
            <div key={i} className="dash-stat-card" style={{ '--stat-color': s.color, '--stat-bg': s.bg }}>
              <div className="dash-stat-icon">{s.icon}</div>
              <div className="dash-stat-info">
                <div className="dash-stat-value">{s.value}</div>
                <div className="dash-stat-label">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="dashboard-grid">
          {/* Recent Complaints */}
          <div className="dashboard-card dashboard-card-wide">
            <div className="dashboard-card-header">
              <h3>Recent Complaints</h3>
              <Link to="/my-complaints" className="dashboard-view-all">View All →</Link>
            </div>
            <div className="complaint-list">
              {citizenComplaints.slice(0, 4).map(c => (
                <Link key={c.id} to={`/complaint/${c.id}`} className="complaint-list-item">
                  <div className="complaint-list-icon">{MOCK_COMPLAINTS.find(x=>x.category===c.category)? {'pothole':'🕳️','garbage':'🗑️','water_leak':'💧','streetlight':'💡','drainage':'🚿','traffic_signal':'🚦'}[c.category] || '📋' : '📋'}</div>
                  <div className="complaint-list-info">
                    <div className="complaint-list-title">{c.title}</div>
                    <div className="complaint-list-meta">{c.id} · {new Date(c.createdAt).toLocaleDateString()}</div>
                  </div>
                  <span className="badge" style={{ background: COMPLAINT_STATUSES[c.status]?.bg, color: COMPLAINT_STATUSES[c.status]?.color }}>
                    {COMPLAINT_STATUSES[c.status]?.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div className="dashboard-card">
            <div className="dashboard-card-header">
              <h3>Notifications</h3>
              <Link to="/notifications" className="dashboard-view-all">View All →</Link>
            </div>
            <div className="notification-list">
              {notifications.map(n => (
                <div key={n.id} className={`notification-item ${!n.read ? 'notification-unread' : ''}`}>
                  <span className="notification-icon">{n.icon}</span>
                  <div className="notification-content">
                    <div className="notification-title">{n.title}</div>
                    <div className="notification-message">{n.message}</div>
                    <div className="notification-time">{n.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="dashboard-card">
            <h3 style={{marginBottom: 'var(--space-4)'}}>Quick Actions</h3>
            <div className="quick-actions">
              <Link to="/report" className="quick-action-btn">
                <span>📝</span> Report Issue
              </Link>
              <Link to="/track" className="quick-action-btn">
                <span>🔍</span> Track Complaint
              </Link>
              <Link to="/my-complaints" className="quick-action-btn">
                <span>📊</span> My Complaints
              </Link>
              <Link to="/profile" className="quick-action-btn">
                <span>👤</span> Edit Profile
              </Link>
            </div>
          </div>

          {/* Achievements */}
          <div className="dashboard-card dashboard-card-wide">
            <h3 style={{marginBottom: 'var(--space-4)'}}>Achievements</h3>
            <div className="achievements-grid">
              {['🏆 First Report', '⭐ Community Champion', '🎯 10 Issues Reported', '💪 Problem Solver'].map((a, i) => (
                <div key={i} className={`achievement-badge ${i < 3 ? 'achievement-earned' : 'achievement-locked'}`}>
                  {a}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
