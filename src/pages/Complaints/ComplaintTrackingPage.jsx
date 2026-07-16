import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MOCK_COMPLAINTS, COMPLAINT_STATUSES } from '../../services/mockData';
import { getSeverityInfo } from '../../services/aiService';
import DashboardSidebar from '../../components/layout/DashboardSidebar';
import { useAuth } from '../../context/AuthContext';
import './Complaints.css';

const TRACKING_STAGES = [
  { key: 'submitted', label: 'Complaint Submitted', icon: '📝', desc: 'Your complaint has been received' },
  { key: 'ai_verified', label: 'AI Verification', icon: '🤖', desc: 'AI has analyzed and classified your complaint' },
  { key: 'assigned', label: 'Department Assigned', icon: '🏛️', desc: 'Routed to the appropriate government department' },
  { key: 'reviewing', label: 'Officer Review', icon: '👤', desc: 'An officer is reviewing your complaint' },
  { key: 'in_progress', label: 'Work In Progress', icon: '🔧', desc: 'Repair/resolution work has started' },
  { key: 'resolved', label: 'Resolved', icon: '✅', desc: 'The issue has been resolved' },
  { key: 'feedback', label: 'Citizen Feedback', icon: '⭐', desc: 'Please rate the resolution' },
];

export default function ComplaintTrackingPage() {
  const { isAuthenticated } = useAuth();
  const [searchId, setSearchId] = useState('');
  const [complaint, setComplaint] = useState(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const found = MOCK_COMPLAINTS.find(c => c.id.toLowerCase() === searchId.toLowerCase().trim());
    setComplaint(found || null);
    setSearched(true);
  };

  const handleQuickLoad = (id) => {
    setSearchId(id);
    const found = MOCK_COMPLAINTS.find(c => c.id === id);
    setComplaint(found || null);
    setSearched(true);
  };

  const currentStageIndex = complaint ? TRACKING_STAGES.findIndex(s => s.key === complaint.status) : -1;
  const severity = complaint ? getSeverityInfo(complaint.severity) : null;

  const Wrapper = isAuthenticated ? ({ children }) => (
    <div className="dashboard-layout"><DashboardSidebar /><main className="dashboard-main">{children}</main></div>
  ) : ({ children }) => (
    <div style={{paddingTop: 'var(--navbar-height)', minHeight: '100vh', background: 'var(--gray-25)'}}>
      <div className="container" style={{paddingTop: 'var(--space-8)', paddingBottom: 'var(--space-8)'}}>{children}</div>
    </div>
  );

  return (
    <Wrapper>
      <div className="tracking-page">
        <div className="report-header">
          <h1>Track <span className="gradient-text">Complaint</span></h1>
          <p>Enter your complaint ID to view real-time status and updates</p>
        </div>

        <form onSubmit={handleSearch} className="tracking-search">
          <input
            className="input tracking-input"
            placeholder="Enter Complaint ID (e.g., CMP-2024-001)"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            id="tracking-search-input"
          />
          <button type="submit" className="btn btn-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            Track
          </button>
        </form>

        <div className="tracking-quick-ids">
          <span>Try: </span>
          {MOCK_COMPLAINTS.slice(0, 4).map(c => (
            <button key={c.id} className="quick-id-btn" onClick={() => handleQuickLoad(c.id)}>{c.id}</button>
          ))}
        </div>

        {searched && !complaint && (
          <div className="tracking-not-found">
            <div className="tracking-not-found-icon">🔍</div>
            <h3>Complaint Not Found</h3>
            <p>No complaint found with ID "{searchId}". Please check the ID and try again.</p>
          </div>
        )}

        {complaint && (
          <div className="tracking-result animate-fade-in-up">
            {/* Complaint Summary */}
            <div className="tracking-summary glass-card">
              <div className="tracking-summary-header">
                <div>
                  <span className="tracking-id">{complaint.id}</span>
                  <h3 className="tracking-title">{complaint.title}</h3>
                </div>
                <span className="badge" style={{background: COMPLAINT_STATUSES[complaint.status]?.bg, color: COMPLAINT_STATUSES[complaint.status]?.color, fontSize: 'var(--text-sm)', padding: 'var(--space-2) var(--space-4)'}}>
                  {COMPLAINT_STATUSES[complaint.status]?.label}
                </span>
              </div>
              <div className="tracking-meta-grid">
                <div className="tracking-meta-item">
                  <span className="tracking-meta-label">Category</span>
                  <span className="tracking-meta-value">{complaint.category.replace('_', ' ')}</span>
                </div>
                <div className="tracking-meta-item">
                  <span className="tracking-meta-label">Severity</span>
                  <span className="tracking-meta-value" style={{color: severity?.color}}>{severity?.icon} {severity?.label}</span>
                </div>
                <div className="tracking-meta-item">
                  <span className="tracking-meta-label">Department</span>
                  <span className="tracking-meta-value">{complaint.department}</span>
                </div>
                <div className="tracking-meta-item">
                  <span className="tracking-meta-label">AI Confidence</span>
                  <span className="tracking-meta-value">{complaint.aiConfidence}%</span>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="tracking-timeline-section">
              <h3>Complaint Lifecycle</h3>
              <div className="tracking-timeline">
                {TRACKING_STAGES.map((stage, i) => {
                  const timelineEntry = complaint.timeline?.find(t => t.stage === stage.key);
                  const isCompleted = i <= currentStageIndex;
                  const isCurrent = i === currentStageIndex;

                  return (
                    <div key={stage.key} className={`timeline-item ${isCompleted ? 'timeline-completed' : ''} ${isCurrent ? 'timeline-current' : ''}`}>
                      <div className="timeline-marker">
                        <div className="timeline-dot">{isCompleted ? stage.icon : i + 1}</div>
                        {i < TRACKING_STAGES.length - 1 && <div className="timeline-line"></div>}
                      </div>
                      <div className="timeline-content">
                        <div className="timeline-label">{stage.label}</div>
                        <div className="timeline-desc">{timelineEntry?.note || stage.desc}</div>
                        {timelineEntry && <div className="timeline-date">{new Date(timelineEntry.date).toLocaleString()}</div>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </Wrapper>
  );
}
