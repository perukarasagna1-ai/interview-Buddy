import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, AlertCircle, ArrowRight, SlidersHorizontal, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { useApp } from '../context/AppContext';
import BrandLogo from '../components/BrandLogo';

export default function SignupPage() {
  const { register, firebaseConfigured, firebaseError, setSettingsOpen } = useApp();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const next = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!email.trim()) {
      next.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!password || password.length < 6) {
      next.password = 'Password must be at least 6 characters long.';
    }
    if (confirmPassword !== password) {
      next.confirmPassword = 'Passwords do not match.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    if (!firebaseConfigured) {
      setSettingsOpen(true);
      return;
    }
    if (!validate()) return;

    setSubmitting(true);
    try {
      await register({ name, email, password });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setServerError(err.message || 'Unable to create account.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-split animate-fade-up">
        <aside className="auth-aside">
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
              <BrandLogo size={40} />
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.15rem' }}>
                AI Interview Buddy
              </span>
            </div>
            <h2>Build Interview Confidence Faster.</h2>
            <p style={{ color: 'var(--purple-200)', fontSize: '0.94rem' }}>
              Create your free account to save every practice session, unlock personalized feedback, and watch your scores grow.
            </p>
          </div>

          <ul className="auth-aside-list">
            <li className="auth-aside-item">
              <CheckCircle2 size={18} color="#A584FA" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>5–10 realistic questions per mock session</span>
            </li>
            <li className="auth-aside-item">
              <CheckCircle2 size={18} color="#A584FA" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>Relevance, clarity & completeness breakdown</span>
            </li>
            <li className="auth-aside-item">
              <CheckCircle2 size={18} color="#A584FA" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>Private profile & interview history in Firestore</span>
            </li>
          </ul>
        </aside>

        <div className="auth-card">
          <div style={{ marginBottom: 22 }}>
            <span className="section-eyebrow" style={{ marginBottom: 8 }}>Get Started Free</span>
            <h1 style={{ fontSize: '1.7rem', marginBottom: 6 }}>Create Your Account</h1>
            <p style={{ color: 'var(--slate-500)', fontSize: '0.93rem' }}>
              Register with Firebase to practice interviews and save your results.
            </p>
          </div>

          {!firebaseConfigured && (
            <div className="alert alert-error" role="alert">
              <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <div style={{ marginBottom: 8 }}>{firebaseError}</div>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setSettingsOpen(true)}>
                  <SlidersHorizontal size={14} /> Connect Firebase Config
                </button>
              </div>
            </div>
          )}

          {serverError && firebaseConfigured && (
            <div className="alert alert-error" role="alert">
              <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{serverError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="signup-name">Full Name</label>
              <div className="input-wrap">
                <User size={17} className="input-icon" />
                <input
                  id="signup-name"
                  type="text"
                  className={`form-input with-icon ${errors.name ? 'error' : ''}`}
                  placeholder="e.g., Priya Sharma"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors({ ...errors, name: '' });
                  }}
                />
              </div>
              {errors.name && <div className="field-error">{errors.name}</div>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="signup-email">Email Address</label>
              <div className="input-wrap">
                <Mail size={17} className="input-icon" />
                <input
                  id="signup-email"
                  type="email"
                  className={`form-input with-icon ${errors.email ? 'error' : ''}`}
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({ ...errors, email: '' });
                  }}
                />
              </div>
              {errors.email && <div className="field-error">{errors.email}</div>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="signup-password">Password</label>
              <div className="input-wrap">
                <Lock size={17} className="input-icon" />
                <input
                  id="signup-password"
                  type={showPassword ? 'text' : 'password'}
                  className={`form-input with-icon with-toggle ${errors.password ? 'error' : ''}`}
                  placeholder="Minimum 6 characters"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors({ ...errors, password: '' });
                  }}
                />
                <button
                  type="button"
                  className="input-toggle-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {errors.password && <div className="field-error">{errors.password}</div>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="signup-confirm">Confirm Password</label>
              <div className="input-wrap">
                <Lock size={17} className="input-icon" />
                <input
                  id="signup-confirm"
                  type={showConfirm ? 'text' : 'password'}
                  className={`form-input with-icon with-toggle ${errors.confirmPassword ? 'error' : ''}`}
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: '' });
                  }}
                />
                <button
                  type="button"
                  className="input-toggle-btn"
                  onClick={() => setShowConfirm((prev) => !prev)}
                  aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                >
                  {showConfirm ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {errors.confirmPassword && <div className="field-error">{errors.confirmPassword}</div>}
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: 6 }}
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <span className="spinner" /> Creating Account...
                </>
              ) : (
                <>
                  Create Account <ArrowRight size={17} />
                </>
              )}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 22, fontSize: '0.9rem', color: 'var(--slate-600)' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--purple-600)', fontWeight: 700 }}>
              Log in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
