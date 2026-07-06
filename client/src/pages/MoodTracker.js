// src/pages/MoodTracker.js — Daily Mood Tracking Page
import React, { useState, useEffect } from 'react';
import API from '../api/axios';
import MoodChart from '../components/MoodChart';

// Mood options with emoji, label, and score
const MOODS = [
  { value: 1, emoji: '😢', label: 'Very Sad',   color: '#ef4444' },
  { value: 2, emoji: '😕', label: 'Sad',         color: '#f97316' },
  { value: 3, emoji: '😐', label: 'Neutral',     color: '#eab308' },
  { value: 4, emoji: '😊', label: 'Happy',       color: '#22c55e' },
  { value: 5, emoji: '😄', label: 'Very Happy',  color: '#0f766e' },
];

export default function MoodTracker() {
  const [selected, setSelected] = useState(null);   // selected mood object
  const [note,     setNote]     = useState('');      // optional note
  const [entries,  setEntries]  = useState([]);      // mood history
  const [message,  setMessage]  = useState('');      // success/error message
  const [msgType,  setMsgType]  = useState('success');
  const [loading,  setLoading]  = useState(false);
  const [fetching, setFetching] = useState(true);

  // Fetch existing mood entries on mount
  useEffect(() => {
    fetchEntries();
  }, []);

  const fetchEntries = async () => {
    try {
      const { data } = await API.get('/mood');
      setEntries(data);
    } catch (err) {
      console.error('Error fetching moods:', err);
    } finally {
      setFetching(false);
    }
  };

  const handleSave = async () => {
    if (!selected) {
      setMessage('Please select a mood first!');
      setMsgType('warning');
      return;
    }

    setLoading(true);
    setMessage('');
    try {
      await API.post('/mood', {
        mood:  selected.value,
        emoji: selected.emoji,
        note:  note.trim(),
      });
      setMessage(`Mood saved! ${selected.emoji} Great job checking in today.`);
      setMsgType('success');
      setSelected(null);
      setNote('');
      fetchEntries(); // refresh chart
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to save mood.');
      setMsgType('danger');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this mood entry?')) return;
    try {
      await API.delete(`/mood/${id}`);
      setEntries(entries.filter((e) => e._id !== id));
    } catch (err) {
      alert('Failed to delete entry.');
    }
  };

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="mb-4">
          <h2 className="fw-bold">
            <i className="bi bi-emoji-smile me-2 text-success"></i>Mood Tracker
          </h2>
          <p className="text-muted">How are you feeling right now? Check in daily for best results.</p>
        </div>

        <div className="row g-4">
          {/* ── Mood Input Card ── */}
          <div className="col-lg-5">
            <div className="card p-4">
              <h5 className="fw-bold mb-4">Log Today's Mood</h5>

              {/* Mood buttons */}
              <div className="row g-2 mb-4">
                {MOODS.map((m) => (
                  <div className="col" key={m.value}>
                    <div
                      className={`mood-btn ${selected?.value === m.value ? 'active' : ''}`}
                      onClick={() => setSelected(m)}
                      style={selected?.value === m.value ? { borderColor: m.color, background: m.color + '18' } : {}}
                    >
                      <span className="mood-emoji">{m.emoji}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{m.label}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected mood display */}
              {selected && (
                <div className="text-center p-3 mb-3 rounded" style={{ background: 'var(--teal-light)' }}>
                  <span style={{ fontSize: '2.5rem' }}>{selected.emoji}</span>
                  <p className="mb-0 fw-bold mt-1" style={{ color: 'var(--teal)' }}>
                    You feel {selected.label}
                  </p>
                </div>
              )}

              {/* Optional note */}
              <div className="mb-3">
                <label className="form-label">
                  <i className="bi bi-pencil me-1"></i>Add a note (optional)
                </label>
                <textarea
                  className="form-control"
                  rows={3}
                  placeholder="What's on your mind today? Describe your feelings..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  maxLength={500}
                />
                <small className="text-muted">{note.length}/500</small>
              </div>

              {/* Save button */}
              <button
                className="btn btn-teal w-100 py-2"
                onClick={handleSave}
                disabled={loading || !selected}
              >
                {loading ? (
                  <><span className="spinner-border spinner-border-sm me-2"></span>Saving...</>
                ) : (
                  <><i className="bi bi-check-lg me-2"></i>Save Mood</>
                )}
              </button>

              {/* Feedback message */}
              {message && (
                <div className={`alert alert-${msgType} mt-3 mb-0`}>
                  {message}
                </div>
              )}
            </div>
          </div>

          {/* ── Chart & History ── */}
          <div className="col-lg-7">
            {/* Chart */}
            <div className="card p-4 mb-4">
              <h5 className="fw-bold mb-3">
                <i className="bi bi-graph-up me-2 text-success"></i>Mood Trend (Last 30 Days)
              </h5>
              {fetching ? (
                <div className="loading-spinner" style={{ minHeight: 150 }}>
                  <div className="spinner-border text-success"></div>
                </div>
              ) : (
                <MoodChart entries={entries} />
              )}
            </div>

            {/* History list */}
            <div className="card p-4">
              <h5 className="fw-bold mb-3">
                <i className="bi bi-clock-history me-2 text-warning"></i>Recent Entries
              </h5>
              {entries.length === 0 ? (
                <p className="text-muted text-center py-3">
                  No entries yet. Log your first mood above! 🌱
                </p>
              ) : (
                <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                  {entries.map((e) => (
                    <div
                      key={e._id}
                      className="d-flex align-items-start gap-3 py-2 border-bottom"
                      style={{ borderColor: 'var(--card-border)' }}
                    >
                      <span style={{ fontSize: '1.8rem', lineHeight: 1 }}>{e.emoji}</span>
                      <div className="flex-grow-1">
                        <div className="d-flex justify-content-between align-items-center">
                          <span className="fw-bold" style={{ color: 'var(--text)', fontSize: '0.9rem' }}>
                            Mood {e.mood}/5 — {MOODS.find(m => m.value === e.mood)?.label}
                          </span>
                          <span className="text-muted" style={{ fontSize: '0.78rem' }}>
                            {new Date(e.date).toLocaleDateString('en-IN', {
                              weekday: 'short', month: 'short', day: 'numeric',
                            })}
                          </span>
                        </div>
                        {e.note && (
                          <p className="mb-0 mt-1" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                            {e.note}
                          </p>
                        )}
                      </div>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        style={{ padding: '2px 8px', fontSize: '0.75rem' }}
                        onClick={() => handleDelete(e._id)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
