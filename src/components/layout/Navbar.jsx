import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const isLanding = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  const getDashboardPath = () => {
    if (!user) return '/login';
    if (user.role === 'admin' || user.role === 'superadmin') return '/admin';
    if (user.role === 'officer') return '/officer';
    return '/dashboard';
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''} ${isLanding ? 'navbar-transparent' : 'navbar-solid'}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <div className="navbar-logo">
            <svg width="32" height="32" viewBox="0 0 64 64" fill="none">
              <defs>
                <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2563EB"/>
                  <stop offset="50%" stopColor="#7C3AED"/>
                  <stop offset="100%" stopColor="#0D9488"/>
                </linearGradient>
              </defs>
              <rect width="64" height="64" rx="14" fill="url(#logoGrad)"/>
              <text x="32" y="44" textAnchor="middle" fontFamily="Outfit,sans-serif" fontWeight="800" fontSize="32" fill="white">C</text>
              <circle cx="48" cy="14" r="6" fill="#34D399" opacity="0.9"/>
              <circle cx="48" cy="14" r="3" fill="white"/>
            </svg>
          </div>
          <span className="navbar-brand-text">
            Civic<span className="navbar-brand-accent">AI</span>
          </span>
        </Link>

        <div className={`navbar-links ${mobileOpen ? 'navbar-links-open' : ''}`}>
          {isLanding && (
            <>
              <a href="#features" className="navbar-link">Features</a>
              <a href="#stats" className="navbar-link">Impact</a>
              <a href="#testimonials" className="navbar-link">Testimonials</a>
              <a href="#faq" className="navbar-link">FAQ</a>
            </>
          )}
          {!isLanding && isAuthenticated && (
            <>
              <Link to={getDashboardPath()} className="navbar-link">Dashboard</Link>
              <Link to="/report" className="navbar-link">Report Issue</Link>
              <Link to="/track" className="navbar-link">Track</Link>
            </>
          )}
        </div>

        <div className="navbar-actions">
          {isAuthenticated ? (
            <div className="navbar-user">
              <Link to="/notifications" className="navbar-notification-btn" title="Notifications">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                  <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                </svg>
                <span className="navbar-notification-dot"></span>
              </Link>
              <div className="navbar-user-menu">
                <button className="navbar-avatar-btn" onClick={() => navigate(getDashboardPath())}>
                  <div className="navbar-avatar-circle">
                    {user?.name?.charAt(0) || 'U'}
                  </div>
                  <span className="navbar-user-name">{user?.name?.split(' ')[0]}</span>
                </button>
                <button className="btn btn-ghost btn-sm" onClick={logout}>Logout</button>
              </div>
            </div>
          ) : (
            <div className="navbar-auth-buttons">
              <Link to="/login" className="btn btn-ghost">Sign In</Link>
              <Link to="/register" className="btn btn-primary">Get Started</Link>
            </div>
          )}
          <button className="navbar-mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            <span className={`hamburger ${mobileOpen ? 'hamburger-open' : ''}`}>
              <span></span><span></span><span></span>
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && <div className="navbar-overlay" onClick={() => setMobileOpen(false)} />}
    </nav>
  );
}
