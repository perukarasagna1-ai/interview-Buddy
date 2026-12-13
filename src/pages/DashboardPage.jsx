import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Play,
  Award,
  TrendingUp,
  History,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  Trophy,
  HelpCircle,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { INTERVIEW_CATEGORIES, getRecommendedQuestions } from '../data/questionBank';

export default function DashboardPage() {
  const { user, interviews, historyLoading, historyError } = useApp();
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState('hr');
  const [questionCount, setQuestionCount] = useState(5);

  const recommended = getRecommendedQuestions();

  const totalSessions = Math.max(user?.totalInterviews ?? 0, interviews.length);
  const evaluatedSessions = interviews.filter(
    (item) => typeof item.overallScore === 'number'
  );
  const averageScore = evaluatedSessions.length
    ? Math.round(
        evaluatedSessions.reduce((sum, item) => sum + item.overallScore, 0) /
          evaluatedSessions.length
      )
    : null;
  const bestScore = evaluatedSessions.length
    ? Math.max(...evaluatedSessions.map((item) => item.overallScore))
    : null;
  const totalQuestionsAnswered = interviews.reduce(
    (sum, item) => sum + (item.completedQuestions ?? item.totalQuestions ?? 0),
    0
  );

  const avgSkill = (metricKey) => {
    if (!evaluatedSessions.length) return 0;
    const sum = evaluatedSessions.reduce(
      (acc, item) => acc + (item.metrics?.[metricKey]?.score ?? item.overallScore ?? 0),
      0
    );
    return Math.round(sum / evaluatedSessions.length);
  };

  const relevanceAvg = avgSkill('relevance');
  const clarityAvg = avgSkill('clarity');
  const completenessAvg = avgSkill('completeness');

  const handleStartNew = () => {
    navigate(`/interview/${selectedCategory}?count=${questionCount}`);
  };

  return (
    <div className="container page-section animate-fade-up">
      {/* Welcome Banner */}
      <div className="dashboard-hero">
        <div>
          <span className="badge badge-purple" style={{ marginBottom: 10 }}>
            Candidate Dashboard
          </span>
          <h1>Welcome back, {user?.name || 'Candidate'}!</h1>
          <p>
            {totalSessions > 0
              ? `You've completed ${totalSessions} mock interview${totalSessions === 1 ? '' : 's'} and answered ${totalQuestionsAnswered} questions.`
              : 'Start your first mock interview below to save your progress and track your performance.'}
          </p>
        </div>

        <button type="button" className="btn btn-primary btn-lg" onClick={handleStartNew}>
          <Play size={18} />
          Start New Interview
        </button>
      </div>

      {historyError && (
        <div className="alert alert-error" role="alert" style={{ marginBottom: 20 }}>
          <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>{historyError}</span>
        </div>
      )}

      {/* Real Firestore Performance Summary Cards */}
      <div className="grid-4">
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'rgba(16, 36, 77, 0.08)', color: 'var(--navy-800)' }}>
            <History size={24} />
          </div>
          <div>
            <div className="stat-value">{historyLoading ? '...' : totalSessions}</div>
            <div className="stat-label">Interviews Completed</div>
          </div>
        </div>

        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'var(--purple-100)', color: 'var(--purple-700)' }}>
            <Award size={24} />
          </div>
          <div>
            <div className="stat-value">
              {averageScore !== null ? `${averageScore}/100` : '—'}
            </div>
            <div className="stat-label">Average Score</div>
          </div>
        </div>

        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'var(--success-50)', color: 'var(--success-600)' }}>
            <Trophy size={24} />
          </div>
          <div>
            <div className="stat-value">
              {bestScore !== null ? `${bestScore}/100` : '—'}
            </div>
            <div className="stat-label">Best Interview Score</div>
          </div>
        </div>

        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'var(--purple-50)', color: 'var(--purple-600)' }}>
            <HelpCircle size={24} />
          </div>
          <div>
            <div className="stat-value">{historyLoading ? '...' : totalQuestionsAnswered}</div>
            <div className="stat-label">Questions Answered</div>
          </div>
        </div>
      </div>

      {/* Start New Interview + Category Picker */}
      <div className="card" style={{ marginTop: 24 }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            marginBottom: 18,
          }}
        >
          <div>
            <h2 style={{ fontSize: '1.25rem', marginBottom: 4 }}>Select Interview Category</h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--slate-500)' }}>
              Pick a track and choose 5 to 10 questions to begin a focused practice round.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <label htmlFor="dash-qcount" style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--navy-900)' }}>
              Questions:
            </label>
            <select
              id="dash-qcount"
              className="form-select"
              style={{ width: 'auto', padding: '7px 12px' }}
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
            >
              <option value={5}>5 Questions</option>
              <option value={7}>7 Questions</option>
              <option value={10}>10 Questions</option>
            </select>
            <button type="button" className="btn btn-primary btn-sm" onClick={handleStartNew}>
              Launch Session <ArrowRight size={15} />
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {INTERVIEW_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                className={`btn btn-sm ${active ? 'btn-navy' : 'btn-outline'}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {active && <CheckCircle2 size={14} />}
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Two-Column Lower Dashboard */}
      <div className="dashboard-main-grid">
        {/* Recent Interview Activity */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <h2 style={{ fontSize: '1.2rem' }}>Recent Interview Activity</h2>
            <Link to="/history" className="btn btn-secondary btn-sm">
              View All
            </Link>
          </div>

          {historyLoading ? (
            <div style={{ textAlign: 'center', padding: '32px 16px' }}>
              <div className="spinner" style={{ margin: '0 auto 10px', color: 'var(--purple-600)' }} />
              <p style={{ color: 'var(--slate-500)', fontSize: '0.9rem' }}>Loading your activity...</p>
            </div>
          ) : interviews.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '32px 16px', color: 'var(--slate-500)' }}>
              <p style={{ marginBottom: 14 }}>No mock interviews completed yet.</p>
              <button type="button" className="btn btn-primary btn-sm" onClick={handleStartNew}>
                Start Your First Interview
              </button>
            </div>
          ) : (
            <div className="history-list">
              {interviews.slice(0, 4).map((item) => (
                <div key={item.id} className="history-row" style={{ padding: '14px 16px' }}>
                  <div>
                    <div style={{ fontWeight: 700, color: 'var(--navy-900)' }}>{item.categoryName}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--slate-500)' }}>
                      {new Date(item.createdAt).toLocaleDateString()} • {item.totalQuestions} Questions
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    {typeof item.overallScore === 'number' ? (
                      <span
                        className={`badge ${
                          item.overallScore >= 75
                            ? 'badge-success'
                            : item.overallScore >= 55
                            ? 'badge-warning'
                            : 'badge-danger'
                        }`}
                      >
                        {item.overallScore}/100
                      </span>
                    ) : (
                      <span className="badge badge-warning">Pending AI</span>
                    )}
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => navigate(`/results/${item.id}`, { state: { result: item } })}
                    >
                      View
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Skills Improvement */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <Sparkles size={20} color="var(--purple-600)" />
            <h2 style={{ fontSize: '1.2rem' }}>Skills Improvement</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: 600 }}>
                <span>Answer Relevance</span>
                <span>{evaluatedSessions.length ? `${relevanceAvg}%` : 'No evaluated data'}</span>
              </div>
              <div className="skill-bar-track">
                <div className="skill-bar-fill" style={{ width: `${relevanceAvg}%` }} />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: 600 }}>
                <span>Communication Clarity</span>
                <span>{evaluatedSessions.length ? `${clarityAvg}%` : 'No evaluated data'}</span>
              </div>
              <div className="skill-bar-track">
                <div className="skill-bar-fill" style={{ width: `${clarityAvg}%` }} />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: 600 }}>
                <span>Answer Completeness</span>
                <span>{evaluatedSessions.length ? `${completenessAvg}%` : 'No evaluated data'}</span>
              </div>
              <div className="skill-bar-track">
                <div className="skill-bar-fill" style={{ width: `${completenessAvg}%` }} />
              </div>
            </div>
          </div>

          <div className="alert alert-info" style={{ marginTop: 20, marginBottom: 0 }}>
            <TrendingUp size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <span style={{ fontSize: '0.85rem' }}>
              {evaluatedSessions.length === 0
                ? 'Complete an AI-evaluated session to track relevance, clarity, and completeness.'
                : completenessAvg < clarityAvg
                ? 'Tip: Boost Completeness by adding a real project example and measurable outcome to every answer.'
                : 'Tip: Keep practicing consistently across categories to maintain 80+ scores!'}
            </span>
          </div>
        </div>
      </div>

      {/* Recommended Questions */}
      <div className="card" style={{ marginTop: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
          <BookOpen size={20} color="var(--purple-600)" />
          <h2 style={{ fontSize: '1.2rem' }}>Recommended Questions to Practice Next</h2>
        </div>

        <div className="grid-2" style={{ gap: 16 }}>
          {recommended.map((q) => (
            <div
              key={q.id}
              style={{
                border: '1px solid var(--slate-200)',
                borderRadius: 'var(--radius-md)',
                padding: 18,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 12,
                background: 'var(--slate-50)',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span className="badge badge-purple">{q.categoryName}</span>
                  <span className="badge badge-navy">{q.difficulty}</span>
                </div>
                <p style={{ fontWeight: 600, color: 'var(--navy-900)', fontSize: '0.96rem' }}>{q.question}</p>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                style={{ alignSelf: 'flex-start' }}
                onClick={() => navigate(`/interview/${q.categoryId}?count=5`)}
              >
                Practice {q.categoryName} <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
