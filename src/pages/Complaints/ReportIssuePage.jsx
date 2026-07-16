import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { analyzeComplaintText, analyzeImage, getSeverityInfo, getConfidenceColor } from '../../services/aiService';
import { COMPLAINT_CATEGORIES } from '../../services/mockData';
import DashboardSidebar from '../../components/layout/DashboardSidebar';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import './Complaints.css';

const STEPS = ['Describe Issue', 'Upload Evidence', 'Location', 'AI Analysis', 'Submit'];

export default function ReportIssuePage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [description, setDescription] = useState('');
  const [images, setImages] = useState([]);
  const [imagePreview, setImagePreview] = useState([]);
  const [location, setLocation] = useState({ lat: 12.9716, lng: 77.5946, address: '' });
  const [aiResult, setAiResult] = useState(null);
  const [imageAiResult, setImageAiResult] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const fileRef = useRef(null);

  const handleNext = async () => {
    if (step === 0 && description.length > 10) {
      setStep(1);
    } else if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      setAnalyzing(true);
      setStep(3);
      const result = await analyzeComplaintText(description);
      let imgResult = null;
      if (images.length > 0) {
        imgResult = await analyzeImage(images[0]);
      }
      setAiResult(result);
      setImageAiResult(imgResult);
      setAnalyzing(false);
    } else if (step === 3) {
      setStep(4);
    }
  };

  const handleBack = () => { if (step > 0) setStep(step - 1); };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setImages(prev => [...prev, ...files]);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (ev) => setImagePreview(prev => [...prev, ev.target.result]);
      reader.readAsDataURL(file);
    });
  };

  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Voice input not supported in this browser');
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.continuous = false;
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      setDescription(prev => prev + ' ' + transcript);
    };
    recognition.start();
  };

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude, address: `${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}` }),
        () => setLocation({ lat: 12.9716, lng: 77.5946, address: 'MG Road, Bangalore (default)' })
      );
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    await api.submitComplaint({
      description, images, location, 
      category: aiResult?.category,
      severity: aiResult?.severity,
      department: aiResult?.department,
    });
    setSubmitting(false);
    setSubmitted(true);
  };

  const severity = aiResult ? getSeverityInfo(aiResult.severity) : null;

  const Wrapper = isAuthenticated ? ({ children }) => (
    <div className="dashboard-layout"><DashboardSidebar /><main className="dashboard-main">{children}</main></div>
  ) : ({ children }) => (
    <div style={{paddingTop: 'var(--navbar-height)', minHeight: '100vh', background: 'var(--gray-25)'}}>
      <div className="container" style={{paddingTop: 'var(--space-8)', paddingBottom: 'var(--space-8)'}}>{children}</div>
    </div>
  );

  if (submitted) {
    return (
      <Wrapper>
        <div className="report-success animate-scale-in">
          <div className="report-success-icon">✅</div>
          <h2>Complaint Submitted Successfully!</h2>
          <p>Your complaint has been registered and is being processed by our AI system.</p>
          <div className="report-success-id">Tracking ID: <strong>CMP-2024-007</strong></div>
          <div className="report-success-actions">
            <button className="btn btn-primary" onClick={() => navigate('/track')}>Track Complaint</button>
            <button className="btn btn-secondary" onClick={() => { setSubmitted(false); setStep(0); setDescription(''); setImages([]); setImagePreview([]); setAiResult(null); }}>Report Another</button>
          </div>
        </div>
      </Wrapper>
    );
  }

  return (
    <Wrapper>
      <div className="report-page">
        <div className="report-header">
          <h1>Report a <span className="gradient-text">Civic Issue</span></h1>
          <p>Describe the issue and let our AI analyze and route it to the right department</p>
        </div>

        {/* Step Progress */}
        <div className="step-progress">
          {STEPS.map((s, i) => (
            <div key={i} className={`step-item ${i <= step ? 'step-active' : ''} ${i < step ? 'step-done' : ''}`}>
              <div className="step-circle">{i < step ? '✓' : i + 1}</div>
              <span className="step-label">{s}</span>
              {i < STEPS.length - 1 && <div className="step-line"></div>}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="report-content">
          {/* Step 0: Describe */}
          {step === 0 && (
            <div className="report-step animate-fade-in">
              <h3>Describe Your Issue</h3>
              <p className="step-desc">Tell us about the civic problem you've encountered. Be as detailed as possible.</p>
              <div className="textarea-wrap">
                <textarea
                  className="textarea"
                  placeholder="Example: There is a large pothole on MG Road near the signal junction. It's approximately 2 feet wide and 8 inches deep. Multiple vehicles have been damaged..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={6}
                  id="complaint-description"
                />
                <button className={`voice-btn ${isListening ? 'voice-btn-active' : ''}`} onClick={handleVoiceInput} title="Voice input">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>
                  {isListening && <span className="voice-pulse"></span>}
                </button>
              </div>
              <div className="quick-categories">
                <span className="quick-cat-label">Quick select:</span>
                {COMPLAINT_CATEGORIES.slice(0, 6).map(c => (
                  <button key={c.id} className="quick-cat-btn" onClick={() => setDescription(prev => prev + (prev ? '. ' : '') + c.label + ' issue reported.')}>
                    {c.icon} {c.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 1: Evidence */}
          {step === 1 && (
            <div className="report-step animate-fade-in">
              <h3>Upload Evidence</h3>
              <p className="step-desc">Upload photos or videos of the issue. Our AI (YOLOv8 + ResNet-50) will analyze them automatically.</p>
              <div className="upload-zone" onClick={() => fileRef.current?.click()}>
                <input ref={fileRef} type="file" multiple accept="image/*,video/*" onChange={handleImageUpload} hidden />
                <div className="upload-icon">📸</div>
                <p className="upload-text">Click to upload or drag and drop</p>
                <span className="upload-hint">PNG, JPG, MP4 up to 10MB</span>
              </div>
              {imagePreview.length > 0 && (
                <div className="image-grid">
                  {imagePreview.map((src, i) => (
                    <div key={i} className="image-preview-card">
                      <img src={src} alt={`Evidence ${i + 1}`} />
                      <button className="image-remove" onClick={() => { setImagePreview(prev => prev.filter((_, j) => j !== i)); setImages(prev => prev.filter((_, j) => j !== i)); }}>×</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Step 2: Location */}
          {step === 2 && (
            <div className="report-step animate-fade-in">
              <h3>Select Location</h3>
              <p className="step-desc">Help us locate the issue precisely on the map.</p>
              <div className="location-section">
                <button className="btn btn-secondary location-detect-btn" onClick={handleGetLocation}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="1"/><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/></svg>
                  Detect My Location
                </button>
                <div className="input-group">
                  <label className="input-label">Address</label>
                  <input className="input" placeholder="Enter address or landmark" value={location.address} onChange={(e) => setLocation(prev => ({...prev, address: e.target.value}))} id="complaint-address" />
                </div>
                <div className="map-placeholder">
                  <div className="map-visual">
                    <div className="map-pin">📍</div>
                    <div className="map-coords">Lat: {location.lat.toFixed(4)}, Lng: {location.lng.toFixed(4)}</div>
                    <div className="map-grid-lines"></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: AI Analysis */}
          {step === 3 && (
            <div className="report-step animate-fade-in">
              <h3>🤖 AI Analysis Results</h3>
              {analyzing ? (
                <div className="ai-analyzing">
                  <div className="ai-analyzing-spinner"></div>
                  <p>Analyzing your complaint with NLP & Computer Vision...</p>
                  <div className="ai-analyzing-steps">
                    <div className="ai-step-item ai-step-active">📝 Processing text description...</div>
                    <div className="ai-step-item">🖼️ Analyzing uploaded images...</div>
                    <div className="ai-step-item">🔍 Classifying issue category...</div>
                    <div className="ai-step-item">📊 Assessing severity level...</div>
                    <div className="ai-step-item">🏛️ Determining department routing...</div>
                  </div>
                </div>
              ) : aiResult && (
                <div className="ai-results">
                  <div className="ai-result-grid">
                    {/* Confidence */}
                    <div className="ai-result-card">
                      <div className="ai-confidence-ring" style={{ '--conf-color': getConfidenceColor(aiResult.confidence), '--conf-pct': `${aiResult.confidence}%` }}>
                        <svg viewBox="0 0 100 100" className="conf-svg">
                          <circle cx="50" cy="50" r="42" fill="none" stroke="var(--gray-100)" strokeWidth="8"/>
                          <circle cx="50" cy="50" r="42" fill="none" stroke="var(--conf-color)" strokeWidth="8" strokeDasharray={`${aiResult.confidence * 2.64} 264`} strokeLinecap="round" transform="rotate(-90 50 50)"/>
                        </svg>
                        <span className="conf-value">{aiResult.confidence}%</span>
                      </div>
                      <div className="ai-result-label">AI Confidence</div>
                    </div>

                    {/* Category */}
                    <div className="ai-result-card">
                      <span className="ai-result-emoji">{aiResult.categoryIcon}</span>
                      <div className="ai-result-value">{aiResult.categoryLabel}</div>
                      <div className="ai-result-label">Detected Category</div>
                    </div>

                    {/* Severity */}
                    <div className="ai-result-card">
                      <span className="ai-severity-dot" style={{background: severity.color}}></span>
                      <div className="ai-result-value" style={{color: severity.color}}>{severity.label}</div>
                      <div className="ai-result-label">Severity Level</div>
                    </div>

                    {/* Department */}
                    <div className="ai-result-card">
                      <span className="ai-result-emoji">🏛️</span>
                      <div className="ai-result-value" style={{fontSize: 'var(--text-sm)'}}>{aiResult.department}</div>
                      <div className="ai-result-label">Suggested Department ({aiResult.departmentConfidence}%)</div>
                    </div>

                    {/* Resolution */}
                    <div className="ai-result-card">
                      <span className="ai-result-emoji">⏱️</span>
                      <div className="ai-result-value">{aiResult.estimatedResolution}</div>
                      <div className="ai-result-label">Est. Resolution Time</div>
                    </div>

                    {/* Priority */}
                    <div className="ai-result-card">
                      <span className="ai-result-emoji">🎯</span>
                      <div className="ai-result-value">Priority {aiResult.priority}</div>
                      <div className="ai-result-label">Queue Position</div>
                    </div>
                  </div>

                  {/* Image AI Results */}
                  {imageAiResult && (
                    <div className="ai-image-results">
                      <h4>📸 Computer Vision Results ({imageAiResult.modelUsed})</h4>
                      <div className="ai-detection-list">
                        {imageAiResult.detections.map((d, i) => (
                          <div key={i} className="ai-detection-item">
                            <span className="ai-detection-label">{d.label}</span>
                            <div className="ai-detection-bar-wrap">
                              <div className="ai-detection-bar" style={{width: `${d.confidence}%`, background: getConfidenceColor(d.confidence)}}></div>
                            </div>
                            <span className="ai-detection-pct" style={{color: getConfidenceColor(d.confidence)}}>{d.confidence}%</span>
                          </div>
                        ))}
                      </div>
                      <p className="ai-processing-time">Processing: {imageAiResult.processingTime}</p>
                    </div>
                  )}

                  {/* Keywords */}
                  {aiResult.keywords?.length > 0 && (
                    <div className="ai-keywords">
                      <span className="ai-keywords-label">Detected Keywords:</span>
                      {aiResult.keywords.map((kw, i) => (
                        <span key={i} className="badge badge-blue">{kw}</span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Step 4: Review & Submit */}
          {step === 4 && (
            <div className="report-step animate-fade-in">
              <h3>Review & Submit</h3>
              <div className="review-summary">
                <div className="review-item">
                  <span className="review-label">Description</span>
                  <p>{description}</p>
                </div>
                <div className="review-item">
                  <span className="review-label">Evidence</span>
                  <p>{images.length} file(s) attached</p>
                </div>
                <div className="review-item">
                  <span className="review-label">Location</span>
                  <p>{location.address || `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}`}</p>
                </div>
                {aiResult && (
                  <>
                    <div className="review-item">
                      <span className="review-label">AI Category</span>
                      <span className="badge badge-blue">{aiResult.categoryIcon} {aiResult.categoryLabel}</span>
                    </div>
                    <div className="review-item">
                      <span className="review-label">Severity</span>
                      <span className="badge" style={{background: severity?.bg, color: severity?.color}}>{severity?.icon} {severity?.label}</span>
                    </div>
                    <div className="review-item">
                      <span className="review-label">Department</span>
                      <p>{aiResult.department}</p>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="report-nav">
          {step > 0 && <button className="btn btn-secondary" onClick={handleBack}>← Back</button>}
          <div style={{flex: 1}}></div>
          {step < 4 && (
            <button className="btn btn-primary" onClick={handleNext} disabled={step === 0 && description.length < 10}>
              {step === 2 ? '🤖 Analyze with AI' : 'Continue →'}
            </button>
          )}
          {step === 4 && (
            <button className="btn btn-primary btn-lg" onClick={handleSubmit} disabled={submitting}>
              {submitting ? <span className="auth-spinner"></span> : '🚀 Submit Complaint'}
            </button>
          )}
        </div>
      </div>
    </Wrapper>
  );
}
