import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { MOCK_COMPLAINTS, COMPLAINT_STATUSES, DEPT_PERFORMANCE, MONTHLY_STATS, CATEGORY_STATS } from '../../services/mockData';
import DashboardSidebar from '../../components/layout/DashboardSidebar';
import '../Dashboard.css';

export default function OfficerDashboard() {
  const { user } = useAuth();
  const [complaints] = useState(MOCK_COMPLAINTS);
  const [filter, setFilter] = useState('all');

  const deptComplaints = complaints.filter(
    c => c.department === user?.department || c.department === 'Roads & Infrastructure'
  );

  const filtered = filter === 'all' ? deptComplaints : deptComplaints.filter(c => c.status === filter);

  const assignedCount = deptComplaints.filter(c => c.status === 'assigned' || c.status === 'reviewing' || c.status === 'submitted').length;
  const inProgressCount = deptComplaints.filter(c => c.status === 'in_progress').length;
  const resolvedCount = deptComplaints.filter(c => c.status === 'resolved').length;

  const stats = [
    { label: 'Assigned', value: assignedCount, icon: '📋', color: '#2563EB', bg: '#EFF6FF' },
    { label: 'In Progress', value: inProgressCount, icon: '🔧', color: '#F59E0B', bg: '#FFFBEB' },
    { label: 'Resolved (Month)', value: resolvedCount, icon: '✅', color: '#10B981', bg: '#ECFDF5' },
    { label: 'Avg. Resolution', value: '4.2d', icon: '⏱️', color: '#7C3AED', bg: '#F5F3FF' },
  ];

  const potholesCount = deptComplaints.filter(c => c.category === 'pothole' || c.category === 'road_damage').length;
  const waterCount = deptComplaints.filter(c => c.category === 'water_leak' || c.category === 'drainage').length;
  const garbageCount = deptComplaints.filter(c => c.category === 'garbage' || c.category === 'illegal_dump').length;
  const lightsCount = deptComplaints.filter(c => c.category === 'streetlight').length;
  const trafficCount = deptComplaints.filter(c => c.category === 'traffic_signal').length;

  const workloadData = [
    { label: 'Potholes & Roads', count: potholesCount, max: Math.max(10, potholesCount), color: '#2563EB' },
    { label: 'Water & Drainage', count: waterCount, max: Math.max(10, waterCount), color: '#0D9488' },
    { label: 'Garbage & Sanitation', count: garbageCount, max: Math.max(10, garbageCount), color: '#F59E0B' },
    { label: 'Streetlights', count: lightsCount, max: Math.max(10, lightsCount), color: '#7C3AED' },
    { label: 'Traffic Signals', count: trafficCount, max: Math.max(10, trafficCount), color: '#EF4444' }
  ];

  return (
    <div className="dashboard-layout">
      <DashboardSidebar />
      <main className="dashboard-main">
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-greeting">Officer Dashboard <span className="gradient-text">{user?.department || 'Department'}</span></h1>
            <p className="dashboard-subtitle">Manage assigned complaints and track department performance</p>
          </div>
        </div>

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

        {/* Complaint Queue */}
        <div className="dashboard-card">
          <div className="dashboard-card-header">
            <h3>Complaint Queue</h3>
            <div className="filter-tabs">
              {['all', 'submitted', 'assigned', 'in_progress', 'resolved'].map(f => (
                <button key={f} className={`filter-tab ${filter === f ? 'filter-tab-active' : ''}`} onClick={() => setFilter(f)}>
                  {f === 'all' ? 'All' : COMPLAINT_STATUSES[f]?.label || f}
                </button>
              ))}
            </div>
          </div>
          <div className="officer-complaint-table">
            <div className="table-header">
              <span>ID</span><span>Issue</span><span>Category</span><span>Severity</span><span>Status</span><span>Date</span><span>Action</span>
            </div>
            {filtered.map(c => (
              <div key={c.id} className="table-row">
                <span className="table-cell-id">{c.id}</span>
                <span className="table-cell-title">{c.title.substring(0, 40)}...</span>
                <span><span className="badge badge-gray">{c.category.replace('_',' ')}</span></span>
                <span><span className="badge" style={{background: c.severity==='critical'?'#FEE2E2':c.severity==='high'?'#FFF7ED':'#FEF3C7', color: c.severity==='critical'?'#DC2626':c.severity==='high'?'#EA580C':'#D97706'}}>{c.severity}</span></span>
                <span><span className="badge" style={{background:COMPLAINT_STATUSES[c.status]?.bg, color:COMPLAINT_STATUSES[c.status]?.color}}>{COMPLAINT_STATUSES[c.status]?.label}</span></span>
                <span className="table-cell-date">{new Date(c.createdAt).toLocaleDateString()}</span>
                <span><Link to={`/complaint/${c.id}`} className="btn btn-sm btn-ghost">View</Link></span>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Section */}
        <div className="dashboard-grid">
          <div className="dashboard-card">
            <h3 style={{marginBottom:'var(--space-4)'}}>AI Recommendations</h3>
            <div className="ai-recommendations">
              <div className="ai-rec-item">
                <span className="ai-rec-icon">⚡</span>
                <div>
                  <strong>Priority Alert</strong>
                  <p>CMP-2024-003 (Water Pipeline Burst) requires immediate attention - Critical severity</p>
                </div>
              </div>
              <div className="ai-rec-item">
                <span className="ai-rec-icon">📊</span>
                <div>
                  <strong>Pattern Detected</strong>
                  <p>3 pothole complaints from MG Road area in past week - consider area-wide survey</p>
                </div>
              </div>
              <div className="ai-rec-item">
                <span className="ai-rec-icon">⏰</span>
                <div>
                  <strong>SLA Warning</strong>
                  <p>CMP-2024-004 approaching resolution deadline (2 days remaining)</p>
                </div>
              </div>
            </div>
          </div>
          <div className="dashboard-card">
            <h3 style={{marginBottom:'var(--space-4)'}}>Workload Distribution</h3>
            <div className="workload-bars">
              {workloadData.map((w,i) => (
                <div key={i} className="workload-item">
                  <div className="workload-label"><span>{w.label}</span><span>{w.count}</span></div>
                  <div className="workload-bar-bg">
                    <div className="workload-bar-fill" style={{width:`${(w.count/w.max)*100}%`, background:w.color}}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
