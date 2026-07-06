// src/pages/Resources.js — Mental Health Resources Page
import React, { useState, useEffect } from 'react';
import API from '../api/axios';

// Color and icon per category
const CATEGORY_META = {
  Article:  { color: '#6366f1', icon: 'file-earmark-text', bg: '#eef2ff' },
  Video:    { color: '#ef4444', icon: 'play-circle',         bg: '#fef2f2' },
  Hotline:  { color: '#f43f5e', icon: 'telephone-fill',      bg: '#fff1f2' },
  Exercise: { color: '#22c55e', icon: 'activity',            bg: '#f0fdf4' },
  App:      { color: '#f59e0b', icon: 'phone',               bg: '#fffbeb' },
  Other:    { color: '#64748b', icon: 'grid',                bg: '#f8fafc' },
};

const CATEGORIES = ['All', 'Article', 'Video', 'Hotline', 'Exercise', 'App'];

export default function Resources() {
  const [resources,    setResources]    = useState([]);
  const [filtered,     setFiltered]     = useState([]);
  const [loading,      setLoading]      = useState(true);
  const [activeFilter, setActiveFilter] = useState('All');
  const [search,       setSearch]       = useState('');

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const { data } = await API.get('/resources');
        setResources(data);
        setFiltered(data);
      } catch (err) {
        console.error('Error fetching resources:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchResources();
  }, []);

  // Filter and search logic
  useEffect(() => {
    let result = resources;
    if (activeFilter !== 'All') {
      result = result.filter((r) => r.category === activeFilter);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.tags?.some((t) => t.toLowerCase().includes(q))
      );
    }
    setFiltered(result);
  }, [activeFilter, search, resources]);

  return (
    <div className="page-wrapper">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <h2 className="fw-bold">
            <i className="bi bi-book me-2 text-warning"></i>Mental Health Resources
          </h2>
          <p className="text-muted">
            Curated articles, exercises, helplines, and apps to support your wellbeing
          </p>
        </div>

        {/* Search */}
        <div className="row justify-content-center mb-4">
          <div className="col-md-6">
            <div className="input-group">
              <span className="input-group-text" style={{ background: 'var(--input-bg)', borderColor: 'var(--input-border)', color: 'var(--text)' }}>
                <i className="bi bi-search"></i>
              </span>
              <input
                type="text" className="form-control"
                placeholder="Search resources..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button className="btn btn-outline-secondary" onClick={() => setSearch('')}>
                  <i className="bi bi-x"></i>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category filter */}
        <div className="d-flex justify-content-center flex-wrap gap-2 mb-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`btn btn-sm ${activeFilter === cat ? 'btn-teal' : 'btn-outline-secondary'}`}
              style={{ borderRadius: '20px', fontWeight: 600 }}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
              {cat !== 'All' && (
                <span className="ms-1 badge bg-white" style={{ color: 'var(--teal)', fontSize: '0.65rem' }}>
                  {resources.filter((r) => r.category === cat).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Results count */}
        <p className="text-muted text-center mb-4" style={{ fontSize: '0.9rem' }}>
          Showing {filtered.length} resource{filtered.length !== 1 ? 's' : ''}
        </p>

        {/* Resource Cards */}
        {loading ? (
          <div className="loading-spinner">
            <div className="spinner-border text-warning"></div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-5">
            <i className="bi bi-search" style={{ fontSize: '3rem', color: 'var(--text-muted)' }}></i>
            <h5 className="mt-3">No resources found</h5>
            <p className="text-muted">Try a different search or category</p>
          </div>
        ) : (
          <div className="row g-4">
            {filtered.map((resource) => {
              const meta = CATEGORY_META[resource.category] || CATEGORY_META.Other;
              return (
                <div className="col-md-6 col-lg-4" key={resource._id}>
                  <div className="card resource-card h-100 p-4">
                    {/* Category badge */}
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div
                        style={{
                          width: 48, height: 48, borderRadius: 12,
                          background: meta.bg,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}
                      >
                        <i className={`bi bi-${meta.icon}`} style={{ fontSize: '1.4rem', color: meta.color }}></i>
                      </div>
                      <span
                        className="category-badge"
                        style={{ background: meta.bg, color: meta.color }}
                      >
                        {resource.category}
                      </span>
                    </div>

                    <h6 className="fw-bold mb-2" style={{ color: 'var(--text)', lineHeight: 1.4 }}>
                      {resource.title}
                    </h6>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6, flexGrow: 1 }}>
                      {resource.description}
                    </p>

                    {/* Tags */}
                    {resource.tags?.length > 0 && (
                      <div className="d-flex flex-wrap gap-1 mb-3">
                        {resource.tags.map((tag, i) => (
                          <span key={i} className="tag-badge">#{tag}</span>
                        ))}
                      </div>
                    )}

                    {/* Link */}
                    {resource.url ? (
                      <a
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-teal mt-auto"
                      >
                        <i className="bi bi-box-arrow-up-right me-2"></i>
                        {resource.category === 'Hotline' ? 'Visit Site' : 'Learn More'}
                      </a>
                    ) : (
                      <span className="btn btn-sm btn-outline-secondary mt-auto disabled">
                        <i className="bi bi-info-circle me-1"></i>No link available
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Crisis banner */}
        <div
          className="mt-5 p-4 rounded-3 text-center"
          style={{ background: 'linear-gradient(135deg,#fef2f2,#fff1f2)', border: '1px solid #fecdd3' }}
        >
          <h5 className="fw-bold" style={{ color: '#e11d48' }}>
            <i className="bi bi-telephone-fill me-2"></i>In Crisis? Reach Out Now
          </h5>
          <p className="text-muted mb-2">Free, confidential support is available 24/7</p>
          <div className="d-flex justify-content-center gap-4 flex-wrap">
            <div><strong>iCall:</strong> <span style={{ color: '#0f766e' }}>9152987821</span></div>
            <div><strong>Vandrevala:</strong> <span style={{ color: '#0f766e' }}>1860-2662-345</span></div>
            <div><strong>NIMHANS:</strong> <span style={{ color: '#0f766e' }}>080-46110007</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
