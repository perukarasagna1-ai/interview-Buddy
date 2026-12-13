import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  MessageSquare,
  TrendingUp,
  History,
  CheckCircle2,
  Play,
} from 'lucide-react';
import { INTERVIEW_CATEGORIES, INTERVIEW_SECTORS } from '../data/questionBank';
import { getCategoryIcon } from '../data/categoryIcons';
import { useApp } from '../context/AppContext';

export default function HomePage() {
  const { user } = useApp();
  const navigate = useNavigate();
  const [activeSector, setActiveSector] = useState('All Sectors');

  const visibleCategories =
    activeSector === 'All Sectors'
      ? INTERVIEW_CATEGORIES
      : INTERVIEW_CATEGORIES.filter((cat) => cat.sector === activeSector);

  const features = [
    {
      icon: Play,
      title: 'Mock Interviews',
      desc: 'Practice realistic, role-specific questions one at a time across 12 tracks in 6 industry sectors.',
    },
    {
      icon: MessageSquare,
      title: 'Instant Feedback',
      desc: 'Receive immediate AI-powered evaluations on relevance, clarity, completeness, and answer structure.',
    },
    {
      icon: TrendingUp,
      title: 'Skill Improvement',
      desc: 'Track your performance score out of 100 and pinpoint concrete strengths and areas to improve.',
    },
    {
      icon: History,
      title: 'Interview History',
      desc: 'Save every completed session to your profile so you can revisit past feedback and measure growth.',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-pattern" />
        <div className="container hero-grid">
          <div className="animate-fade-up">
            <div className="hero-kicker">
              <Sparkles size={16} />
              <span>AI-Powered Multi-Sector Interview Practice</span>
            </div>
            <h1>
              Practice Today, <span>Succeed Tomorrow.</span>
            </h1>
            <p className="hero-desc">
              <strong>AI Interview Buddy</strong> helps students and job seekers sharpen their answers across technology, business, finance, healthcare, and HR before the real interview.
            </p>
            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={() => navigate('/categories')}
              >
                Start Interview
                <ArrowRight size={19} />
              </button>
              {user ? (
                <Link to="/dashboard" className="btn btn-outline-light btn-lg">
                  Go to Dashboard
                </Link>
              ) : (
                <Link to="/signup" className="btn btn-outline-light btn-lg">
                  Create Free Account
                </Link>
              )}
            </div>

            <div className="hero-stats">
              <div>
                <div className="hero-stat-value">12 Tracks</div>
                <div className="hero-stat-label">Tech, Data, Finance, Healthcare &amp; HR</div>
              </div>
              <div>
                <div className="hero-stat-value">5–10 Qs</div>
                <div className="hero-stat-label">Focused mock sessions</div>
              </div>
              <div>
                <div className="hero-stat-value">0–100</div>
                <div className="hero-stat-label">Detailed AI scoring &amp; tips</div>
              </div>
            </div>
          </div>

          <div className="hero-preview-card animate-fade-up">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="badge badge-purple">Live Mock Session Preview</span>
              <span style={{ fontSize: '0.82rem', color: 'var(--purple-200)' }}>Question 3 of 5</span>
            </div>

            <div className="preview-question-box">
              <div style={{ fontSize: '0.78rem', color: 'var(--purple-300)', marginBottom: 6, fontWeight: 600 }}>
                FRONTEND DEVELOPER INTERVIEW
              </div>
              <p style={{ color: 'var(--white)', fontWeight: 600, fontSize: '1.02rem' }}>
                &quot;Explain the Virtual DOM in React and why keys are important when rendering lists.&quot;
              </p>
            </div>

            <div className="preview-metric-row">
              <div className="preview-metric">
                <strong>92%</strong>
                <span>Relevance</span>
              </div>
              <div className="preview-metric">
                <strong>88%</strong>
                <span>Clarity</span>
              </div>
              <div className="preview-metric">
                <strong>86%</strong>
                <span>Completeness</span>
              </div>
            </div>

            <div
              style={{
                marginTop: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: '0.85rem',
                color: '#A7F3D0',
              }}
            >
              <CheckCircle2 size={16} />
              <span>AI Feedback: Great explanation of reconciliation &amp; unique keys!</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="page-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Why AI Interview Buddy</span>
            <h2>Everything You Need to Ace Your Next Interview</h2>
            <p>
              Designed for students, fresh graduates, and job seekers who want clear, actionable interview practice without clutter.
            </p>
          </div>

          <div className="grid-4">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div key={feat.title} className="card card-hover">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                    <div className="feature-icon-wrap" style={{ marginBottom: 0 }}>
                      <Icon size={23} />
                    </div>
                    <span className="badge badge-navy">0{idx + 1}</span>
                  </div>
                  <h3 style={{ fontSize: '1.12rem', marginBottom: 8 }}>{feat.title}</h3>
                  <p style={{ fontSize: '0.92rem', color: 'var(--slate-600)' }}>{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Categories & Sectors Preview */}
      <section className="page-section" style={{ background: 'var(--white)', borderTop: '1px solid var(--slate-200)' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: 26 }}>
            <span className="section-eyebrow">12 Tracks Across 6 Industry Sectors</span>
            <h2>Choose Your Target Sector &amp; Start Practicing</h2>
            <p>
              Filter by industry sector below and launch a 5 to 10 question mock interview tailored to your career goal.
            </p>
          </div>

          <div className="sector-tabs" role="tablist" aria-label="Filter interview tracks by sector">
            {INTERVIEW_SECTORS.map((sector) => (
              <button
                key={sector}
                type="button"
                role="tab"
                aria-selected={activeSector === sector}
                className={`btn btn-sm ${activeSector === sector ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setActiveSector(sector)}
              >
                {sector}
              </button>
            ))}
          </div>

          <div className="category-grid">
            {visibleCategories.map((cat) => {
              const Icon = getCategoryIcon(cat.id);
              return (
                <div key={cat.id} className="category-card">
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                      <div className="feature-icon-wrap" style={{ marginBottom: 0 }}>
                        <Icon size={22} />
                      </div>
                      <span className="badge badge-purple">{cat.badge}</span>
                    </div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--slate-400)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>
                      {cat.sector}
                    </div>
                    <h3 style={{ fontSize: '1.08rem', marginBottom: 8 }}>{cat.name}</h3>
                    <p style={{ fontSize: '0.89rem', color: 'var(--slate-600)' }}>{cat.description}</p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    style={{ width: '100%' }}
                    onClick={() => navigate(`/interview/${cat.id}?count=5`)}
                  >
                    Start {cat.shortName} Interview
                    <ArrowRight size={15} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="page-section">
        <div className="container">
          <div className="card card-navy" style={{ padding: '44px 36px', textAlign: 'center' }}>
            <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', marginBottom: 12 }}>
              Ready to Build Real Interview Confidence?
            </h2>
            <p style={{ color: 'var(--purple-200)', maxWidth: 580, margin: '0 auto 26px' }}>
              Create a free account to track your scores over time, save your interview history, and follow personalized improvement tips.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 14 }}>
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={() => navigate(user ? '/dashboard' : '/signup')}
              >
                {user ? 'Open My Dashboard' : 'Get Started Free'}
                <ArrowRight size={18} />
              </button>
              <Link to="/categories" className="btn btn-outline-light btn-lg">
                Browse All 12 Categories
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
