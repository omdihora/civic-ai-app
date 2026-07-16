import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { MOCK_COMPLAINTS, COMPLAINT_STATUSES } from '../../services/mockData';
import DashboardSidebar from '../../components/layout/DashboardSidebar';
import '../Dashboard.css';

export default function CitizenComplaints() {
  const { user } = useAuth();
  const [complaints] = useState(MOCK_COMPLAINTS.filter(c => c.citizenId === user?.id || c.citizenId === 'usr_001'));
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  const filteredComplaints = complaints.filter(c => {
    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
    const matchesSearch = c.id.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
      c.title.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase().trim());
    return matchesStatus && matchesSearch;
  });

  const getCategoryIcon = (cat) => {
    const icons = {
      pothole: '🕳️',
      garbage: '🗑️',
      water_leak: '💧',
      streetlight: '💡',
      drainage: '🚿',
      traffic_signal: '🚦',
      road_damage: '🛣️',
      illegal_dump: '⚠️',
      fallen_tree: '🌳',
      noise: '🔊',
      encroachment: '🏗️',
      mosquito: '🦟'
    };
    return icons[cat] || '📋';
  };

  return (
    <div className="dashboard-layout">
      <DashboardSidebar />
      <main className="dashboard-main">
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-greeting">My <span className="gradient-text">Complaints</span></h1>
            <p className="dashboard-subtitle">Manage, track and review all your reported civic issues</p>
          </div>
          <Link to="/report" className="btn btn-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
            Report New Issue
          </Link>
        </div>

        {/* Filters and Search */}
        <div className="dashboard-card" style={{ marginBottom: 'var(--space-6)' }}>
          <div className="search-filter-container" style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="filter-tabs" style={{ margin: 0 }}>
              {['all', 'submitted', 'assigned', 'in_progress', 'resolved'].map(f => (
                <button
                  key={f}
                  className={`filter-tab ${statusFilter === f ? 'filter-tab-active' : ''}`}
                  onClick={() => setStatusFilter(f)}
                >
                  {f === 'all' ? 'All Complaints' : COMPLAINT_STATUSES[f]?.label || f}
                </button>
              ))}
            </div>
            
            <div style={{ display: 'flex', gap: 'var(--space-2)', width: '100%', maxWidth: '350px' }}>
              <input
                className="input"
                type="text"
                placeholder="Search by ID, title, description..."
                value={searchQuery}
                onChange={handleSearch}
                style={{ padding: 'var(--space-2) var(--space-4)' }}
              />
            </div>
          </div>
        </div>

        {/* Complaints List */}
        <div className="dashboard-card">
          {filteredComplaints.length === 0 ? (
            <div className="tracking-not-found" style={{ padding: 'var(--space-12) 0', textAlign: 'center' }}>
              <div className="tracking-not-found-icon" style={{ fontSize: '3rem', marginBottom: 'var(--space-4)' }}>📋</div>
              <h3>No Complaints Found</h3>
              <p>We couldn't find any complaints matching your criteria.</p>
            </div>
          ) : (
            <div className="complaints-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--space-4)' }}>
              {filteredComplaints.map(c => (
                <div key={c.id} className="glass-card" style={{ padding: 'var(--space-5)', border: '1px solid var(--gray-100)', position: 'relative' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                      <span style={{ fontSize: '1.5rem' }}>{getCategoryIcon(c.category)}</span>
                      <div>
                        <span className="badge badge-gray" style={{ fontSize: 'var(--text-xs)' }}>{c.id}</span>
                        <span style={{ marginLeft: 'var(--space-2)', fontSize: 'var(--text-xs)', color: 'var(--gray-500)' }}>
                          {new Date(c.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <span className="badge" style={{ background: COMPLAINT_STATUSES[c.status]?.bg, color: COMPLAINT_STATUSES[c.status]?.color }}>
                      {COMPLAINT_STATUSES[c.status]?.label}
                    </span>
                  </div>

                  <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-2)' }}>{c.title}</h3>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-600)', marginBottom: 'var(--space-4)', lineClamp: 2, WebkitLineClamp: 2, display: '-webkit-box', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {c.description}
                  </p>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-3)', paddingTop: 'var(--space-3)', borderTop: '1px solid var(--gray-100)' }}>
                    <div style={{ display: 'flex', gap: 'var(--space-4)', fontSize: 'var(--text-xs)', color: 'var(--gray-500)' }}>
                      <span>📍 {c.location.address.split(',')[0]}</span>
                      <span>🏛️ {c.department}</span>
                      {c.severity && (
                        <span style={{ 
                          color: c.severity === 'critical' ? 'var(--error-dark)' : c.severity === 'high' ? 'var(--warning-dark)' : 'var(--success-dark)',
                          fontWeight: 'var(--font-semibold)'
                        }}>
                          ⚠️ {c.severity.toUpperCase()}
                        </span>
                      )}
                    </div>
                    <Link to={`/complaint/${c.id}`} className="btn btn-sm btn-outline-primary">
                      Track Progress →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
