// src/components/Navbar.js — Top Navigation Bar
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout, theme, toggleTheme } = useAuth();
  const navigate   = useNavigate();
  const location   = useLocation();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setOpen(false);
  };

  const isActive = (path) => location.pathname === path ? 'nav-link active fw-bold' : 'nav-link';

  return (
    <nav className="navbar navbar-expand-lg">
      <div className="container">
        {/* Brand */}
        <Link className="navbar-brand" to="/">
          🧠 MindCare
        </Link>

        {/* Mobile toggle */}
        <button
          className="navbar-toggler border-0"
          style={{ color: '#fff' }}
          onClick={() => setOpen(!open)}
        >
          <i className={`bi bi-${open ? 'x-lg' : 'list'}`} style={{ fontSize: '1.4rem', color: '#fff' }}></i>
        </button>

        {/* Links */}
        <div className={`collapse navbar-collapse ${open ? 'show' : ''}`}>
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className={isActive('/')} to="/" onClick={() => setOpen(false)}>
                <i className="bi bi-house me-1"></i>Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className={isActive('/resources')} to="/resources" onClick={() => setOpen(false)}>
                <i className="bi bi-book me-1"></i>Resources
              </Link>
            </li>
            <li className="nav-item">
              <Link className={isActive('/counselors')} to="/counselors" onClick={() => setOpen(false)}>
                <i className="bi bi-person-heart me-1"></i>Counselors
              </Link>
            </li>
            {user && (
              <>
                <li className="nav-item">
                  <Link className={isActive('/community')} to="/community" onClick={() => setOpen(false)}>
                    <i className="bi bi-people me-1"></i>Community
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className={isActive('/mood')} to="/mood" onClick={() => setOpen(false)}>
                    <i className="bi bi-emoji-smile me-1"></i>Mood
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className={isActive('/dashboard')} to="/dashboard" onClick={() => setOpen(false)}>
                    <i className="bi bi-speedometer2 me-1"></i>Dashboard
                  </Link>
                </li>
              </>
            )}
          </ul>

          {/* Right side */}
          <div className="d-flex align-items-center gap-2">
            {/* Dark mode toggle */}
            <button
              className="btn btn-sm btn-outline-light rounded-circle"
              style={{ width: 36, height: 36, padding: 0 }}
              onClick={toggleTheme}
              title="Toggle dark mode"
            >
              <i className={`bi bi-${theme === 'dark' ? 'sun' : 'moon'}`}></i>
            </button>

            {user ? (
              <>
                <span className="text-white opacity-75 small d-none d-lg-inline">
                  Hi, {user.name.split(' ')[0]} 👋
                </span>
                <button className="btn btn-sm btn-outline-light" onClick={handleLogout}>
                  <i className="bi bi-box-arrow-right me-1"></i>Logout
                </button>
              </>
            ) : (
              <>
                <Link className="btn btn-sm btn-outline-light" to="/login" onClick={() => setOpen(false)}>
                  Login
                </Link>
                <Link className="btn btn-sm btn-light text-success fw-bold" to="/register" onClick={() => setOpen(false)}>
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
