import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  RotateCcw,
  LayoutDashboard,
  History,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  SlidersHorizontal,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getInterviewById } from '../services/storageService';
import { evaluateInterviewSession, isAIConfigured } from '../services/aiEvaluator';

export default function ResultsPage() {
  const { interviewId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { interviews, user, setSettingsOpen, attachEvaluationToInterview, showToast } = useApp();

  const stateResult = location.state?.result;
  const savedMatch = interviews.find((item) => item.id === interviewId);

  const [fetchedResult, setFetchedResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [evaluatingNow, setEvaluatingNow] = useState(false);
  const [evalError, setEvalError] = useState('');
  const [expandedModel, setExpandedModel] = useState({});

  const result = stateResult || savedMatch || fetchedResult;

  useEffect(() => {
    let active = true;
    if (!result && interviewId && interviewId !== 'guest' && user) {
      setLoading(true);
      getInterviewById(interviewId)
        .then((docData) => {
          if (active && docData) setFetchedResult(docData);
        })
        .catch(() => {})
        .finally(() => {
          if (active) setLoading(false);
        });
    }
    return () => {
      active = false;
    };
  }, [interviewId, result, user]);

  const handleRunEvaluationNow = async () => {
    if (!result) return;
    setEvalError('');
    if (!isAIConfigured()) {
      setSettingsOpen(true);
      return;
    }

    setEvaluatingNow(true);
    try {
      const items = (result.answers || []).map((a) => ({
        question: a.question,
        answer: a.answer,
        sampleAnswer: a.sampleAnswer || '',
        expectedConcepts: [],
      }));

      const evaluation = await evaluateInterviewSession({
        categoryName: result.categoryName || result.category || 'Interview',
        items,
      });

      if (user && result.id && result.id !== 'guest') {
        const updated = await attachEvaluationToInterview(result.id, evaluation);
        setFetchedResult(updated);
        showToast('AI evaluation completed and saved to Firestore!', 'success');
      } else {
        setFetchedResult({ ...result, ...evaluation, evaluated: true, status: 'completed' });
        showToast('AI evaluation completed!', 'success');
      }
    } catch (err) {
      setEvalError(err.message || 'Unable to run AI evaluation.');
    } finally {
      setEvaluatingNow(false);
    }
  };

  if (loading) {
    return (
      <div className="container page-section" style={{ textAlign: 'center', padding: '72px 20px' }}>
        <div className="spinner" style={{ margin: '0 auto 12px', color: 'var(--purple-600)' }} />
        <p style={{ color: 'var(--slate-600)' }}>Loading interview report from Firestore...</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="container page-section" style={{ textAlign: 'center', maxWidth: 560 }}>
        <div className="card">
          <h1 style={{ fontSize: '1.5rem', marginBottom: 10 }}>Interview Results Not Found</h1>
          <p style={{ color: 'var(--slate-600)', marginBottom: 20 }}>
            Start a new mock interview or open one of your saved sessions from History.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
            <Link to="/categories" className="btn btn-primary">
              Start New Interview
            </Link>
            {user && (
              <Link to="/history" className="btn btn-outline">
                View History
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Handle un-evaluated interview (no fake scores!)
  if (!result.evaluated || typeof result.overallScore !== 'number') {
    const rawAnswers = result.answers || [];
    return (
      <div className="container page-section animate-fade-up">
        <div className="card card-navy" style={{ marginBottom: 24 }}>
          <span className="badge badge-warning" style={{ marginBottom: 12 }}>
            AI Evaluation Pending
          </span>
          <h1 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.1rem)', marginBottom: 10 }}>
            {result.categoryName} — Answers Saved
          </h1>
          <p style={{ color: 'var(--purple-200)', marginBottom: 18 }}>
            Total Questions Answered: <strong>{result.completedQuestions ?? result.totalQuestions}</strong> • Completed on{' '}
            {new Date(result.createdAt).toLocaleString()}
          </p>

          <div className="alert alert-error" style={{ marginBottom: 18 }}>
            <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>
              {evalError ||
                result.aiError ||
                'AI Evaluator is not configured. Configure a Gemini or OpenAI API key to evaluate your submitted answers.'}
            </span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleRunEvaluationNow}
              disabled={evaluatingNow}
            >
              {evaluatingNow ? (
                <>
                  <span className="spinner" /> Evaluating...
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  {isAIConfigured() ? 'Run AI Evaluation Now' : 'Configure AI & Evaluate'}
                </>
              )}
            </button>
            <button type="button" className="btn btn-outline-light" onClick={() => setSettingsOpen(true)}>
              <SlidersHorizontal size={16} /> Open AI Setup
            </button>
            <button
              type="button"
              className="btn btn-outline-light"
              onClick={() =>
                navigate(`/interview/${result.categoryId || 'hr'}?count=${result.totalQuestions || 5}`)
              }
            >
              <RotateCcw size={16} /> Retry Interview
            </button>
            {user && (
              <Link to="/history" className="btn btn-outline-light">
                <History size={16} /> History
              </Link>
            )}
          </div>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.25rem', marginBottom: 16 }}>Your Submitted Answers</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {rawAnswers.map((item, idx) => (
              <div
                key={idx}
                style={{
                  border: '1px solid var(--slate-200)',
                  borderRadius: 'var(--radius-md)',
                  padding: 18,
                  background: 'var(--slate-50)',
                }}
              >
                <span className="badge badge-navy" style={{ marginBottom: 8 }}>
                  Question {idx + 1}
                </span>
                <h3 style={{ fontSize: '1.03rem', marginBottom: 8 }}>{item.question}</h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--slate-800)' }}>{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const score = result.overallScore ?? 0;
  const ringDeg = Math.round((score / 100) * 360);
  const ringColor = score >= 75 ? '#10B981' : score >= 55 ? '#F59E0B' : '#EF4444';

  const toggleModel = (idx) => {
    setExpandedModel((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="container page-section animate-fade-up">
      {/* Score Banner */}
      <div className="score-banner">
        <div style={{ flex: 1, minWidth: 260 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
            <span className="badge badge-purple">{result.categoryName}</span>
            <span className="badge" style={{ background: 'rgba(255,255,255,0.14)', color: 'var(--white)' }}>
              {result.engine || 'AI Evaluator'}
            </span>
          </div>
          <h1 style={{ color: 'var(--white)', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', marginBottom: 10 }}>
            Interview Performance Report
          </h1>
          <p style={{ color: 'var(--purple-200)', marginBottom: 18 }}>
            Total Questions Answered: <strong>{result.completedQuestions ?? result.totalQuestions}</strong> • Completed on{' '}
            {new Date(result.createdAt).toLocaleString()}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() =>
                navigate(`/interview/${result.categoryId || 'hr'}?count=${result.totalQuestions || 5}`)
              }
            >
              <RotateCcw size={16} />
              Retry Interview
            </button>
            {user ? (
              <>
                <Link to="/dashboard" className="btn btn-outline-light">
                  <LayoutDashboard size={16} />
                  Dashboard
                </Link>
                <Link to="/history" className="btn btn-outline-light">
                  <History size={16} />
                  Interview History
                </Link>
              </>
            ) : (
              <Link to="/signup" className="btn btn-outline-light">
                Sign Up to Save Results
              </Link>
            )}
          </div>
        </div>

        <div
          className="score-ring"
          style={{
            background: `conic-gradient(${ringColor} ${ringDeg}deg, rgba(255,255,255,0.14) ${ringDeg}deg)`,
          }}
        >
          <div className="score-ring-inner">
            <span className="score-ring-value">{score}</span>
            <span className="score-ring-max">out of 100</span>
          </div>
        </div>
      </div>

      {/* Sub-metrics: Relevance, Clarity, Completeness */}
      <div className="grid-3" style={{ marginBottom: 24 }}>
        {[
          { key: 'relevance', label: 'Answer Relevance' },
          { key: 'clarity', label: 'Communication Clarity' },
          { key: 'completeness', label: 'Completeness & Depth' },
        ].map(({ key, label }) => {
          const metric = result.metrics?.[key] || { score: score, summary: '' };
          return (
            <div key={key} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <h3 style={{ fontSize: '1.05rem' }}>{label}</h3>
                <span className="badge badge-purple">{metric.score}/100</span>
              </div>
              <div className="skill-bar-track" style={{ marginBottom: 12 }}>
                <div className="skill-bar-fill" style={{ width: `${metric.score}%` }} />
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--slate-600)' }}>{metric.summary}</p>
            </div>
          );
        })}
      </div>

      {/* Strong Points, Areas to Improve, Suggestions */}
      <div className="grid-3" style={{ marginBottom: 28 }}>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <CheckCircle2 size={20} color="var(--success-600)" />
            <h2 style={{ fontSize: '1.12rem' }}>Strong Points</h2>
          </div>
          <ul style={{ paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.91rem' }}>
            {(result.strongPoints || []).map((pt, i) => (
              <li key={i} style={{ color: 'var(--slate-700)' }}>{pt}</li>
            ))}
          </ul>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <AlertTriangle size={20} color="var(--warning-600)" />
            <h2 style={{ fontSize: '1.12rem' }}>Areas to Improve</h2>
          </div>
          <ul style={{ paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.91rem' }}>
            {(result.areasToImprove || []).map((area, i) => (
              <li key={i} style={{ color: 'var(--slate-700)' }}>{area}</li>
            ))}
          </ul>
        </div>

        <div className="card card-purple">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <Sparkles size={20} color="var(--purple-700)" />
            <h2 style={{ fontSize: '1.12rem' }}>Future Suggestions</h2>
          </div>
          <ul style={{ paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.91rem' }}>
            {(result.suggestions || []).map((sug, i) => (
              <li key={i} style={{ color: 'var(--navy-900)' }}>{sug}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Per-Question Detailed Feedback */}
      <div className="card">
        <h2 style={{ fontSize: '1.3rem', marginBottom: 18 }}>Question-by-Question Feedback</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {(result.questionFeedback || []).map((qf, idx) => (
            <div
              key={idx}
              style={{
                border: '1px solid var(--slate-200)',
                borderRadius: 'var(--radius-md)',
                padding: 20,
                background: 'var(--slate-50)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 10,
                  marginBottom: 10,
                }}
              >
                <span className="badge badge-navy">Question {idx + 1}</span>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <span className="badge badge-purple">Score: {qf.score}/100</span>
                  <span className="badge badge-navy">Relevance: {qf.relevanceScore}%</span>
                  <span className="badge badge-navy">Clarity: {qf.clarityScore}%</span>
                  <span className="badge badge-navy">Completeness: {qf.completenessScore}%</span>
                </div>
              </div>

              <h3 style={{ fontSize: '1.05rem', marginBottom: 10 }}>{qf.question}</h3>

              <div
                style={{
                  background: 'var(--white)',
                  border: '1px solid var(--slate-200)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '12px 14px',
                  marginBottom: 12,
                }}
              >
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--slate-500)', marginBottom: 4 }}>
                  YOUR ANSWER
                </div>
                <p style={{ fontSize: '0.92rem', color: 'var(--slate-800)' }}>{qf.userAnswer}</p>
              </div>

              <p style={{ fontSize: '0.92rem', color: 'var(--navy-900)', marginBottom: 8 }}>
                <strong>AI Evaluation:</strong> {qf.feedback}
              </p>

              {qf.betterAnswerTip && (
                <p style={{ fontSize: '0.9rem', color: 'var(--purple-700)', display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                  <Lightbulb size={16} style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>
                    <strong>How to make it stronger:</strong> {qf.betterAnswerTip}
                  </span>
                </p>
              )}

              {qf.modelAnswer && (
                <div style={{ marginTop: 12 }}>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => toggleModel(idx)}
                  >
                    {expandedModel[idx] ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                    {expandedModel[idx] ? 'Hide Sample High-Scoring Answer' : 'View Sample High-Scoring Answer'}
                  </button>

                  {expandedModel[idx] && (
                    <div
                      className="animate-fade"
                      style={{
                        marginTop: 10,
                        padding: '12px 14px',
                        borderRadius: 'var(--radius-sm)',
                        background: 'var(--purple-50)',
                        border: '1px solid var(--purple-200)',
                        fontSize: '0.9rem',
                        color: 'var(--navy-900)',
                      }}
                    >
                      <strong>Sample Answer:</strong> {qf.modelAnswer}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
