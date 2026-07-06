// src/pages/Register.js — User Registration Page
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate     = useNavigate();

  const [form,    setForm]    = useState({ name: '', email: '', password: '', confirm: '' });
  const [error,   setError]   = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Client-side validation
    if (!form.name || !form.email || !form.password) {
      return setError('All fields are required.');
    }
    if (form.password.length < 6) {
      return setError('Password must be at least 6 characters.');
    }
    if (form.password !== form.confirm) {
      return setError('Passwords do not match.');
    }

    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="auth-card card p-4 p-md-5 shadow">
          <div className="text-center mb-4">
            <div style={{ fontSize: '3rem' }}>🧠</div>
            <h2 className="fw-bold mt-2">Create Your Account</h2>
            <p className="text-muted">Join MindCare — it's free and private</p>
          </div>

          {error && (
            <div className="alert alert-danger d-flex align-items-center gap-2">
              <i className="bi bi-exclamation-circle-fill"></i> {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <div className="input-group">
                <span className="input-group-text" style={{ background: 'var(--input-bg)', borderColor: 'var(--input-border)', color: 'var(--text)' }}>
                  <i className="bi bi-person"></i>
                </span>
                <input
                  type="text" name="name" className="form-control"
                  placeholder="Your full name" value={form.name}
                  onChange={handleChange} required
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <div className="input-group">
                <span className="input-group-text" style={{ background: 'var(--input-bg)', borderColor: 'var(--input-border)', color: 'var(--text)' }}>
                  <i className="bi bi-envelope"></i>
                </span>
                <input
                  type="email" name="email" className="form-control"
                  placeholder="you@example.com" value={form.email}
                  onChange={handleChange} required
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <div className="input-group">
                <span className="input-group-text" style={{ background: 'var(--input-bg)', borderColor: 'var(--input-border)', color: 'var(--text)' }}>
                  <i className="bi bi-lock"></i>
                </span>
                <input
                  type="password" name="password" className="form-control"
                  placeholder="Min. 6 characters" value={form.password}
                  onChange={handleChange} required
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label">Confirm Password</label>
              <div className="input-group">
                <span className="input-group-text" style={{ background: 'var(--input-bg)', borderColor: 'var(--input-border)', color: 'var(--text)' }}>
                  <i className="bi bi-lock-fill"></i>
                </span>
                <input
                  type="password" name="confirm" className="form-control"
                  placeholder="Re-enter password" value={form.confirm}
                  onChange={handleChange} required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-teal w-100 py-2" disabled={loading}>
              {loading ? (
                <><span className="spinner-border spinner-border-sm me-2"></span>Creating account...</>
              ) : (
                <><i className="bi bi-person-plus me-2"></i>Create Account</>
              )}
            </button>
          </form>

          <p className="text-center mt-4 text-muted" style={{ fontSize: '0.9rem' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--teal)', fontWeight: 600 }}>Login here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
