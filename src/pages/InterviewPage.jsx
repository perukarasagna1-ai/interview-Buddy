import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Lightbulb,
  AlertCircle,
  Sparkles,
  CheckCircle2,
  ArrowLeft,
  SlidersHorizontal,
} from 'lucide-react';
import { getCategoryById, getQuestionsForSession } from '../data/questionBank';
import { evaluateInterviewSession, isAIConfigured } from '../services/aiEvaluator';
import { useApp } from '../context/AppContext';

export default function InterviewPage() {
  const { categoryId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, recordInterview, showToast, setSettingsOpen } = useApp();

  const category = getCategoryById(categoryId);
  const requestedCount = Math.max(5, Math.min(10, Number(searchParams.get('count')) || 5));

  const questions = useMemo(
    () => getQuestionsForSession(category.id, requestedCount),
    [category.id, requestedCount]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answerText, setAnswerText] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [submittedAnswers, setSubmittedAnswers] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');
  const [evaluating, setEvaluating] = useState(false);

  useEffect(() => {
    setCurrentIndex(0);
    setAnswerText('');
    setShowHint(false);
    setSubmittedAnswers([]);
    setErrorMsg('');
    setEvaluating(false);
  }, [category.id, requestedCount]);

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  const completedCount = submittedAnswers.length;
  const progressPercent = Math.round((completedCount / totalQuestions) * 100);
  const isLastQuestion = currentIndex === totalQuestions - 1;
  const aiReady = isAIConfigured();

  const wordCount = answerText.trim() ? answerText.trim().split(/\s+/).length : 0;

  const handleSubmitAnswer = async (e) => {
    e.preventDefault();
    const trimmed = answerText.trim();

    if (trimmed.length < 5) {
      setErrorMsg('Please write a meaningful answer (at least a few words) before submitting.');
      return;
    }

    setErrorMsg('');
    const updatedAnswers = [
      ...submittedAnswers,
      {
        questionId: currentQuestion.id,
        question: currentQuestion.question,
        expectedConcepts: currentQuestion.expectedConcepts,
        sampleAnswer: currentQuestion.sampleAnswer,
        answer: trimmed,
      },
    ];

    setSubmittedAnswers(updatedAnswers);
    setAnswerText('');
    setShowHint(false);

    if (!isLastQuestion) {
      setCurrentIndex((prev) => prev + 1);
      return;
    }

    setEvaluating(true);

    const completedAt = new Date().toISOString();
    let resultPayload = {
      categoryId: category.id,
      categoryName: category.name,
      category: category.name,
      questions: updatedAnswers.map((a) => a.question),
      answers: updatedAnswers.map((a) => ({
        questionId: a.questionId,
        question: a.question,
        answer: a.answer,
        sampleAnswer: a.sampleAnswer,
      })),
      totalQuestions,
      completedQuestions: updatedAnswers.length,
      completedAt,
      createdAt: completedAt,
      evaluated: false,
      overallScore: null,
      status: 'awaiting_ai_evaluation',
      aiError: '',
    };

    if (isAIConfigured()) {
      try {
        const evaluation = await evaluateInterviewSession({
          categoryName: category.name,
          items: updatedAnswers,
        });
        resultPayload = {
          ...resultPayload,
          ...evaluation,
          evaluated: true,
          status: 'completed',
        };
      } catch (aiErr) {
        resultPayload.aiError = aiErr.message || 'AI evaluation failed.';
      }
    } else {
      resultPayload.aiError =
        'AI Evaluator is not configured. Add a Gemini or OpenAI API key in Setup (or .env) to evaluate your answers.';
    }

    if (user) {
      try {
        const saved = await recordInterview(resultPayload);
        if (saved.evaluated) {
          showToast('Interview evaluated and saved to Cloud Firestore!', 'success');
        } else {
          showToast('Practice answers saved to Firestore. Configure AI to evaluate them.', 'info');
        }
        navigate(`/results/${saved.id}`, {
          state: { result: saved },
          replace: true,
        });
      } catch (dbErr) {
        setEvaluating(false);
        setSubmittedAnswers(updatedAnswers.slice(0, -1));
        setAnswerText(trimmed);
        setErrorMsg(dbErr.message || 'Failed to save interview to Firestore.');
      }
    } else {
      showToast('Session finished. Log in to save future interviews to Firestore.', 'info');
      navigate('/results/guest', {
        state: { result: resultPayload },
        replace: true,
      });
    }
  };

  if (evaluating) {
    return (
      <div className="container page-section">
        <div className="interview-shell">
          <div className="card card-navy" style={{ textAlign: 'center', padding: '64px 32px' }}>
            <div
              className="spinner"
              style={{
                width: 44,
                height: 44,
                borderWidth: 4,
                margin: '0 auto 20px',
                color: 'var(--purple-300)',
              }}
            />
            <h2 style={{ fontSize: '1.6rem', marginBottom: 10 }}>
              {aiReady ? 'Evaluating & Saving Your Interview...' : 'Saving Your Interview Session...'}
            </h2>
            <p style={{ color: 'var(--purple-200)', maxWidth: 480, margin: '0 auto' }}>
              {aiReady
                ? `Running AI evaluation on your ${totalQuestions} answers and storing results in Cloud Firestore.`
                : `Storing your ${totalQuestions} interview questions and answers safely in Cloud Firestore.`}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container page-section animate-fade-up">
      <div className="interview-shell">
        {!user && (
          <div className="alert alert-info" style={{ marginBottom: 16 }}>
            <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>
              You are practicing as a guest.{' '}
              <Link to="/login" style={{ textDecoration: 'underline', fontWeight: 700 }}>
                Log in
              </Link>{' '}
              to save your interview questions, answers, and AI feedback to Firestore.
            </span>
          </div>
        )}

        {!aiReady && (
          <div
            className="alert alert-error"
            style={{ marginBottom: 16, justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <AlertCircle size={18} style={{ flexShrink: 0 }} />
              <span>
                AI Evaluator is not configured yet. Answers will still be saved, and you can add an API key in Setup for AI scoring.
              </span>
            </div>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setSettingsOpen(true)}>
              <SlidersHorizontal size={14} /> Open Setup
            </button>
          </div>
        )}

        {/* Top Bar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            marginBottom: 20,
          }}
        >
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => navigate('/categories')}
          >
            <ArrowLeft size={15} /> Change Category
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="badge badge-purple">{category.name}</span>
            <span className="badge badge-navy">{currentQuestion?.difficulty}</span>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="step-pills" aria-hidden="true">
          {questions.map((_, idx) => (
            <div
              key={idx}
              className={`step-pill ${
                idx < completedCount ? 'done' : idx === currentIndex ? 'active' : ''
              }`}
            />
          ))}
        </div>
        <div className="progress-header">
          <span>
            Question {currentIndex + 1} of {totalQuestions}
          </span>
          <span style={{ color: 'var(--purple-700)' }}>
            {completedCount} of {totalQuestions} completed ({progressPercent}%)
          </span>
        </div>
        <div className="progress-track" role="progressbar" aria-valuenow={progressPercent} aria-valuemin={0} aria-valuemax={100}>
          <div className="progress-fill" style={{ width: `${Math.max(progressPercent, 6)}%` }} />
        </div>

        {/* Question Card */}
        <div className="question-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--purple-600)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Mock Interview Prompt
            </span>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setShowHint((prev) => !prev)}
            >
              <Lightbulb size={15} />
              {showHint ? 'Hide Answering Tip' : 'Need a Hint?'}
            </button>
          </div>

          <h1 className="question-text">{currentQuestion?.question}</h1>

          {showHint && (
            <div className="alert alert-info animate-fade" style={{ marginBottom: 18 }}>
              <Lightbulb size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                <strong>Tip:</strong> {currentQuestion?.hint}
              </span>
            </div>
          )}

          {errorMsg && (
            <div className="alert alert-error" role="alert">
              <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmitAnswer}>
            <div className="form-group">
              <label className="form-label" htmlFor="interview-answer">
                Your Answer
              </label>
              <textarea
                id="interview-answer"
                className={`form-textarea answer-textarea ${errorMsg ? 'error' : ''}`}
                placeholder="Type your response clearly here. Tip: Include key concepts, structure your points, and mention a concrete example when possible..."
                value={answerText}
                onChange={(e) => {
                  setAnswerText(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
              />
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginTop: 8,
                  fontSize: '0.82rem',
                  color: 'var(--slate-500)',
                }}
              >
                <span>{wordCount} word{wordCount === 1 ? '' : 's'}</span>
                <span>Aim for 35–100 words for a well-rounded response</span>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 12,
                marginTop: 10,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', color: 'var(--slate-500)' }}>
                <CheckCircle2 size={16} color="var(--success-500)" />
                <span>
                  {isLastQuestion
                    ? 'Final question — saves answers & runs AI feedback'
                    : 'Next question loads immediately after submission'}
                </span>
              </div>

              <button type="submit" className="btn btn-primary btn-lg">
                {isLastQuestion ? (
                  <>
                    <Sparkles size={18} />
                    Submit & Get AI Feedback
                  </>
                ) : (
                  <>
                    Submit Answer
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
