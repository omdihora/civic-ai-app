import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Auth.css';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await login(email || 'citizen@email.com', password || 'password');
      if (res.success) {
        const role = res.user.role;
        navigate(role === 'admin' ? '/admin' : role === 'officer' ? '/officer' : '/dashboard');
      }
    } catch (err) {
      setError('Invalid credentials');
    }
    setLoading(false);
  };

  const quickLogin = async (role) => {
    setLoading(true);
    const emails = { citizen: 'citizen@email.com', officer: 'officer@gov.in', admin: 'admin@civicai.gov.in' };
    const res = await login(emails[role], 'password');
    if (res.success) {
      navigate(role === 'admin' ? '/admin' : role === 'officer' ? '/officer' : '/dashboard');
    }
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-left-content">
          <Link to="/" className="auth-brand">
            <svg width="32" height="32" viewBox="0 0 64 64" fill="none"><defs><linearGradient id="alG" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#2563EB"/><stop offset="50%" stopColor="#7C3AED"/><stop offset="100%" stopColor="#0D9488"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="url(#alG)"/><text x="32" y="44" textAnchor="middle" fontFamily="Outfit" fontWeight="800" fontSize="32" fill="white">C</text></svg>
            <span>Civic<span className="gradient-text">AI</span></span>
          </Link>
          <div className="auth-illustration">
            <div className="auth-float-card auth-float-1 animate-float">🏛️ Smart Governance</div>
            <div className="auth-float-card auth-float-2 animate-float-slow">🤖 AI-Powered</div>
            <div className="auth-float-card auth-float-3 animate-float" style={{animationDelay:'1.5s'}}>📊 Real-time Tracking</div>
          </div>
          <h2>Welcome Back to <span className="gradient-text">CivicAI</span></h2>
          <p>Sign in to access your dashboard, track complaints, and contribute to building smarter cities.</p>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-container">
          <div className="auth-header">
            <h1>Sign In</h1>
            <p>Enter your credentials to access your account</p>
          </div>

          {/* Quick Login for Demo */}
          <div className="auth-quick-login">
            <p className="auth-quick-label">Quick Demo Login</p>
            <div className="auth-quick-buttons">
              <button className="btn btn-ghost btn-sm" onClick={() => quickLogin('citizen')}>👤 Citizen</button>
              <button className="btn btn-ghost btn-sm" onClick={() => quickLogin('officer')}>🏛️ Officer</button>
              <button className="btn btn-ghost btn-sm" onClick={() => quickLogin('admin')}>⚙️ Admin</button>
            </div>
          </div>

          <div className="auth-divider"><span>or sign in with email</span></div>

          <form onSubmit={handleSubmit} className="auth-form">
            {error && <div className="auth-error">{error}</div>}
            
            <div className="input-group">
              <label className="input-label">Email Address</label>
              <input
                type="email"
                className="input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                id="login-email"
              />
            </div>

            <div className="input-group">
              <div className="auth-password-header">
                <label className="input-label">Password</label>
                <Link to="/forgot-password" className="auth-forgot-link">Forgot password?</Link>
              </div>
              <input
                type="password"
                className="input"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                id="login-password"
              />
            </div>

            <button type="submit" className="btn btn-primary btn-lg auth-submit" disabled={loading}>
              {loading ? <span className="auth-spinner"></span> : 'Sign In'}
            </button>
          </form>

          <button className="auth-oauth-btn">
            <svg width="20" height="20" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
            Continue with Google
          </button>

          <p className="auth-switch">
            Don't have an account? <Link to="/register">Create account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
