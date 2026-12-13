import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Eye, RotateCcw, Trash2, Play, Filter, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { INTERVIEW_CATEGORIES } from '../data/questionBank';

export default function HistoryPage() {
  const { interviews, historyLoading, historyError, removeInterview, showToast } = useApp();
  const navigate = useNavigate();
  const [filterCat, setFilterCat] = useState('all');

  const filtered =
    filterCat === 'all'
      ? interviews
      : interviews.filter((item) => item.categoryId === filterCat);

  const handleDelete = async (id, catName) => {
    if (window.confirm(`Delete this ${catName} interview record from Firestore?`)) {
      try {
        await removeInterview(id);
      } catch (err) {
        showToast(err.message || 'Failed to delete interview record.', 'error');
      }
    }
  };

  return (
    <div className="container page-section animate-fade-up">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 16,
          marginBottom: 28,
        }}
      >
        <div>
          <span className="section-eyebrow">Progress Archive</span>
          <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>Interview History</h1>
          <p style={{ color: 'var(--slate-600)' }}>
            Review your saved Firestore interview dates, categories, scores, and detailed AI feedback.
          </p>
        </div>

        <button type="button" className="btn btn-primary" onClick={() => navigate('/categories')}>
          <Play size={16} />
          New Mock Interview
        </button>
      </div>

      {historyError && (
        <div className="alert alert-error" role="alert" style={{ marginBottom: 20 }}>
          <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>{historyError}</span>
        </div>
      )}

      {/* Category Filter */}
      <div className="card" style={{ padding: '16px 20px', marginBottom: 22 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600, fontSize: '0.9rem' }}>
            <Filter size={16} color="var(--purple-600)" />
            Filter by Category:
          </div>
          <select
            className="form-select"
            style={{ width: 'auto', minWidth: 220 }}
            value={filterCat}
            onChange={(e) => setFilterCat(e.target.value)}
            aria-label="Filter interviews by category"
          >
            <option value="all">All Categories ({interviews.length})</option>
            {INTERVIEW_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {historyLoading ? (
        <div className="card" style={{ textAlign: 'center', padding: 48 }}>
          <div className="spinner" style={{ margin: '0 auto 12px', color: 'var(--purple-600)' }} />
          <p style={{ color: 'var(--slate-500)' }}>Loading interview history from Firestore...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '54px 24px' }}>
          <h2 style={{ fontSize: '1.3rem', marginBottom: 8 }}>No Saved Interviews Found</h2>
          <p style={{ color: 'var(--slate-500)', marginBottom: 20 }}>
            {interviews.length === 0
              ? 'Complete your first mock interview to see your scores and feedback stored here.'
              : 'No interviews match the selected category filter.'}
          </p>
          <button type="button" className="btn btn-primary" onClick={() => navigate('/categories')}>
            Start Practicing Now
          </button>
        </div>
      ) : (
        <div className="history-list">
          {filtered.map((item) => (
            <div key={item.id} className="history-row">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 4 }}>
                  <h3 style={{ fontSize: '1.08rem' }}>{item.categoryName}</h3>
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
                      Score: {item.overallScore}/100
                    </span>
                  ) : (
                    <span className="badge badge-warning">Pending AI Evaluation</span>
                  )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', fontSize: '0.85rem', color: 'var(--slate-500)' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <Calendar size={14} />
                    {new Date(item.createdAt).toLocaleString()}
                  </span>
                  <span>{item.completedQuestions ?? item.totalQuestions} Questions Answered</span>
                  <span>{item.engine || 'Awaiting AI Key'}</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => navigate(`/results/${item.id}`, { state: { result: item } })}
                >
                  <Eye size={15} />
                  View Feedback
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() =>
                    navigate(`/interview/${item.categoryId || 'hr'}?count=${item.totalQuestions || 5}`)
                  }
                >
                  <RotateCcw size={15} />
                  Retry
                </button>
                <button
                  type="button"
                  className="btn btn-danger-ghost btn-sm"
                  onClick={() => handleDelete(item.id, item.categoryName)}
                  title="Delete record"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
