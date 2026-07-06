// src/pages/Community.js — Community Support Page
import React, { useState, useEffect } from 'react';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Community() {
  const { user } = useAuth();

  const [posts,       setPosts]       = useState([]);
  const [loading,     setLoading]     = useState(true);
  const [submitting,  setSubmitting]  = useState(false);
  const [message,     setMessage]     = useState('');
  const [activePost,  setActivePost]  = useState(null); // for comments
  const [comment,     setComment]     = useState('');

  // New post form state
  const [form, setForm] = useState({
    title: '', content: '', tags: '', anonymous: true,
  });

  useEffect(() => { fetchPosts(); }, []);

  const fetchPosts = async () => {
    try {
      const { data } = await API.get('/community?limit=20');
      setPosts(data.posts || []);
    } catch (err) {
      console.error('Error fetching posts:', err);
    } finally {
      setLoading(false);
    }
  };

  // ── Create Post ────────────────────────────────────────────
  const handlePost = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      return setMessage('Title and content are required.');
    }
    setSubmitting(true);
    setMessage('');
    try {
      const tagsArray = form.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

      await API.post('/community', {
        title:     form.title,
        content:   form.content,
        anonymous: form.anonymous,
        tags:      tagsArray,
      });
      setForm({ title: '', content: '', tags: '', anonymous: true });
      setMessage('✅ Post shared successfully!');
      fetchPosts();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to post.');
    } finally {
      setSubmitting(false);
    }
  };

  // ── Like Post ──────────────────────────────────────────────
  const handleLike = async (postId) => {
    try {
      const { data } = await API.post(`/community/${postId}/like`);
      setPosts(posts.map((p) => p._id === postId ? { ...p, likes: data.likes } : p));
    } catch (err) {
      console.error('Like error:', err);
    }
  };

  // ── Add Comment ────────────────────────────────────────────
  const handleComment = async (postId) => {
    if (!comment.trim()) return;
    try {
      const { data } = await API.post(`/community/${postId}/comment`, {
        content: comment, anonymous: true,
      });
      setPosts(posts.map((p) => p._id === postId ? data : p));
      setComment('');
      setActivePost(null);
    } catch (err) {
      console.error('Comment error:', err);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="mb-4">
          <h2 className="fw-bold">
            <i className="bi bi-people me-2 text-primary"></i>Community Support
          </h2>
          <p className="text-muted">Share your feelings anonymously. You are not alone. 💙</p>
        </div>

        <div className="row g-4">
          {/* ── New Post Form ── */}
          <div className="col-lg-4">
            <div className="card p-4 sticky-top" style={{ top: '1rem' }}>
              <h5 className="fw-bold mb-3">
                <i className="bi bi-pencil-square me-2 text-success"></i>Share Your Feelings
              </h5>

              {message && (
                <div className={`alert alert-${message.startsWith('✅') ? 'success' : 'danger'} py-2 mb-3`}>
                  {message}
                </div>
              )}

              <form onSubmit={handlePost}>
                <div className="mb-3">
                  <label className="form-label">Title</label>
                  <input
                    type="text" className="form-control"
                    placeholder="What's on your mind?"
                    value={form.title} maxLength={200}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Share your story</label>
                  <textarea
                    className="form-control" rows={4}
                    placeholder="Describe what you're going through..."
                    value={form.content} maxLength={2000}
                    onChange={(e) => setForm({ ...form, content: e.target.value })}
                    required
                  />
                  <small className="text-muted">{form.content.length}/2000</small>
                </div>
                <div className="mb-3">
                  <label className="form-label">Tags (comma separated)</label>
                  <input
                    type="text" className="form-control"
                    placeholder="e.g. anxiety, work, family"
                    value={form.tags}
                    onChange={(e) => setForm({ ...form, tags: e.target.value })}
                  />
                </div>
                <div className="form-check mb-3">
                  <input
                    type="checkbox" className="form-check-input" id="anonCheck"
                    checked={form.anonymous}
                    onChange={(e) => setForm({ ...form, anonymous: e.target.checked })}
                  />
                  <label className="form-check-label" htmlFor="anonCheck" style={{ color: 'var(--text)' }}>
                    Post anonymously
                  </label>
                </div>
                <button type="submit" className="btn btn-teal w-100" disabled={submitting}>
                  {submitting ? (
                    <><span className="spinner-border spinner-border-sm me-2"></span>Posting...</>
                  ) : (
                    <><i className="bi bi-send me-2"></i>Share Post</>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* ── Posts Feed ── */}
          <div className="col-lg-8">
            {loading ? (
              <div className="loading-spinner">
                <div className="spinner-border text-primary"></div>
              </div>
            ) : posts.length === 0 ? (
              <div className="text-center py-5 card">
                <i className="bi bi-chat-heart" style={{ fontSize: '3rem', color: 'var(--teal)' }}></i>
                <h5 className="mt-3">No posts yet</h5>
                <p className="text-muted">Be the first to share!</p>
              </div>
            ) : (
              posts.map((post) => (
                <div key={post._id} className="card post-card p-4 mb-3">
                  {/* Post Header */}
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <div>
                      <h6 className="fw-bold mb-1" style={{ color: 'var(--text)' }}>{post.title}</h6>
                      <small className="text-muted">
                        <i className="bi bi-person-circle me-1"></i>
                        {post.authorName || 'Anonymous'} &nbsp;·&nbsp;
                        {new Date(post.createdAt).toLocaleDateString('en-IN', {
                          month: 'short', day: 'numeric', year: 'numeric'
                        })}
                      </small>
                    </div>
                    {post.anonymous && (
                      <span className="badge bg-secondary">Anonymous</span>
                    )}
                  </div>

                  {/* Post Content */}
                  <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                    {post.content}
                  </p>

                  {/* Tags */}
                  {post.tags?.length > 0 && (
                    <div className="d-flex flex-wrap gap-1 mb-3">
                      {post.tags.map((tag, i) => (
                        <span key={i} className="tag-badge">#{tag}</span>
                      ))}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="d-flex gap-3">
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleLike(post._id)}
                    >
                      <i className="bi bi-heart me-1"></i>{post.likes}
                    </button>
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => setActivePost(activePost === post._id ? null : post._id)}
                    >
                      <i className="bi bi-chat me-1"></i>
                      {post.comments?.length || 0} Comments
                    </button>
                  </div>

                  {/* Comments Section */}
                  {activePost === post._id && (
                    <div className="mt-3 pt-3" style={{ borderTop: '1px solid var(--card-border)' }}>
                      {/* Existing comments */}
                      {post.comments?.length > 0 && (
                        <div className="mb-3">
                          {post.comments.map((c, i) => (
                            <div key={i} className="d-flex gap-2 mb-2">
                              <i className="bi bi-person-circle text-muted mt-1"></i>
                              <div className="p-2 rounded flex-grow-1" style={{ background: 'var(--bg)', fontSize: '0.85rem' }}>
                                <strong style={{ color: 'var(--text)' }}>
                                  {c.authorName || 'Anonymous'}
                                </strong>
                                <p className="mb-0" style={{ color: 'var(--text-muted)' }}>{c.content}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Add comment */}
                      <div className="d-flex gap-2">
                        <input
                          type="text" className="form-control form-control-sm"
                          placeholder="Write a supportive comment..."
                          value={comment}
                          onChange={(e) => setComment(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleComment(post._id)}
                        />
                        <button
                          className="btn btn-sm btn-teal"
                          onClick={() => handleComment(post._id)}
                        >
                          <i className="bi bi-send"></i>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
