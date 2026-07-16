import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Auth.css';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '', role: 'citizen', agreeTerms: false });
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (step === 1) { setStep(2); return; }
    setLoading(true);
    await register(form);
    setLoading(false);
    navigate('/login');
  };

  const passwordStrength = () => {
    const p = form.password;
    if (p.length < 4) return { width: '15%', color: '#EF4444', label: 'Weak' };
    if (p.length < 8) return { width: '40%', color: '#F59E0B', label: 'Fair' };
    if (p.length < 12) return { width: '70%', color: '#F97316', label: 'Good' };
    return { width: '100%', color: '#10B981', label: 'Strong' };
  };

  const strength = passwordStrength();

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-left-content">
          <Link to="/" className="auth-brand">
            <svg width="32" height="32" viewBox="0 0 64 64" fill="none"><defs><linearGradient id="arG" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#2563EB"/><stop offset="50%" stopColor="#7C3AED"/><stop offset="100%" stopColor="#0D9488"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="url(#arG)"/><text x="32" y="44" textAnchor="middle" fontFamily="Outfit" fontWeight="800" fontSize="32" fill="white">C</text></svg>
            <span>Civic<span className="gradient-text">AI</span></span>
          </Link>
          <div className="auth-illustration">
            <div className="auth-float-card auth-float-1 animate-float">🌆 Smart Cities</div>
            <div className="auth-float-card auth-float-2 animate-float-slow">🗳️ Citizen Power</div>
            <div className="auth-float-card auth-float-3 animate-float" style={{animationDelay:'1.5s'}}>🔔 Instant Alerts</div>
          </div>
          <h2>Join the <span className="gradient-text">CivicAI</span> Community</h2>
          <p>Create your account and start making your city better today.</p>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-container">
          <div className="auth-header">
            <h1>Create Account</h1>
            <p>Step {step} of 2 — {step === 1 ? 'Basic Information' : 'Security Setup'}</p>
            <div className="auth-progress">
              <div className="auth-progress-bar" style={{ width: step === 1 ? '50%' : '100%' }}></div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {step === 1 && (
              <>
                <div className="input-group">
                  <label className="input-label">Full Name</label>
                  <input type="text" className="input" name="name" placeholder="Enter your full name" value={form.name} onChange={handleChange} id="register-name" />
                </div>
                <div className="input-group">
                  <label className="input-label">Email Address</label>
                  <input type="email" className="input" name="email" placeholder="you@example.com" value={form.email} onChange={handleChange} id="register-email" />
                </div>
                <div className="input-group">
                  <label className="input-label">Phone Number</label>
                  <input type="tel" className="input" name="phone" placeholder="+91 98765 43210" value={form.phone} onChange={handleChange} id="register-phone" />
                </div>
                <div className="input-group">
                  <label className="input-label">Role</label>
                  <select className="input" name="role" value={form.role} onChange={handleChange} id="register-role">
                    <option value="citizen">Citizen</option>
                    <option value="officer">Department Officer</option>
                  </select>
                </div>
              </>
            )}
            {step === 2 && (
              <>
                <div className="input-group">
                  <label className="input-label">Password</label>
                  <input type="password" className="input" name="password" placeholder="Create a strong password" value={form.password} onChange={handleChange} id="register-password" />
                  {form.password && (
                    <div className="password-strength">
                      <div className="password-strength-bar">
                        <div className="password-strength-fill" style={{ width: strength.width, background: strength.color }}></div>
                      </div>
                      <span style={{ color: strength.color, fontSize: '12px' }}>{strength.label}</span>
                    </div>
                  )}
                </div>
                <div className="input-group">
                  <label className="input-label">Confirm Password</label>
                  <input type="password" className="input" name="confirmPassword" placeholder="Confirm your password" value={form.confirmPassword} onChange={handleChange} id="register-confirm-password" />
                </div>
                <label className="auth-checkbox">
                  <input type="checkbox" name="agreeTerms" checked={form.agreeTerms} onChange={handleChange} />
                  <span>I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a></span>
                </label>
              </>
            )}

            <div className="auth-form-actions">
              {step === 2 && (
                <button type="button" className="btn btn-secondary" onClick={() => setStep(1)}>Back</button>
              )}
              <button type="submit" className="btn btn-primary btn-lg auth-submit" disabled={loading}>
                {loading ? <span className="auth-spinner"></span> : step === 1 ? 'Continue' : 'Create Account'}
              </button>
            </div>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
