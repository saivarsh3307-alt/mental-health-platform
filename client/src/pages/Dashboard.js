// src/pages/Dashboard.js — User Dashboard
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import MoodChart from '../components/MoodChart';

export default function Dashboard() {
  const { user } = useAuth();
  const [moodEntries,     setMoodEntries]     = useState([]);
  const [communityPosts,  setCommunityPosts]  = useState([]);
  const [loading,         setLoading]         = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [moodRes, postRes] = await Promise.all([
          API.get('/mood'),
          API.get('/community?limit=3'),
        ]);
        setMoodEntries(moodRes.data);
        setCommunityPosts(postRes.data.posts || []);
      } catch (err) {
        console.error('Dashboard fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner-border text-success"></div>
      </div>
    );
  }

  // Calculate mood average
  const avgMood = moodEntries.length
    ? (moodEntries.reduce((a, e) => a + e.mood, 0) / moodEntries.length).toFixed(1)
    : '-';

  const latestMood = moodEntries[0];
  const moodEmojis = ['', '😢', '😕', '😐', '😊', '😄'];

  return (
    <div className="page-wrapper">
      <div className="container">

        {/* ── Welcome Header ── */}
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
          <div>
            <h2 className="fw-bold mb-0">Good day, {user.name.split(' ')[0]}! 👋</h2>
            <p className="text-muted mt-1">Here's your mental wellness overview</p>
          </div>
          <Link to="/mood" className="btn btn-teal">
            <i className="bi bi-plus-lg me-2"></i>Log Today's Mood
          </Link>
        </div>

        {/* ── Stats Cards ── */}
        <div className="row g-3 mb-4">
          {[
            { icon: '📊', num: moodEntries.length, label: 'Mood Entries', color: '#0f766e' },
            { icon: '🎯', num: avgMood,             label: 'Avg Mood Score', color: '#6366f1' },
            { icon: '💬', num: communityPosts.length + '+', label: 'Community Posts', color: '#f59e0b' },
            {
              icon: latestMood ? moodEmojis[latestMood.mood] : '❓',
              num:  latestMood ? moodEmojis[latestMood.mood] : 'N/A',
              label: 'Latest Mood',
              color: '#f43f5e',
            },
          ].map((s, i) => (
            <div className="col-6 col-md-3" key={i}>
              <div className="card stat-card">
                <div className="stat-number" style={{ color: s.color, fontSize: i === 3 ? '2.5rem' : '2rem' }}>
                  {s.num}
                </div>
                <div className="stat-label mt-1">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="row g-4">
          {/* ── Mood Chart ── */}
          <div className="col-lg-7">
            <div className="card p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="fw-bold mb-0">
                  <i className="bi bi-graph-up me-2 text-success"></i>Mood History
                </h5>
                <Link to="/mood" className="btn btn-sm btn-outline-success">View All</Link>
              </div>
              <MoodChart entries={moodEntries.slice(0, 14)} />
            </div>
          </div>

          {/* ── Recent Mood Entries ── */}
          <div className="col-lg-5">
            <div className="card p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="fw-bold mb-0">
                  <i className="bi bi-clock-history me-2 text-warning"></i>Recent Entries
                </h5>
                <Link to="/mood" className="btn btn-sm btn-outline-warning">All Moods</Link>
              </div>
              {moodEntries.length === 0 ? (
                <div className="text-center text-muted py-3">
                  <i className="bi bi-emoji-smile" style={{ fontSize: '2rem' }}></i>
                  <p className="mt-2">No entries yet. Log your first mood!</p>
                  <Link to="/mood" className="btn btn-teal btn-sm">Track Mood</Link>
                </div>
              ) : (
                <div style={{ maxHeight: '260px', overflowY: 'auto' }}>
                  {moodEntries.slice(0, 7).map((e) => (
                    <div key={e._id} className="d-flex align-items-center gap-3 py-2 border-bottom" style={{ borderColor: 'var(--card-border)' }}>
                      <span style={{ fontSize: '1.7rem' }}>{e.emoji}</span>
                      <div className="flex-grow-1">
                        <div className="d-flex justify-content-between">
                          <small className="fw-bold" style={{ color: 'var(--text)' }}>
                            Mood: {e.mood}/5
                          </small>
                          <small className="text-muted">
                            {new Date(e.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                          </small>
                        </div>
                        {e.note && <small className="text-muted">{e.note.slice(0, 50)}{e.note.length > 50 ? '…' : ''}</small>}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── Quick Actions ── */}
        <div className="row g-3 mt-2">
          {[
            { to: '/mood',       icon: 'emoji-smile',  label: 'Track Mood',       color: '#0f766e' },
            { to: '/community',  icon: 'people',       label: 'Community',        color: '#6366f1' },
            { to: '/resources',  icon: 'book',         label: 'Resources',        color: '#f59e0b' },
            { to: '/counselors', icon: 'person-heart', label: 'Find Counselor',   color: '#f43f5e' },
          ].map((a, i) => (
            <div className="col-6 col-md-3" key={i}>
              <Link to={a.to} className="card p-3 text-center text-decoration-none">
                <i className={`bi bi-${a.icon}`} style={{ fontSize: '1.8rem', color: a.color }}></i>
                <p className="mb-0 mt-2 fw-semibold" style={{ color: 'var(--text)', fontSize: '0.9rem' }}>{a.label}</p>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
