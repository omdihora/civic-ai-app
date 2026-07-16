import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { MOCK_COMPLAINTS, COMPLAINT_STATUSES } from '../../services/mockData';
import DashboardSidebar from '../../components/layout/DashboardSidebar';
import api from '../../services/api';
import '../Dashboard.css';

export default function OfficerComplaintManager() {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState(
    MOCK_COMPLAINTS.filter(c => c.department === user?.department || c.department === 'Roads & Infrastructure')
  );
  const [statusFilter, setStatusFilter] = useState('all');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Handle status update
  const handleUpdateStatus = async (id, newStatus) => {
    setComplaints(prev =>
      prev.map(c => {
        if (c.id === id) {
          const updatedTimeline = [
            ...c.timeline,
            { stage: newStatus, date: new Date().toISOString(), note: `Status updated by Officer ${user?.name || ''}` }
          ];
          return { ...c, status: newStatus, timeline: updatedTimeline, updatedAt: new Date().toISOString() };
        }
        return c;
      })
    );
    await api.updateComplaintStatus(id, newStatus, `Status updated by Officer ${user?.name || ''}`);
  };

  const filteredComplaints = complaints.filter(c => {
    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
    const matchesSeverity = severityFilter === 'all' || c.severity === severityFilter;
    const matchesSearch = c.id.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
      c.title.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase().trim());
    return matchesStatus && matchesSeverity && matchesSearch;
  });

  const getSeverityBadgeStyle = (sev) => {
    switch (sev) {
      case 'critical': return { background: '#FEE2E2', color: '#DC2626', fontWeight: 'bold' };
      case 'high': return { background: '#FFF7ED', color: '#EA580C' };
      case 'medium': return { background: '#FEF3C7', color: '#D97706' };
      default: return { background: '#ECFDF5', color: '#059669' };
    }
  };

  return (
    <div className="dashboard-layout">
      <DashboardSidebar />
      <main className="dashboard-main">
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-greeting">Manage <span className="gradient-text">Complaints</span></h1>
            <p className="dashboard-subtitle">Review, assign, and update civic issues reported for your department</p>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="dashboard-card" style={{ marginBottom: 'var(--space-6)' }}>
          <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
              {/* Status Select */}
              <div className="input-group" style={{ minWidth: '150px' }}>
                <select 
                  className="input" 
                  value={statusFilter} 
                  onChange={(e) => setStatusFilter(e.target.value)}
                  style={{ padding: 'var(--space-2) var(--space-4)' }}
                >
                  <option value="all">All Statuses</option>
                  <option value="submitted">Submitted</option>
                  <option value="assigned">Assigned</option>
                  <option value="reviewing">Under Review</option>
                  <option value="in_progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                </select>
              </div>

              {/* Severity Select */}
              <div className="input-group" style={{ minWidth: '150px' }}>
                <select 
                  className="input" 
                  value={severityFilter} 
                  onChange={(e) => setSeverityFilter(e.target.value)}
                  style={{ padding: 'var(--space-2) var(--space-4)' }}
                >
                  <option value="all">All Severities</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
            </div>

            {/* Search */}
            <div style={{ display: 'flex', gap: 'var(--space-2)', width: '100%', maxWidth: '300px' }}>
              <input
                className="input"
                type="text"
                placeholder="Search complaint..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ padding: 'var(--space-2) var(--space-4)' }}
              />
            </div>
          </div>
        </div>

        {/* Complaint Table */}
        <div className="dashboard-card">
          {filteredComplaints.length === 0 ? (
            <div className="tracking-not-found" style={{ padding: 'var(--space-12) 0', textAlign: 'center' }}>
              <div className="tracking-not-found-icon" style={{ fontSize: '3rem', marginBottom: 'var(--space-4)' }}>📋</div>
              <h3>No Complaints Assigned</h3>
              <p>There are no complaints matching your filter criteria in your department queue.</p>
            </div>
          ) : (
            <div className="officer-complaint-table" style={{ marginTop: 0 }}>
              <div className="table-header" style={{ fontWeight: '600' }}>
                <span>ID</span>
                <span>Issue</span>
                <span>Severity</span>
                <span>Status</span>
                <span>Date</span>
                <span>Quick Update</span>
                <span>Action</span>
              </div>
              {filteredComplaints.map(c => (
                <div key={c.id} className="table-row">
                  <span className="table-cell-id">{c.id}</span>
                  <span className="table-cell-title" style={{ fontWeight: '500' }}>
                    {c.title.length > 50 ? `${c.title.substring(0, 50)}...` : c.title}
                  </span>
                  <span>
                    <span className="badge" style={getSeverityBadgeStyle(c.severity)}>
                      {c.severity}
                    </span>
                  </span>
                  <span>
                    <span className="badge" style={{ background: COMPLAINT_STATUSES[c.status]?.bg, color: COMPLAINT_STATUSES[c.status]?.color }}>
                      {COMPLAINT_STATUSES[c.status]?.label}
                    </span>
                  </span>
                  <span className="table-cell-date">{new Date(c.createdAt).toLocaleDateString()}</span>
                  <span>
                    <select
                      className="input"
                      value={c.status}
                      onChange={(e) => handleUpdateStatus(c.id, e.target.value)}
                      style={{ padding: '2px 8px', fontSize: 'var(--text-xs)', width: 'auto', display: 'inline-block' }}
                    >
                      <option value="submitted">Submitted</option>
                      <option value="assigned">Assigned</option>
                      <option value="reviewing">Under Review</option>
                      <option value="in_progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                    </select>
                  </span>
                  <span>
                    <Link to={`/complaint/${c.id}`} className="btn btn-sm btn-ghost">
                      Details
                    </Link>
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
