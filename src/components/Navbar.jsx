import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  PlayCircle,
  History,
  LogOut,
  Menu,
  X,
  SlidersHorizontal,
  Home,
  UserCircle,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { user, logout, setSettingsOpen } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    setMenuOpen(false);
    navigate('/');
  };

  const closeMenu = () => setMenuOpen(false);

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'U';

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand-link" onClick={closeMenu}>
          <BrandLogo size={36} />
          <span>AI Interview Buddy</span>
          <span className="brand-badge">AI</span>
        </Link>

        <nav className="nav-links" aria-label="Primary Navigation">
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <Home size={16} />
            Home
          </NavLink>
          <NavLink to="/categories" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <PlayCircle size={16} />
            Practice
          </NavLink>
          {user && (
            <>
              <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <LayoutDashboard size={16} />
                Dashboard
              </NavLink>
              <NavLink to="/history" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <History size={16} />
                History
              </NavLink>
              <NavLink to="/profile" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <UserCircle size={16} />
                Profile
              </NavLink>
            </>
          )}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="btn btn-outline-light btn-sm"
            onClick={() => setSettingsOpen(true)}
            title="Configure Firebase & AI"
          >
            <SlidersHorizontal size={15} />
            Setup
          </button>

          {user ? (
            <>
              <Link to="/profile" className="user-pill" title={`View profile (${user.name})`}>
                <span className="user-avatar">{initials}</span>
                <span>{user.name}</span>
              </Link>
              <button type="button" className="btn btn-outline-light btn-sm" onClick={handleLogout}>
                <LogOut size={15} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline-light btn-sm">
                Login
              </Link>
              <Link to="/signup" className="btn btn-primary btn-sm">
                Sign Up
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        <NavLink to="/" end className="nav-link" onClick={closeMenu}>
          Home
        </NavLink>
        <NavLink to="/categories" className="nav-link" onClick={closeMenu}>
          Practice Categories
        </NavLink>
        {user ? (
          <>
            <NavLink to="/dashboard" className="nav-link" onClick={closeMenu}>
              Dashboard ({user.name})
            </NavLink>
            <NavLink to="/history" className="nav-link" onClick={closeMenu}>
              Interview History
            </NavLink>
            <NavLink to="/profile" className="nav-link" onClick={closeMenu}>
              User Profile
            </NavLink>
            <button
              type="button"
              className="btn btn-outline-light btn-sm"
              onClick={() => {
                closeMenu();
                setSettingsOpen(true);
              }}
            >
              <SlidersHorizontal size={15} /> Firebase & AI Setup
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={handleLogout}>
              <LogOut size={15} /> Logout
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              className="btn btn-outline-light btn-sm"
              onClick={() => {
                closeMenu();
                setSettingsOpen(true);
              }}
            >
              <SlidersHorizontal size={15} /> Firebase & AI Setup
            </button>
            <Link to="/login" className="btn btn-outline-light btn-sm" onClick={closeMenu}>
              Login
            </Link>
            <Link to="/signup" className="btn btn-primary btn-sm" onClick={closeMenu}>
              Create Free Account
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
