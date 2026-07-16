import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Auth.css';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="auth-page auth-page-centered">
      <div className="auth-form-container auth-form-centered">
        <Link to="/" className="auth-brand auth-brand-centered">
          <svg width="32" height="32" viewBox="0 0 64 64" fill="none"><defs><linearGradient id="fpG" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#2563EB"/><stop offset="50%" stopColor="#7C3AED"/><stop offset="100%" stopColor="#0D9488"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="url(#fpG)"/><text x="32" y="44" textAnchor="middle" fontFamily="Outfit" fontWeight="800" fontSize="32" fill="white">C</text></svg>
          <span>Civic<span className="gradient-text">AI</span></span>
        </Link>

        {!sent ? (
          <>
            <div className="auth-header" style={{textAlign:'center'}}>
              <div className="auth-icon-circle">🔑</div>
              <h1>Forgot Password?</h1>
              <p>No worries! Enter your email and we'll send you a reset link.</p>
            </div>
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="input-group">
                <label className="input-label">Email Address</label>
                <input type="email" className="input" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} id="forgot-email" />
              </div>
              <button type="submit" className="btn btn-primary btn-lg auth-submit">Send Reset Link</button>
            </form>
          </>
        ) : (
          <div className="auth-success">
            <div className="auth-success-icon">✉️</div>
            <h2>Check Your Email</h2>
            <p>We've sent a password reset link to <strong>{email}</strong></p>
            <Link to="/login" className="btn btn-primary btn-lg">Back to Sign In</Link>
          </div>
        )}

        <p className="auth-switch">
          Remember your password? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
