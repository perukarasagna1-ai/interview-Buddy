import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, Sliders } from 'lucide-react';
import { INTERVIEW_CATEGORIES, INTERVIEW_SECTORS } from '../data/questionBank';
import { getCategoryIcon } from '../data/categoryIcons';
import { useApp } from '../context/AppContext';

export default function CategoriesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSector = searchParams.get('sector') || 'All Sectors';

  const [activeSector, setActiveSector] = useState(
    INTERVIEW_SECTORS.includes(initialSector) ? initialSector : 'All Sectors'
  );
  const [selectedCategory, setSelectedCategory] = useState('hr');
  const [questionCount, setQuestionCount] = useState(5);
  const { user } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    const paramSector = searchParams.get('sector');
    if (paramSector && INTERVIEW_SECTORS.includes(paramSector)) {
      setActiveSector(paramSector);
    }
  }, [searchParams]);

  const filteredCategories =
    activeSector === 'All Sectors'
      ? INTERVIEW_CATEGORIES
      : INTERVIEW_CATEGORIES.filter((cat) => cat.sector === activeSector);

  useEffect(() => {
    if (
      filteredCategories.length > 0 &&
      !filteredCategories.some((cat) => cat.id === selectedCategory)
    ) {
      setSelectedCategory(filteredCategories[0].id);
    }
  }, [activeSector, filteredCategories, selectedCategory]);

  const handleSectorChange = (sector) => {
    setActiveSector(sector);
    if (sector === 'All Sectors') {
      setSearchParams({});
    } else {
      setSearchParams({ sector });
    }
  };

  const handleStart = (catId = selectedCategory) => {
    navigate(`/interview/${catId}?count=${questionCount}`);
  };

  return (
    <div className="container page-section animate-fade-up">
      <div className="section-header" style={{ marginBottom: 28 }}>
        <span className="section-eyebrow">Multi-Sector Mock Interview Setup</span>
        <h1>Select an Interview Category</h1>
        <p>
          Explore 12 specialized interview tracks across 6 sectors and pick 5–10 questions per session.{' '}
          {!user && 'Log in or sign up anytime to save your scores and history.'}
        </p>
      </div>

      {/* Sector Filter Tabs */}
      <div className="sector-tabs" role="tablist" aria-label="Filter categories by sector">
        {INTERVIEW_SECTORS.map((sector) => (
          <button
            key={sector}
            type="button"
            role="tab"
            aria-selected={activeSector === sector}
            className={`btn btn-sm ${activeSector === sector ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => handleSectorChange(sector)}
          >
            {sector}
          </button>
        ))}
      </div>

      {/* Session Length Bar */}
      <div
        className="card card-purple"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          marginBottom: 28,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="feature-icon-wrap" style={{ marginBottom: 0, background: 'var(--white)' }}>
            <Sliders size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.05rem' }}>Questions Per Session</h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--slate-600)' }}>
              Each mock interview includes 5 to 10 curated questions.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          {[5, 7, 10].map((count) => (
            <button
              key={count}
              type="button"
              className={`btn btn-sm ${questionCount === count ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setQuestionCount(count)}
            >
              {count} Questions
            </button>
          ))}
          <button type="button" className="btn btn-navy btn-sm" onClick={() => handleStart(selectedCategory)}>
            Start Selected
            <ArrowRight size={15} />
          </button>
        </div>
      </div>

      {/* Category Cards */}
      <div className="category-grid">
        {filteredCategories.map((cat) => {
          const Icon = getCategoryIcon(cat.id);
          const isSelected = selectedCategory === cat.id;

          return (
            <div
              key={cat.id}
              className={`category-card ${isSelected ? 'selected' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
              style={{ cursor: 'pointer' }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <div className="feature-icon-wrap" style={{ marginBottom: 0 }}>
                    <Icon size={22} />
                  </div>
                  <span className="badge badge-navy">{cat.difficulty}</span>
                </div>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--purple-600)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>
                  {cat.sector}
                </div>
                <h2 style={{ fontSize: '1.14rem', marginBottom: 8 }}>{cat.name}</h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--slate-600)' }}>{cat.description}</p>
              </div>

              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  style={{ flex: 1 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleStart(cat.id);
                  }}
                >
                  Start {questionCount} Qs
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
