import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useApp } from '../context/AppContext';

export default function Footer() {
  const { user, setSettingsOpen } = useApp();
  const navigate = useNavigate();

  const sectorLinks = [
    { label: 'Technology & Coding', sector: 'Technology & Coding' },
    { label: 'Data Science & AI', sector: 'Data & Analytics' },
    { label: 'Business & Product', sector: 'Business & Management' },
    { label: 'Finance & Banking', sector: 'Finance & Consulting' },
    { label: 'Healthcare & Services', sector: 'Healthcare & Services' },
    { label: 'Career & HR', sector: 'Career & HR' },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-columns">
          {/* Brand Column */}
          <div>
            <Link to="/" className="brand-link" style={{ marginBottom: 12 }}>
              <BrandLogo size={34} />
              <span>AI Interview Buddy</span>
            </Link>
            <p style={{ fontSize: '0.9rem', color: 'var(--slate-400)', marginBottom: 16, maxWidth: 300 }}>
              Practice Today, Succeed Tomorrow. Build real confidence with mock interviews across tech, business, finance, healthcare, and HR.
            </p>
            <button
              type="button"
              className="btn btn-outline-light btn-sm"
              onClick={() => setSettingsOpen(true)}
            >
              <SlidersHorizontal size={14} />
              Firebase &amp; AI Setup
            </button>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="footer-heading">Platform</h3>
            <ul className="footer-list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/categories">All Interview Categories</Link></li>
              {user ? (
                <>
                  <li><Link to="/dashboard">Dashboard</Link></li>
                  <li><Link to="/history">Interview History</Link></li>
                  <li><Link to="/profile">User Profile</Link></li>
                </>
              ) : (
                <>
                  <li><Link to="/login">Log In</Link></li>
                  <li><Link to="/signup">Create Free Account</Link></li>
                </>
              )}
            </ul>
          </div>

          {/* Sectors Column */}
          <div>
            <h3 className="footer-heading">Interview Sectors</h3>
            <ul className="footer-list">
              {sectorLinks.map((item) => (
                <li key={item.sector}>
                  <button
                    type="button"
                    className="footer-link-btn"
                    onClick={() =>
                      navigate(`/categories?sector=${encodeURIComponent(item.sector)}`)
                    }
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Practice Column */}
          <div>
            <h3 className="footer-heading">Quick Start Practice</h3>
            <ul className="footer-list">
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => navigate('/interview/hr?count=5')}
                >
                  5-Q HR Interview <ArrowUpRight size={13} />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => navigate('/interview/technical?count=5')}
                >
                  5-Q Technical Interview <ArrowUpRight size={13} />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => navigate('/interview/datascience?count=5')}
                >
                  5-Q Data Science &amp; AI <ArrowUpRight size={13} />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => navigate('/interview/finance?count=5')}
                >
                  5-Q Finance &amp; Banking <ArrowUpRight size={13} />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => navigate('/interview/healthcare?count=5')}
                >
                  5-Q Healthcare <ArrowUpRight size={13} />
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} AI Interview Buddy. Built for students &amp; job seekers.</span>
          <span>12 Career Tracks • 6 Industry Sectors • Powered by React &amp; Firebase</span>
        </div>
      </div>
    </footer>
  );
}
