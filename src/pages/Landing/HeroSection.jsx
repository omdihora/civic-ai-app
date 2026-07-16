import { Link } from 'react-router-dom';
import './Landing.css';

export default function HeroSection() {
  return (
    <section className="hero">
      {/* Background effects */}
      <div className="hero-bg">
        <div className="hero-orb hero-orb-1"></div>
        <div className="hero-orb hero-orb-2"></div>
        <div className="hero-orb hero-orb-3"></div>
        <div className="hero-grid-pattern"></div>
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge animate-fade-in">
            <span className="hero-badge-dot"></span>
            <span>AI-Powered Civic Platform</span>
            <span className="hero-badge-arrow">→</span>
          </div>

          <h1 className="hero-title animate-fade-in-up">
            Transforming Civic Governance Through{' '}
            <span className="gradient-text">Artificial Intelligence</span>
          </h1>

          <p className="hero-subtitle animate-fade-in-up delay-200">
            Report civic issues, track complaints in real-time, and contribute to building smarter cities.
            Our AI-powered platform connects citizens with government departments for faster, transparent resolution.
          </p>

          <div className="hero-actions animate-fade-in-up delay-400">
            <Link to="/report" className="btn btn-primary btn-lg hero-btn-primary">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
              Report an Issue
            </Link>
            <Link to="/track" className="btn btn-secondary btn-lg">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              Track Complaint
            </Link>
            <Link to="/login" className="btn btn-ghost btn-lg hero-btn-explore">
              Explore Dashboard →
            </Link>
          </div>

          <div className="hero-trust animate-fade-in-up delay-600">
            <div className="hero-trust-avatars">
              {['A', 'S', 'R', 'P', 'M'].map((letter, i) => (
                <div key={i} className="hero-trust-avatar" style={{ '--i': i }}>{letter}</div>
              ))}
            </div>
            <div className="hero-trust-text">
              <strong>12,000+</strong> citizens already using CivicAI
              <div className="hero-trust-stars">★★★★★ <span>4.9/5 rating</span></div>
            </div>
          </div>
        </div>

        <div className="hero-visual animate-fade-in-right delay-300">
          <div className="hero-illustration">
            {/* Smart City SVG Illustration */}
            <svg viewBox="0 0 600 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="hero-city-svg">
              {/* Sky gradient background */}
              <defs>
                <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="500">
                  <stop offset="0%" stopColor="#EFF6FF"/>
                  <stop offset="100%" stopColor="#F5F3FF"/>
                </linearGradient>
                <linearGradient id="bldgGrad1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3B82F6"/>
                  <stop offset="100%" stopColor="#2563EB"/>
                </linearGradient>
                <linearGradient id="bldgGrad2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8B5CF6"/>
                  <stop offset="100%" stopColor="#7C3AED"/>
                </linearGradient>
                <linearGradient id="bldgGrad3" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#14B8A6"/>
                  <stop offset="100%" stopColor="#0D9488"/>
                </linearGradient>
              </defs>
              <rect width="600" height="500" fill="url(#skyGrad)" rx="24"/>
              
              {/* Ground */}
              <rect x="0" y="400" width="600" height="100" fill="#E5E7EB" rx="0"/>
              <rect x="0" y="395" width="600" height="10" fill="#D1D5DB" rx="5"/>
              
              {/* Buildings */}
              <rect x="50" y="200" width="70" height="200" rx="8" fill="url(#bldgGrad1)" opacity="0.9"/>
              <rect x="55" y="215" width="15" height="15" rx="2" fill="white" opacity="0.4"/>
              <rect x="75" y="215" width="15" height="15" rx="2" fill="white" opacity="0.6"/>
              <rect x="95" y="215" width="15" height="15" rx="2" fill="white" opacity="0.3"/>
              <rect x="55" y="245" width="15" height="15" rx="2" fill="white" opacity="0.5"/>
              <rect x="75" y="245" width="15" height="15" rx="2" fill="white" opacity="0.4"/>
              <rect x="95" y="245" width="15" height="15" rx="2" fill="white" opacity="0.7"/>
              <rect x="55" y="275" width="15" height="15" rx="2" fill="white" opacity="0.3"/>
              <rect x="75" y="275" width="15" height="15" rx="2" fill="white" opacity="0.6"/>
              <rect x="55" y="305" width="15" height="15" rx="2" fill="white" opacity="0.5"/>
              <rect x="95" y="305" width="15" height="15" rx="2" fill="white" opacity="0.4"/>
              
              <rect x="140" y="140" width="80" height="260" rx="8" fill="url(#bldgGrad2)" opacity="0.85"/>
              <rect x="150" y="155" width="12" height="18" rx="2" fill="white" opacity="0.5"/>
              <rect x="168" y="155" width="12" height="18" rx="2" fill="white" opacity="0.3"/>
              <rect x="186" y="155" width="12" height="18" rx="2" fill="white" opacity="0.6"/>
              <rect x="150" y="185" width="12" height="18" rx="2" fill="white" opacity="0.4"/>
              <rect x="168" y="185" width="12" height="18" rx="2" fill="white" opacity="0.7"/>
              <rect x="186" y="185" width="12" height="18" rx="2" fill="white" opacity="0.3"/>
              <rect x="150" y="215" width="12" height="18" rx="2" fill="white" opacity="0.5"/>
              <rect x="168" y="215" width="12" height="18" rx="2" fill="white" opacity="0.4"/>
              <rect x="186" y="215" width="12" height="18" rx="2" fill="white" opacity="0.6"/>
              <rect x="150" y="245" width="12" height="18" rx="2" fill="white" opacity="0.3"/>
              <rect x="168" y="245" width="12" height="18" rx="2" fill="white" opacity="0.5"/>
              
              <rect x="240" y="100" width="90" height="300" rx="8" fill="url(#bldgGrad1)" opacity="0.95"/>
              <rect x="260" y="90" width="50" height="20" rx="4" fill="#1D4ED8"/>
              {/* Antenna */}
              <line x1="285" y1="60" x2="285" y2="90" stroke="#1D4ED8" strokeWidth="3"/>
              <circle cx="285" cy="55" r="5" fill="#EF4444"/>
              
              <rect x="350" y="170" width="75" height="230" rx="8" fill="url(#bldgGrad3)" opacity="0.9"/>
              <rect x="445" y="220" width="65" height="180" rx="8" fill="url(#bldgGrad2)" opacity="0.8"/>
              <rect x="520" y="260" width="55" height="140" rx="8" fill="url(#bldgGrad1)" opacity="0.7"/>
              
              {/* Windows for other buildings */}
              <rect x="360" y="185" width="12" height="15" rx="2" fill="white" opacity="0.5"/>
              <rect x="378" y="185" width="12" height="15" rx="2" fill="white" opacity="0.3"/>
              <rect x="396" y="185" width="12" height="15" rx="2" fill="white" opacity="0.6"/>
              <rect x="360" y="210" width="12" height="15" rx="2" fill="white" opacity="0.4"/>
              <rect x="378" y="210" width="12" height="15" rx="2" fill="white" opacity="0.7"/>
              
              {/* Road markings */}
              <rect x="0" y="420" width="40" height="4" rx="2" fill="white" opacity="0.6"/>
              <rect x="60" y="420" width="40" height="4" rx="2" fill="white" opacity="0.6"/>
              <rect x="120" y="420" width="40" height="4" rx="2" fill="white" opacity="0.6"/>
              <rect x="180" y="420" width="40" height="4" rx="2" fill="white" opacity="0.6"/>
              <rect x="240" y="420" width="40" height="4" rx="2" fill="white" opacity="0.6"/>
              <rect x="300" y="420" width="40" height="4" rx="2" fill="white" opacity="0.6"/>
              <rect x="360" y="420" width="40" height="4" rx="2" fill="white" opacity="0.6"/>
              <rect x="420" y="420" width="40" height="4" rx="2" fill="white" opacity="0.6"/>
              <rect x="480" y="420" width="40" height="4" rx="2" fill="white" opacity="0.6"/>
              <rect x="540" y="420" width="40" height="4" rx="2" fill="white" opacity="0.6"/>

              {/* Trees */}
              <circle cx="30" cy="380" r="18" fill="#10B981" opacity="0.8"/>
              <rect x="27" y="388" width="6" height="15" rx="2" fill="#065F46"/>
              <circle cx="530" cy="375" r="22" fill="#14B8A6" opacity="0.7"/>
              <rect x="527" y="387" width="6" height="15" rx="2" fill="#065F46"/>
            </svg>

            {/* Floating AI Elements */}
            <div className="hero-float-card hero-float-1 animate-float">
              <div className="hero-float-icon">🤖</div>
              <div className="hero-float-text">
                <strong>AI Detection</strong>
                <span>94% accuracy</span>
              </div>
            </div>
            <div className="hero-float-card hero-float-2 animate-float-slow">
              <div className="hero-float-icon">📊</div>
              <div className="hero-float-text">
                <strong>Smart Routing</strong>
                <span>Auto-assigned</span>
              </div>
            </div>
            <div className="hero-float-card hero-float-3 animate-float" style={{animationDelay: '1s'}}>
              <div className="hero-float-icon">✅</div>
              <div className="hero-float-text">
                <strong>Resolved</strong>
                <span>In 2.3 days</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
