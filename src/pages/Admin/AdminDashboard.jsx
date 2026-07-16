import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { 
  MONTHLY_STATS, 
  CATEGORY_STATS, 
  DEPT_PERFORMANCE, 
  MOCK_COMPLAINTS, 
  PREDICTION_DATA,
  COMPLAINT_STATUSES,
  DEPARTMENTS
} from '../../services/mockData';
import DashboardSidebar from '../../components/layout/DashboardSidebar';
import '../Dashboard.css';

export default function AdminDashboard() {
  const location = useLocation();
  const path = location.pathname;

  // Mock User Directory Data
  const [usersList, setUsersList] = useState([
    { id: 'usr_001', name: 'Arjun Mehta', email: 'arjun.mehta@email.com', role: 'citizen', status: 'active', complaints: 12 },
    { id: 'usr_002', name: 'Priya Sharma', email: 'priya.sharma@gov.in', role: 'officer', status: 'active', department: 'Roads & Infrastructure' },
    { id: 'usr_003', name: 'Rajesh Kumar', email: 'rajesh.kumar@civicai.gov.in', role: 'admin', status: 'active' },
    { id: 'usr_004', name: 'Karan Singh', email: 'karan.s@email.com', role: 'citizen', status: 'active', complaints: 5 },
    { id: 'usr_005', name: 'Sunita Rao', email: 'sunita.rao@gov.in', role: 'officer', status: 'active', department: 'Sanitation & Waste' },
    { id: 'usr_006', name: 'Devendra Pal', email: 'd.pal@gov.in', role: 'officer', status: 'suspended', department: 'Water Supply & Drainage' }
  ]);

  // Mock Settings Config
  const [settings, setSettings] = useState({
    aiAutoRouting: true,
    cvConfidenceThreshold: 85,
    nlpSeverityRouting: true,
    notificationSms: false,
    notificationEmail: true,
    slaPotholeDays: 5,
    slaWaterHours: 12
  });

  const [activeTab, setActiveTab] = useState('overview');

  // Stats for the Command Center Overview
  const totalComplaintsNum = 5080 + MOCK_COMPLAINTS.length;
  const resolvedComplaintsNum = 4518 + MOCK_COMPLAINTS.filter(c => c.status === 'resolved' || c.status === 'closed').length;
  const activeComplaintsNum = totalComplaintsNum - resolvedComplaintsNum;

  const stats = [
    { label: 'Total Complaints', value: totalComplaintsNum.toLocaleString(), change: '+12%', icon: '📋', color: '#2563EB', bg: '#EFF6FF', up: true },
    { label: 'Resolved', value: resolvedComplaintsNum.toLocaleString(), change: '+8%', icon: '✅', color: '#10B981', bg: '#ECFDF5', up: true },
    { label: 'Active Cases', value: activeComplaintsNum.toLocaleString(), change: '-5%', icon: '⏳', color: '#F59E0B', bg: '#FFFBEB', up: false },
    { label: 'Satisfaction', value: '94%', change: '+2%', icon: '⭐', color: '#7C3AED', bg: '#F5F3FF', up: true },
    { label: 'AI Accuracy', value: '96%', change: '+1%', icon: '🤖', color: '#0D9488', bg: '#F0FDFA', up: true },
    { label: 'Departments', value: '8', change: '', icon: '🏛️', color: '#EC4899', bg: '#FDF2F8', up: true },
  ];

  const handleToggleUserStatus = (userId) => {
    setUsersList(prev =>
      prev.map(u => u.id === userId ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' } : u)
    );
  };

  const handleRoleChange = (userId, newRole) => {
    setUsersList(prev =>
      prev.map(u => u.id === userId ? { ...u, role: newRole } : u)
    );
  };

  const handleSettingToggle = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSettingValueChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: parseInt(value) || value }));
  };

  // Render Sub-Views based on path
  const renderViewContent = () => {
    if (path === '/admin/complaints') {
      return (
        <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr' }}>
          <div className="dashboard-card">
            <div className="dashboard-card-header" style={{ marginBottom: 'var(--space-6)' }}>
              <h3>City-wide Complaints Registry</h3>
              <span className="badge badge-blue">{MOCK_COMPLAINTS.length} complaints</span>
            </div>
            
            <div className="officer-complaint-table">
              <div className="table-header" style={{ fontWeight: '600' }}>
                <span>ID</span>
                <span>Title</span>
                <span>Category</span>
                <span>Department</span>
                <span>Status</span>
                <span>AI Conf.</span>
                <span>Action</span>
              </div>
              {MOCK_COMPLAINTS.map(c => (
                <div key={c.id} className="table-row">
                  <span className="table-cell-id">{c.id}</span>
                  <span className="table-cell-title" style={{ fontWeight: '500' }}>{c.title}</span>
                  <span><span className="badge badge-gray">{c.category.replace('_',' ')}</span></span>
                  <span>{c.department}</span>
                  <span>
                    <span className="badge" style={{ background: COMPLAINT_STATUSES[c.status]?.bg, color: COMPLAINT_STATUSES[c.status]?.color }}>
                      {COMPLAINT_STATUSES[c.status]?.label}
                    </span>
                  </span>
                  <span style={{ fontWeight: '500', color: 'var(--civic-teal-dark)' }}>{c.aiConfidence}%</span>
                  <span>
                    <Link to={`/complaint/${c.id}`} className="btn btn-sm btn-ghost">Inspect</Link>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (path === '/admin/users') {
      return (
        <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr' }}>
          <div className="dashboard-card">
            <div className="dashboard-card-header" style={{ marginBottom: 'var(--space-6)' }}>
              <h3>User Directory & Governance Roles</h3>
              <span className="badge badge-blue">{usersList.length} total users</span>
            </div>

            <div className="officer-complaint-table">
              <div className="table-header" style={{ fontWeight: '600' }}>
                <span>User ID</span>
                <span>Name</span>
                <span>Email</span>
                <span>Department / Activity</span>
                <span>Role</span>
                <span>Status</span>
                <span>Action</span>
              </div>
              {usersList.map(u => (
                <div key={u.id} className="table-row">
                  <span className="table-cell-id">{u.id}</span>
                  <span style={{ fontWeight: '500' }}>{u.name}</span>
                  <span>{u.email}</span>
                  <span>{u.department || (u.complaints ? `${u.complaints} complaints filed` : 'N/A')}</span>
                  <span>
                    <select
                      className="input"
                      value={u.role}
                      onChange={(e) => handleRoleChange(u.id, e.target.value)}
                      style={{ padding: '2px 8px', fontSize: 'var(--text-xs)', width: 'auto' }}
                    >
                      <option value="citizen">Citizen</option>
                      <option value="officer">Officer</option>
                      <option value="admin">Admin</option>
                    </select>
                  </span>
                  <span>
                    <span className="badge" style={{ 
                      background: u.status === 'active' ? 'var(--success-light)' : 'var(--error-light)',
                      color: u.status === 'active' ? 'var(--success-dark)' : 'var(--error-dark)'
                    }}>
                      {u.status}
                    </span>
                  </span>
                  <span>
                    <button 
                      onClick={() => handleToggleUserStatus(u.id)}
                      className={`btn btn-sm ${u.status === 'active' ? 'btn-ghost' : 'btn-outline-primary'}`}
                      style={{ color: u.status === 'active' ? 'var(--error)' : 'var(--success-dark)' }}
                    >
                      {u.status === 'active' ? 'Suspend' : 'Activate'}
                    </button>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (path === '/admin/departments') {
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
            {DEPARTMENTS.map(d => (
              <div key={d.id} className="dashboard-card hover-lift" style={{ position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
                  <span style={{ fontSize: '2rem' }}>{d.icon}</span>
                  <span className="badge badge-blue">{d.officers} Officers Active</span>
                </div>
                <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-2)' }}>{d.name}</h3>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)', color: 'var(--gray-500)', marginTop: 'var(--space-4)', paddingTop: 'var(--space-3)', borderTop: '1px solid var(--gray-100)' }}>
                  <span>Complaints: <strong>{d.complaints}</strong></span>
                  <span>Avg Response: <strong>{d.id % 2 === 0 ? '2.4 days' : '3.8 days'}</strong></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (path === '/admin/analytics') {
      return (
        <div className="dashboard-grid">
          {/* Monthly Trends Chart */}
          <div className="dashboard-card dashboard-card-wide">
            <div className="dashboard-card-header">
              <h3>Deep Analytics - Monthly Trends</h3>
              <span className="badge badge-blue">Annual View</span>
            </div>
            <div className="chart-container">
              <div className="bar-chart">
                {MONTHLY_STATS.map((m, i) => (
                  <div key={i} className="bar-group">
                    <div className="bar-pair">
                      <div className="bar bar-complaints" style={{height:`${(m.complaints/750)*100}%`}} title={`Filed: ${m.complaints}`}></div>
                      <div className="bar bar-resolved" style={{height:`${(m.resolved/750)*100}%`}} title={`Resolved: ${m.resolved}`}></div>
                    </div>
                    <span className="bar-label">{m.month}</span>
                  </div>
                ))}
              </div>
              <div className="chart-legend">
                <span><span className="legend-dot" style={{background:'var(--civic-blue)'}}></span> Filed Complaints</span>
                <span><span className="legend-dot" style={{background:'var(--success)'}}></span> Resolved Complaints</span>
              </div>
            </div>
          </div>

          {/* Category Distribution */}
          <div className="dashboard-card">
            <h3 style={{marginBottom:'var(--space-4)'}}>Category Distribution</h3>
            <div className="category-bars">
              {CATEGORY_STATS.map((c, i) => (
                <div key={i} className="category-item">
                  <div className="category-header">
                    <span>{c.name}</span>
                    <span className="category-pct">{c.value}%</span>
                  </div>
                  <div className="category-bar-bg">
                    <div className="category-bar-fill" style={{width:`${c.value*3}%`, background:`hsl(${220+i*25}, 70%, 55%)`}}></div>
                  </div>
                  <span className="category-count">{c.count.toLocaleString()} complaints</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (path === '/admin/settings') {
      return (
        <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))' }}>
          {/* AI Settings */}
          <div className="dashboard-card">
            <h3 style={{ marginBottom: 'var(--space-4)' }}>🤖 AI Platform Settings</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <strong style={{ fontSize: 'var(--text-sm)' }}>AI Automatic Dispatching</strong>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-500)' }}>Instantly assign department routing on submission</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={settings.aiAutoRouting} 
                  onChange={() => handleToggleSetting('aiAutoRouting')}
                  style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                <div style={{ display: 'flex', justify: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: 'var(--text-sm)' }}>Computer Vision Threshold</strong>
                  <span style={{ fontSize: 'var(--text-xs)', fontWeight: 'bold', color: 'var(--civic-blue)' }}>{settings.cvConfidenceThreshold}%</span>
                </div>
                <input 
                  type="range" 
                  min="50" 
                  max="99" 
                  value={settings.cvConfidenceThreshold} 
                  onChange={(e) => handleSettingValueChange('cvConfidenceThreshold', e.target.value)}
                  style={{ width: '100%', cursor: 'pointer' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <strong style={{ fontSize: 'var(--text-sm)' }}>NLP Severity Analyzer</strong>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-500)' }}>Automate queue priority calculation using description urgency</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={settings.nlpSeverityRouting} 
                  onChange={() => handleToggleSetting('nlpSeverityRouting')}
                  style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                />
              </div>
            </div>
          </div>

          {/* Operational SLA Settings */}
          <div className="dashboard-card">
            <h3 style={{ marginBottom: 'var(--space-4)' }}>⏱️ Operational SLA Deadlines</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <div className="input-group">
                <label className="input-label">Pothole Resolution Deadline (Days)</label>
                <input 
                  type="number" 
                  className="input" 
                  value={settings.slaPotholeDays} 
                  onChange={(e) => handleSettingValueChange('slaPotholeDays', e.target.value)} 
                />
              </div>

              <div className="input-group">
                <label className="input-label">Critical Water Supply Leak Resolution (Hours)</label>
                <input 
                  type="number" 
                  className="input" 
                  value={settings.slaWaterHours} 
                  onChange={(e) => handleSettingValueChange('slaWaterHours', e.target.value)} 
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'var(--space-4)' }}>
                <div>
                  <strong style={{ fontSize: 'var(--text-sm)' }}>Email Audit Alerts</strong>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-500)' }}>Send summary logs to municipal chief engineer</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={settings.notificationEmail} 
                  onChange={() => handleToggleSetting('notificationEmail')}
                  style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                />
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Default: Overview Dashboard
    return (
      <>
        <div className="dashboard-stats admin-stats">
          {stats.map((s, i) => (
            <div key={i} className="dash-stat-card" style={{ '--stat-color': s.color, '--stat-bg': s.bg }}>
              <div className="dash-stat-icon">{s.icon}</div>
              <div className="dash-stat-info">
                <div className="dash-stat-value">{s.value}</div>
                <div className="dash-stat-label">{s.label}</div>
                {s.change && <div className={`dash-stat-change ${s.up ? 'stat-up' : 'stat-down'}`}>{s.change}</div>}
              </div>
            </div>
          ))}
        </div>

        <div className="dashboard-grid">
          {/* Monthly Trends Chart */}
          <div className="dashboard-card dashboard-card-wide">
            <div className="dashboard-card-header">
              <h3>Monthly Complaint Trends</h3>
              <span className="badge badge-blue">2024</span>
            </div>
            <div className="chart-container">
              <div className="bar-chart">
                {MONTHLY_STATS.slice(6, 12).map((m, i) => (
                  <div key={i} className="bar-group">
                    <div className="bar-pair">
                      <div className="bar bar-complaints" style={{height:`${(m.complaints/750)*100}%`}} title={`Filed: ${m.complaints}`}></div>
                      <div className="bar bar-resolved" style={{height:`${(m.resolved/750)*100}%`}} title={`Resolved: ${m.resolved}`}></div>
                    </div>
                    <span className="bar-label">{m.month}</span>
                  </div>
                ))}
              </div>
              <div className="chart-legend">
                <span><span className="legend-dot" style={{background:'var(--civic-blue)'}}></span> Filed</span>
                <span><span className="legend-dot" style={{background:'var(--success)'}}></span> Resolved</span>
              </div>
            </div>
          </div>

          {/* Department Performance */}
          <div className="dashboard-card dashboard-card-wide">
            <h3 style={{marginBottom:'var(--space-4)'}}>Department Performance</h3>
            <div className="dept-table">
              <div className="dept-table-header">
                <span>Department</span><span>Resolved</span><span>Pending</span><span>Avg Time</span><span>Satisfaction</span>
              </div>
              {DEPT_PERFORMANCE.slice(0, 4).map((d, i) => (
                <div key={i} className="dept-table-row">
                  <span className="dept-name">{d.dept}</span>
                  <span className="dept-resolved">{d.resolved}</span>
                  <span className="dept-pending">{d.pending}</span>
                  <span>{d.avgTime}d</span>
                  <span>
                    <div className="satisfaction-bar-container">
                      <div className="satisfaction-bar" style={{width:`${d.satisfaction}%`, background: d.satisfaction >= 93 ? '#10B981' : d.satisfaction >= 90 ? '#F59E0B' : '#EF4444'}}></div>
                      <span>{d.satisfaction}%</span>
                    </div>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Predictive Insights Preview */}
          <div className="dashboard-card">
            <div className="dashboard-card-header">
              <h3>🔮 Predictive Insights</h3>
              <Link to="/admin/predictions" className="dashboard-view-all">Full Report →</Link>
            </div>
            <div className="prediction-preview">
              {PREDICTION_DATA.infrastructureRisk.slice(0, 3).map((p, i) => (
                <div key={i} className="prediction-item">
                  <div className="prediction-risk" style={{background: p.risk === 'Critical' ? '#FEE2E2' : p.risk === 'High' ? '#FFF7ED' : '#FEF3C7', color: p.risk === 'Critical' ? '#DC2626' : p.risk === 'High' ? '#EA580C' : '#D97706'}}>{p.risk}</div>
                  <div className="prediction-info">
                    <strong>{p.area}</strong>
                    <p style={{ fontSize: 'var(--text-xs)' }}>{p.prediction}</p>
                    <span className="prediction-confidence">Confidence: {p.confidence}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </>
    );
  };

  const handleToggleSetting = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const getPageHeaderInfo = () => {
    switch (path) {
      case '/admin/complaints':
        return {
          title: 'All Civic Complaints',
          subtitle: 'Audit, search, and track citizen issues citywide'
        };
      case '/admin/users':
        return {
          title: 'User Management',
          subtitle: 'Manage system access, assign roles, and handle accounts'
        };
      case '/admin/departments':
        return {
          title: 'Departments Performance',
          subtitle: 'Overview of officer workloads and response metrics across branches'
        };
      case '/admin/analytics':
        return {
          title: 'Deep City Analytics',
          subtitle: 'Review monthly filing trends and issue category distributions'
        };
      case '/admin/settings':
        return {
          title: 'Control Center Settings',
          subtitle: 'Adjust SLA metrics, AI dispatch rules, and automated reporting thresholds'
        };
      default:
        return {
          title: 'Admin Command Center',
          subtitle: 'City-wide analytics, AI insights, and governance overview'
        };
    }
  };

  const headerInfo = getPageHeaderInfo();

  return (
    <div className="dashboard-layout">
      <DashboardSidebar />
      <main className="dashboard-main">
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-greeting">
              {headerInfo.title.includes('Command Center') ? (
                <>Admin <span className="gradient-text">Command Center</span></>
              ) : (
                headerInfo.title
              )}
            </h1>
            <p className="dashboard-subtitle">{headerInfo.subtitle}</p>
          </div>
        </div>

        {renderViewContent()}
      </main>
    </div>
  );
}
