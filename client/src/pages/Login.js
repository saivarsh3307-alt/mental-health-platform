// src/pages/Login.js — Login Page
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login }  = useAuth();
  const navigate   = useNavigate();

  const [form,    setForm]    = useState({ email: '', password: '' });
  const [error,   setError]   = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.email || !form.password) {
      return setError('Please enter email and password.');
    }

    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="auth-card card p-4 p-md-5 shadow">
          <div className="text-center mb-4">
            <div style={{ fontSize: '3rem' }}>👋</div>
            <h2 className="fw-bold mt-2">Welcome Back</h2>
            <p className="text-muted">Login to continue your journey</p>
          </div>

          {error && (
            <div className="alert alert-danger d-flex align-items-center gap-2">
              <i className="bi bi-exclamation-circle-fill"></i> {error}
            </div>
          )}

          {/* Quick test login hint */}
          <div className="alert alert-info d-flex align-items-start gap-2 py-2" style={{ fontSize: '0.85rem' }}>
            <i className="bi bi-info-circle mt-1"></i>
            <div>
              <strong>Test credentials:</strong><br />
              Email: <code>test@test.com</code> &nbsp;|&nbsp; Password: <code>password123</code>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <div className="input-group">
                <span className="input-group-text" style={{ background: 'var(--input-bg)', borderColor: 'var(--input-border)', color: 'var(--text)' }}>
                  <i className="bi bi-envelope"></i>
                </span>
                <input
                  type="email" name="email" className="form-control"
                  placeholder="you@example.com" value={form.email}
                  onChange={handleChange} required autoFocus
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label">Password</label>
              <div className="input-group">
                <span className="input-group-text" style={{ background: 'var(--input-bg)', borderColor: 'var(--input-border)', color: 'var(--text)' }}>
                  <i className="bi bi-lock"></i>
                </span>
                <input
                  type="password" name="password" className="form-control"
                  placeholder="Your password" value={form.password}
                  onChange={handleChange} required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-teal w-100 py-2" disabled={loading}>
              {loading ? (
                <><span className="spinner-border spinner-border-sm me-2"></span>Logging in...</>
              ) : (
                <><i className="bi bi-box-arrow-in-right me-2"></i>Login</>
              )}
            </button>
          </form>

          <p className="text-center mt-4 text-muted" style={{ fontSize: '0.9rem' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: 'var(--teal)', fontWeight: 600 }}>Register free</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
