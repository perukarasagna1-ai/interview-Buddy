import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Mail,
  Lock,
  AlertCircle,
  ArrowRight,
  SlidersHorizontal,
  CheckCircle2,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import BrandLogo from '../components/BrandLogo';
import { resetUserPassword } from '../services/storageService';

export default function LoginPage() {
  const { login, firebaseConfigured, firebaseError, setSettingsOpen, showToast } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [resetMessage, setResetMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [resetting, setResetting] = useState(false);

  const validate = () => {
    const next = {};
    if (!email.trim()) {
      next.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!password) {
      next.password = 'Password is required.';
    } else if (password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    setResetMessage('');
    if (!firebaseConfigured) {
      setSettingsOpen(true);
      return;
    }
    if (!validate()) return;

    setSubmitting(true);
    try {
      await login({ email, password });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setServerError(err.message || 'Unable to log in.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgotPassword = async () => {
    setServerError('');
    setResetMessage('');
    if (!firebaseConfigured) {
      setSettingsOpen(true);
      return;
    }
    setResetting(true);
    try {
      await resetUserPassword(email);
      const msg = `Password reset email sent to ${email.trim()}. Check your inbox (and spam folder), then log in with your new password.`;
      setResetMessage(msg);
      showToast('Password reset email sent!', 'success');
    } catch (err) {
      setServerError(err.message || 'Could not send password reset email.');
    } finally {
      setResetting(false);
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
            <h2>Practice Today, Succeed Tomorrow.</h2>
            <p style={{ color: 'var(--purple-200)', fontSize: '0.94rem' }}>
              Sign in to pick up where you left off, review AI coaching feedback, and track your interview scores.
            </p>
          </div>

          <ul className="auth-aside-list">
            <li className="auth-aside-item">
              <CheckCircle2 size={18} color="#A584FA" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>12 interview tracks across 6 industry sectors</span>
            </li>
            <li className="auth-aside-item">
              <CheckCircle2 size={18} color="#A584FA" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>Instant feedback synced securely with Cloud Firestore</span>
            </li>
            <li className="auth-aside-item">
              <CheckCircle2 size={18} color="#A584FA" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>Performance dashboard &amp; history archive</span>
            </li>
          </ul>
        </aside>

        <div className="auth-card">
          <div style={{ marginBottom: 24 }}>
            <span className="section-eyebrow" style={{ marginBottom: 8 }}>Account Access</span>
            <h1 style={{ fontSize: '1.7rem', marginBottom: 6 }}>Welcome Back</h1>
            <p style={{ color: 'var(--slate-500)', fontSize: '0.93rem' }}>
              Log in with your Firebase account to access your dashboard and history.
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
              <div>
                <div>{serverError}</div>
                <div style={{ marginTop: 6, fontSize: '0.82rem' }}>
                  Need to reset your password or create an account? Use <strong>Forgot Password?</strong> below or{' '}
                  <Link to="/signup" style={{ textDecoration: 'underline', fontWeight: 700 }}>
                    Sign up
                  </Link>
                  .
                </div>
              </div>
            </div>
          )}

          {resetMessage && (
            <div className="alert alert-success" role="status">
              <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{resetMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="login-email">Email Address</label>
              <div className="input-wrap">
                <Mail size={17} className="input-icon" />
                <input
                  id="login-email"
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
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <label className="form-label" htmlFor="login-password" style={{ marginBottom: 0 }}>
                  Password
                </label>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  disabled={resetting}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--purple-600)',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    padding: 0,
                  }}
                >
                  {resetting ? 'Sending...' : 'Forgot Password?'}
                </button>
              </div>
              <div className="input-wrap">
                <Lock size={17} className="input-icon" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  className={`form-input with-icon with-toggle ${errors.password ? 'error' : ''}`}
                  placeholder="Enter your password"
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

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: 6 }}
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <span className="spinner" /> Signing in...
                </>
              ) : (
                <>
                  Log In <ArrowRight size={17} />
                </>
              )}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 22, fontSize: '0.9rem', color: 'var(--slate-600)' }}>
            Don&apos;t have an account yet?{' '}
            <Link to="/signup" style={{ color: 'var(--purple-600)', fontWeight: 700 }}>
              Sign up for free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
