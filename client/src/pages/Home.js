// src/pages/Home.js — Landing Page
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const features = [
  { icon: '😊', title: 'Mood Tracker',     desc: 'Log your daily mood with emojis and see your emotional journey on a chart.',     link: '/mood' },
  { icon: '💬', title: 'Community Support', desc: 'Share feelings anonymously and receive support from a caring community.',        link: '/community' },
  { icon: '📚', title: 'Resources',         desc: 'Access curated articles, exercises, and hotlines for mental wellness.',          link: '/resources' },
  { icon: '👩‍⚕️', title: 'Counselors',       desc: 'Browse professional counselors and reach out for personalized support.',        link: '/counselors' },
];

export default function Home() {
  const { user } = useAuth();

  return (
    <div>
      {/* ── Hero ── */}
      <section className="hero-section">
        <div className="container">
          <h1>Your Mental Health Matters 💚</h1>
          <p>
            A safe, supportive space to track your mood, share your feelings,
            and find the help you deserve — every single day.
          </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            {user ? (
              <Link to="/dashboard" className="btn btn-light btn-lg fw-bold text-success px-4">
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link to="/register" className="btn btn-light btn-lg fw-bold text-success px-4">
                  Get Started Free
                </Link>
                <Link to="/login" className="btn btn-outline-light btn-lg px-4">
                  Login
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="page-wrapper">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Everything You Need to Feel Better</h2>
            <p className="text-muted mt-2">Simple tools designed to support your mental wellness journey</p>
          </div>
          <div className="row g-4">
            {features.map((f, i) => (
              <div className="col-md-6 col-lg-3" key={i}>
                <div className="card h-100 p-4">
                  <div className="feature-icon">{f.icon}</div>
                  <h5 className="fw-bold">{f.title}</h5>
                  <p style={{ fontSize: '0.9rem' }}>{f.desc}</p>
                  <Link to={f.link} className="btn btn-teal btn-sm mt-auto">
                    Explore <i className="bi bi-arrow-right ms-1"></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* ── Stats row ── */}
          <div className="row g-4 mt-4 text-center">
            {[
              { num: '10K+', label: 'Users Supported' },
              { num: '50K+', label: 'Mood Entries' },
              { num: '1K+',  label: 'Community Posts' },
              { num: '24/7', label: 'Available' },
            ].map((s, i) => (
              <div className="col-6 col-md-3" key={i}>
                <div className="card stat-card">
                  <div className="stat-number">{s.num}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* ── CTA ── */}
          {!user && (
            <div className="text-center mt-5 p-5 card" style={{ background: 'linear-gradient(135deg,#0f766e22,#0e749022)' }}>
              <h3 className="fw-bold mb-3">Ready to Start Your Journey? 🌱</h3>
              <p className="text-muted mb-4">
                Join thousands of people taking small, meaningful steps toward better mental health.
              </p>
              <Link to="/register" className="btn btn-teal btn-lg px-5">
                Create Free Account
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
