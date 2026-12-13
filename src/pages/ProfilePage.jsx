import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Mail, Calendar, Award, Save, AlertCircle, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ProfilePage() {
  const { user, interviews, updateUserProfileName } = useApp();
  const [name, setName] = useState(user?.name || '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    setName(user?.name || '');
  }, [user?.name]);

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (name.trim().length < 2) {
      setError('Full name must be at least 2 characters long.');
      return;
    }

    setSaving(true);
    try {
      await updateUserProfileName(name.trim());
      setSuccess('Your profile has been updated in Firebase.');
    } catch (err) {
      setError(err.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const totalCompleted = Math.max(user?.totalInterviews ?? 0, interviews.length);
  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'Recently joined';

  const initials = (user?.name || 'U')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="container page-section animate-fade-up" style={{ maxWidth: 820 }}>
      <div className="profile-banner">
        <div className="profile-avatar-lg">{initials}</div>
        <div>
          <span className="badge badge-purple" style={{ marginBottom: 8 }}>
            Candidate Profile
          </span>
          <h1 style={{ color: 'var(--white)', fontSize: 'clamp(1.5rem, 3vw, 2rem)', marginBottom: 4 }}>
            {user?.name || 'Candidate'}
          </h1>
          <p style={{ color: 'var(--purple-200)', fontSize: '0.92rem' }}>
            {user?.email} • Member since {memberSince}
          </p>
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'var(--purple-100)', color: 'var(--purple-700)' }}>
            <Award size={26} />
          </div>
          <div>
            <div className="stat-value">{totalCompleted}</div>
            <div className="stat-label">Total Interviews Completed</div>
          </div>
        </div>

        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'var(--success-50)', color: 'var(--success-600)' }}>
            <Calendar size={26} />
          </div>
          <div>
            <div className="stat-value" style={{ fontSize: '1.15rem' }}>{memberSince}</div>
            <div className="stat-label">Profile Created Date</div>
          </div>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
          <ShieldCheck size={20} color="var(--purple-600)" />
          <h2 style={{ fontSize: '1.25rem' }}>Profile Information</h2>
        </div>

        {error && (
          <div className="alert alert-error" role="alert">
            <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="alert alert-success" role="status">
            <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSave}>
          <div className="form-group">
            <label className="form-label" htmlFor="profile-email">Email Address</label>
            <div className="input-wrap">
              <Mail size={17} className="input-icon" />
              <input
                id="profile-email"
                type="email"
                className="form-input with-icon"
                value={user?.email || ''}
                readOnly
                disabled
                style={{ background: 'var(--slate-100)', color: 'var(--slate-600)' }}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="profile-name">Full Name</label>
            <div className="input-wrap">
              <User size={17} className="input-icon" />
              <input
                id="profile-name"
                type="text"
                className="form-input with-icon"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError('');
                  if (success) setSuccess('');
                }}
                placeholder="Enter your full name"
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, marginTop: 12 }}>
            <Link to="/dashboard" className="btn btn-outline">
              Back to Dashboard
            </Link>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? (
                <>
                  <span className="spinner" /> Saving...
                </>
              ) : (
                <>
                  <Save size={16} /> Save Profile Changes
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
