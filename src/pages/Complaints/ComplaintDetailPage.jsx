import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MOCK_COMPLAINTS, COMPLAINT_STATUSES } from '../../services/mockData';
import { getSeverityInfo } from '../../services/aiService';
import DashboardSidebar from '../../components/layout/DashboardSidebar';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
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

export default function ComplaintDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  
  const [complaint, setComplaint] = useState(null);
  const [messages, setMessages] = useState([
    { id: 1, sender: 'System AI', text: 'Complaint analyzed. Routed to Roads & Infrastructure Department with 94% confidence.', time: 'Dec 1, 10:31 AM', isAi: true },
    { id: 2, sender: 'Officer Priya Sharma', text: 'Site inspection is scheduled for tomorrow. We will update the status once assessment is complete.', time: 'Dec 2, 9:05 AM', isAi: false },
    { id: 3, sender: 'Officer Priya Sharma', text: 'Contractor has been dispatched to perform repair work on the pothole.', time: 'Dec 3, 2:30 PM', isAi: false }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [userRating, setUserRating] = useState(0);
  const [userFeedback, setUserFeedback] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  useEffect(() => {
    const found = MOCK_COMPLAINTS.find(c => c.id.toLowerCase() === id?.toLowerCase());
    if (found) {
      setComplaint(found);
      // Generate some custom chat messages if it's not the first mock complaint
      if (found.id !== 'CMP-2024-001') {
        setMessages([
          { id: 1, sender: 'System AI', text: `Automated analysis completed. Assigned to ${found.department} department.`, time: new Date(found.createdAt).toLocaleString(), isAi: true }
        ]);
      }
    }
  }, [id]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const msg = {
      id: Date.now(),
      sender: user?.name || 'Citizen',
      text: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isAi: false
    };

    setMessages(prev => [...prev, msg]);
    setNewMessage('');

    // Simulate department reply after 2 seconds
    setTimeout(() => {
      const reply = {
        id: Date.now() + 1,
        sender: complaint?.officerName || 'Department Officer',
        text: 'Thank you for your update. Our field team has been notified.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isAi: false
      };
      setMessages(prev => [...prev, reply]);
    }, 2000);
  };

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    setFeedbackSubmitted(true);
  };

  if (!complaint) {
    return (
      <div style={{ paddingTop: 'var(--navbar-height)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--gray-25)' }}>
        <div style={{ textAlign: 'center' }}>
          <h2>Loading complaint details...</h2>
          <Link to="/" style={{ color: 'var(--civic-blue)', marginTop: 'var(--space-4)', display: 'inline-block' }}>Back to Home</Link>
        </div>
      </div>
    );
  }

  const currentStageIndex = TRACKING_STAGES.findIndex(s => s.key === complaint.status);
  const severity = getSeverityInfo(complaint.severity);

  const MainContent = () => (
    <div className="tracking-result" style={{ maxWidth: '1000px', margin: '0 auto', paddingBottom: 'var(--space-12)' }}>
      {/* Back navigation */}
      <div style={{ marginBottom: 'var(--space-4)' }}>
        <button 
          onClick={() => navigate(-1)} 
          className="btn btn-sm btn-ghost" 
          style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', paddingLeft: 0 }}
        >
          ← Back
        </button>
      </div>

      {/* Complaint Summary */}
      <div className="tracking-summary glass-card" style={{ marginBottom: 'var(--space-6)', padding: 'var(--space-6)' }}>
        <div className="tracking-summary-header" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
          <div>
            <span className="tracking-id" style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-500)', fontWeight: 'var(--font-semibold)' }}>{complaint.id}</span>
            <h2 style={{ fontSize: 'var(--text-2xl)', marginTop: 'var(--space-1)' }}>{complaint.title}</h2>
          </div>
          <span className="badge" style={{ background: COMPLAINT_STATUSES[complaint.status]?.bg, color: COMPLAINT_STATUSES[complaint.status]?.color, fontSize: 'var(--text-sm)', padding: 'var(--space-2) var(--space-4)' }}>
            {COMPLAINT_STATUSES[complaint.status]?.label}
          </span>
        </div>

        <div className="tracking-meta-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-4)' }}>
          <div className="tracking-meta-item">
            <span className="tracking-meta-label" style={{ display: 'block', fontSize: 'var(--text-xs)', color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--space-1)' }}>Category</span>
            <span className="tracking-meta-value" style={{ fontWeight: '500' }}>{complaint.category.replace('_', ' ')}</span>
          </div>
          <div className="tracking-meta-item">
            <span className="tracking-meta-label" style={{ display: 'block', fontSize: 'var(--text-xs)', color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--space-1)' }}>Severity</span>
            <span className="tracking-meta-value" style={{ color: severity?.color, fontWeight: '600' }}>{severity?.icon} {severity?.label}</span>
          </div>
          <div className="tracking-meta-item">
            <span className="tracking-meta-label" style={{ display: 'block', fontSize: 'var(--text-xs)', color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--space-1)' }}>Department</span>
            <span className="tracking-meta-value" style={{ fontWeight: '500' }}>{complaint.department}</span>
          </div>
          <div className="tracking-meta-item">
            <span className="tracking-meta-label" style={{ display: 'block', fontSize: 'var(--text-xs)', color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--space-1)' }}>Assigned Officer</span>
            <span className="tracking-meta-value" style={{ fontWeight: '500' }}>{complaint.officerName || 'Assigning...'}</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--space-6)' }}>
        {/* Detail Body */}
        <div className="dashboard-card">
          <h3 style={{ marginBottom: 'var(--space-3)' }}>Description</h3>
          <p style={{ color: 'var(--gray-700)', lineHeight: 'var(--leading-relaxed)', marginBottom: 'var(--space-6)' }}>{complaint.description}</p>
          
          <h3 style={{ marginBottom: 'var(--space-3)' }}>Location & Map</h3>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-500)', marginBottom: 'var(--space-4)' }}>📍 {complaint.location.address}</p>
          <div className="map-placeholder" style={{ height: '250px', background: '#F3F4F6' }}>
            <div className="map-visual">
              <div className="map-pin">📍</div>
              <div className="map-coords" style={{ background: 'var(--white)', padding: '2px 8px', borderRadius: '4px', border: '1px solid var(--gray-200)' }}>
                Lat: {complaint.location.lat.toFixed(4)}, Lng: {complaint.location.lng.toFixed(4)}
              </div>
              <div className="map-grid-lines"></div>
            </div>
          </div>
        </div>

        {/* Timeline & Feedback */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-6)' }}>
          {/* Lifecycle timeline */}
          <div className="dashboard-card">
            <h3 style={{ marginBottom: 'var(--space-4)' }}>Complaint Lifecycle</h3>
            <div className="tracking-timeline" style={{ margin: 0 }}>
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
                      <div className="timeline-label" style={{ fontWeight: '600', fontSize: 'var(--text-sm)' }}>{stage.label}</div>
                      <div className="timeline-desc" style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-500)' }}>{timelineEntry?.note || stage.desc}</div>
                      {timelineEntry && <div className="timeline-date" style={{ fontSize: '10px', color: 'var(--gray-400)' }}>{new Date(timelineEntry.date).toLocaleString()}</div>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Department Chat / Updates */}
          <div className="dashboard-card" style={{ display: 'flex', flexDirection: 'column', height: '400px' }}>
            <h3 style={{ marginBottom: 'var(--space-3)' }}>Citizen - Department Board</h3>
            <div className="chat-thread" style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', padding: 'var(--space-2)', border: '1px solid var(--gray-100)', borderRadius: 'var(--radius-lg)', background: 'var(--gray-25)', marginBottom: 'var(--space-3)' }}>
              {messages.map((m) => (
                <div 
                  key={m.id} 
                  style={{
                    alignSelf: m.sender === user?.name ? 'flex-end' : 'flex-start',
                    maxWidth: '85%',
                    background: m.sender === user?.name ? 'var(--civic-blue)' : m.isAi ? 'var(--civic-violet-50)' : 'var(--white)',
                    color: m.sender === user?.name ? 'var(--white)' : 'var(--gray-800)',
                    padding: 'var(--space-3)',
                    borderRadius: 'var(--radius-lg)',
                    boxShadow: 'var(--shadow-sm)',
                    border: m.sender === user?.name ? 'none' : m.isAi ? '1px solid var(--civic-violet-100)' : '1px solid var(--gray-200)'
                  }}
                >
                  <div style={{ fontSize: '10px', color: m.sender === user?.name ? 'rgba(255,255,255,0.7)' : 'var(--gray-500)', fontWeight: 'bold', marginBottom: '2px' }}>
                    {m.sender}
                  </div>
                  <div style={{ fontSize: 'var(--text-sm)' }}>{m.text}</div>
                  <div style={{ fontSize: '8px', textAlign: 'right', marginTop: '2px', color: m.sender === user?.name ? 'rgba(255,255,255,0.6)' : 'var(--gray-400)' }}>
                    {m.time}
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: 'var(--space-2)' }}>
              <input
                className="input"
                placeholder="Type a message to the officer..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                style={{ padding: 'var(--space-2) var(--space-3)' }}
              />
              <button type="submit" className="btn btn-primary btn-sm">Send</button>
            </form>
          </div>
        </div>
      </div>

      {/* Citizen Feedback Form (if resolved) */}
      {complaint.status === 'resolved' && (
        <div className="dashboard-card" style={{ marginTop: 'var(--space-6)', background: 'var(--civic-blue-50)', border: '1px solid var(--civic-blue-100)' }}>
          <h3>🌟 Rate Resolution Experience</h3>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-600)', marginBottom: 'var(--space-4)' }}>Your feedback helps us monitor and improve city services.</p>
          
          {feedbackSubmitted ? (
            <div style={{ textAlign: 'center', padding: 'var(--space-4) 0' }}>
              <h4>Thank you for your feedback!</h4>
              <p>Your response has been registered by the municipal auditing office.</p>
            </div>
          ) : (
            <form onSubmit={handleFeedbackSubmit}>
              <div style={{ display: 'flex', gap: 'var(--space-3)', fontSize: '2rem', cursor: 'pointer', marginBottom: 'var(--space-4)' }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} onClick={() => setUserRating(star)}>
                    {star <= userRating ? '★' : '☆'}
                  </span>
                ))}
              </div>
              
              <div className="input-group" style={{ marginBottom: 'var(--space-4)' }}>
                <textarea
                  className="textarea"
                  placeholder="Share details of your experience (optional)..."
                  value={userFeedback}
                  onChange={(e) => setUserFeedback(e.target.value)}
                  rows={3}
                  style={{ background: 'var(--white)' }}
                />
              </div>

              <button type="submit" className="btn btn-primary" disabled={userRating === 0}>
                Submit Review
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );

  if (isAuthenticated) {
    return (
      <div className="dashboard-layout">
        <DashboardSidebar />
        <main className="dashboard-main">
          <MainContent />
        </main>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div style={{ paddingTop: 'calc(var(--navbar-height) + var(--space-6))', minHeight: '80vh', background: 'var(--gray-25)' }}>
        <div className="container">
          <MainContent />
        </div>
      </div>
      <Footer />
    </>
  );
}
