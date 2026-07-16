import { useState } from 'react';
import { MOCK_NOTIFICATIONS } from '../../services/mockData';
import DashboardSidebar from '../../components/layout/DashboardSidebar';
import '../Dashboard.css';

export default function NotificationsCenter() {
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const [filter, setFilter] = useState('all');

  const markAllRead = () => setNotifications(prev => prev.map(n => ({...n, read: true})));
  const filtered = filter === 'all' ? notifications : filter === 'unread' ? notifications.filter(n => !n.read) : notifications.filter(n => n.type === filter);

  return (
    <div className="dashboard-layout">
      <DashboardSidebar />
      <main className="dashboard-main">
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-greeting">Notifications</h1>
            <p className="dashboard-subtitle">{notifications.filter(n => !n.read).length} unread notifications</p>
          </div>
          <button className="btn btn-secondary" onClick={markAllRead}>Mark All Read</button>
        </div>

        <div className="dashboard-card">
          <div className="filter-tabs" style={{marginBottom: 'var(--space-5)'}}>
            {['all', 'unread', 'status_update', 'department', 'announcement'].map(f => (
              <button key={f} className={`filter-tab ${filter === f ? 'filter-tab-active' : ''}`} onClick={() => setFilter(f)}>
                {f === 'all' ? 'All' : f === 'status_update' ? 'Updates' : f === 'unread' ? 'Unread' : f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <div className="notification-list">
            {filtered.length === 0 ? (
              <div style={{textAlign:'center', padding:'var(--space-12)', color:'var(--gray-400)'}}>
                <div style={{fontSize:'2rem', marginBottom:'var(--space-3)'}}>🔔</div>
                <p>No notifications to show</p>
              </div>
            ) : filtered.map(n => (
              <div key={n.id} className={`notification-item ${!n.read ? 'notification-unread' : ''}`}
                onClick={() => setNotifications(prev => prev.map(x => x.id === n.id ? {...x, read: true} : x))}
                style={{cursor: 'pointer'}}>
                <span className="notification-icon">{n.icon}</span>
                <div className="notification-content">
                  <div className="notification-title">{n.title}</div>
                  <div className="notification-message">{n.message}</div>
                  <div className="notification-time">{n.time}</div>
                </div>
                {!n.read && <span style={{width:8, height:8, borderRadius:'50%', background:'var(--civic-blue)', flexShrink:0}}></span>}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
