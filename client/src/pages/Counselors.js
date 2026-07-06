// src/pages/Counselors.js — Counselor Directory Page
import React, { useState, useEffect } from 'react';
import API from '../api/axios';

export default function Counselors() {
  const [counselors, setCounselors] = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [selected,   setSelected]   = useState(null); // for contact modal

  useEffect(() => {
    const fetchCounselors = async () => {
      try {
        const { data } = await API.get('/counselors');
        setCounselors(data);
      } catch (err) {
        console.error('Error fetching counselors:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCounselors();
  }, []);

  // Render star rating
  const renderStars = (rating) =>
    Array.from({ length: 5 }, (_, i) => (
      <i
        key={i}
        className={`bi bi-star${i < rating ? '-fill' : ''}`}
        style={{ color: '#f59e0b', fontSize: '0.8rem' }}
      ></i>
    ));

  // Generate initials avatar colour
  const avatarColor = (name) => {
    const colors = ['#0f766e','#6366f1','#f59e0b','#f43f5e','#22c55e','#0e7490'];
    return colors[name.charCodeAt(0) % colors.length];
  };

  const getInitials = (name) =>
    name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <div className="page-wrapper">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <h2 className="fw-bold">
            <i className="bi bi-person-heart me-2 text-danger"></i>Find a Counselor
          </h2>
          <p className="text-muted">
            Connect with trained mental health professionals. Taking help is a sign of strength. 💪
          </p>
        </div>

        {loading ? (
          <div className="loading-spinner">
            <div className="spinner-border text-danger"></div>
          </div>
        ) : (
          <>
            <div className="row g-4">
              {counselors.map((c) => (
                <div className="col-md-6 col-lg-3" key={c._id}>
                  <div className="card counselor-card h-100 p-4 text-center">
                    {/* Avatar */}
                    <div
                      className="counselor-avatar mx-auto"
                      style={{ background: `linear-gradient(135deg, ${avatarColor(c.name)}, ${avatarColor(c.name)}99)` }}
                    >
                      {getInitials(c.name)}
                    </div>

                    {/* Name & Specialization */}
                    <h6 className="fw-bold mb-1" style={{ color: 'var(--text)' }}>{c.name}</h6>
                    <p className="mb-1" style={{ fontSize: '0.82rem', color: 'var(--teal)', fontWeight: 600 }}>
                      {c.specialization}
                    </p>

                    {/* Rating */}
                    <div className="mb-2">{renderStars(c.rating)}</div>

                    {/* Experience */}
                    {c.experience && (
                      <p className="mb-2" style={{ fontSize: '0.8rem' }}>
                        <i className="bi bi-briefcase me-1 text-muted"></i>
                        {c.experience} experience
                      </p>
                    )}

                    {/* Bio */}
                    <p className="mb-3" style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                      {c.bio?.slice(0, 100)}{c.bio?.length > 100 ? '...' : ''}
                    </p>

                    {/* Availability badge */}
                    <div className="mb-3">
                      <span
                        className={`badge ${c.available ? 'bg-success' : 'bg-secondary'}`}
                        style={{ fontSize: '0.75rem' }}
                      >
                        {c.available ? '✅ Available' : '⏸ Unavailable'}
                      </span>
                    </div>

                    {/* Contact button */}
                    <button
                      className="btn btn-teal btn-sm mt-auto"
                      disabled={!c.available}
                      onClick={() => setSelected(c)}
                    >
                      <i className="bi bi-envelope me-1"></i>
                      {c.available ? 'Contact' : 'Unavailable'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* ── Contact Modal (simple, no Bootstrap JS needed) ── */}
            {selected && (
              <div
                style={{
                  position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                  background: 'rgba(0,0,0,0.6)', zIndex: 1050,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  padding: '1rem',
                }}
                onClick={() => setSelected(null)}
              >
                <div
                  className="card p-4"
                  style={{ maxWidth: 440, width: '100%', borderRadius: 16 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5 className="fw-bold mb-0" style={{ color: 'var(--text)' }}>
                      Contact {selected.name}
                    </h5>
                    <button className="btn btn-sm btn-outline-secondary" onClick={() => setSelected(null)}>
                      <i className="bi bi-x-lg"></i>
                    </button>
                  </div>

                  <div className="mb-3 p-3 rounded" style={{ background: 'var(--bg)' }}>
                    <div className="mb-2">
                      <i className="bi bi-award me-2 text-warning"></i>
                      <strong style={{ color: 'var(--text)' }}>Specialization:</strong>
                      <span className="ms-2 text-muted">{selected.specialization}</span>
                    </div>
                    <div className="mb-2">
                      <i className="bi bi-briefcase me-2 text-primary"></i>
                      <strong style={{ color: 'var(--text)' }}>Experience:</strong>
                      <span className="ms-2 text-muted">{selected.experience}</span>
                    </div>
                    <div className="mb-2">
                      <i className="bi bi-envelope me-2 text-success"></i>
                      <strong style={{ color: 'var(--text)' }}>Email:</strong>
                      <a href={`mailto:${selected.email}`} className="ms-2" style={{ color: 'var(--teal)' }}>
                        {selected.email}
                      </a>
                    </div>
                    <div className="mb-2">
                      <i className="bi bi-telephone me-2 text-danger"></i>
                      <strong style={{ color: 'var(--text)' }}>Phone:</strong>
                      <a href={`tel:${selected.phone}`} className="ms-2" style={{ color: 'var(--teal)' }}>
                        {selected.phone}
                      </a>
                    </div>
                  </div>

                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{selected.bio}</p>

                  <div className="d-flex gap-2 mt-2">
                    <a href={`mailto:${selected.email}`} className="btn btn-teal flex-grow-1">
                      <i className="bi bi-envelope me-2"></i>Send Email
                    </a>
                    <a href={`tel:${selected.phone}`} className="btn btn-outline-success flex-grow-1">
                      <i className="bi bi-telephone me-2"></i>Call
                    </a>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* Info Note */}
        <div className="mt-5 text-center">
          <div className="card p-4" style={{ borderLeft: '4px solid var(--teal)' }}>
            <i className="bi bi-shield-check mb-2" style={{ fontSize: '2rem', color: 'var(--teal)' }}></i>
            <h6 className="fw-bold" style={{ color: 'var(--text)' }}>Your Privacy is Protected</h6>
            <p className="text-muted mb-0" style={{ fontSize: '0.875rem' }}>
              All counselor consultations are completely confidential. Seeking help is a brave step.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
