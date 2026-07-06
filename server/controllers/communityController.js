// controllers/communityController.js — Community Posts & Comments
const CommunityPost = require('../models/CommunityPost');

// ── @route  GET /api/community ───────────────────────────────
// ── @access Public
exports.getPosts = async (req, res) => {
  try {
    const page  = parseInt(req.query.page)  || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip  = (page - 1) * limit;

    const posts = await CommunityPost.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await CommunityPost.countDocuments();

    res.json({
      posts,
      currentPage: page,
      totalPages:  Math.ceil(total / limit),
      totalPosts:  total,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── @route  GET /api/community/:id ──────────────────────────
// ── @access Public
exports.getPost = async (req, res) => {
  try {
    const post = await CommunityPost.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── @route  POST /api/community ──────────────────────────────
// ── @access Private
exports.createPost = async (req, res) => {
  const { title, content, anonymous, tags } = req.body;

  if (!title || !content) {
    return res.status(400).json({ message: 'Title and content are required' });
  }

  try {
    const isAnon = anonymous !== false; // default to anonymous

    const post = await CommunityPost.create({
      title,
      content,
      tags:       tags || [],
      anonymous:  isAnon,
      author:     isAnon ? null : req.user._id,
      authorName: isAnon ? 'Anonymous' : req.user.name,
    });

    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── @route  POST /api/community/:id/comment ─────────────────
// ── @access Private
exports.addComment = async (req, res) => {
  const { content, anonymous } = req.body;

  if (!content) {
    return res.status(400).json({ message: 'Comment content is required' });
  }

  try {
    const post = await CommunityPost.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    const isAnon = anonymous !== false;

    post.comments.push({
      content,
      anonymous:  isAnon,
      author:     isAnon ? null : req.user._id,
      authorName: isAnon ? 'Anonymous' : req.user.name,
    });

    await post.save();
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── @route  POST /api/community/:id/like ────────────────────
// ── @access Private
exports.likePost = async (req, res) => {
  try {
    const post = await CommunityPost.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    post.likes += 1;
    await post.save();
    res.json({ likes: post.likes });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── @route  DELETE /api/community/:id ───────────────────────
// ── @access Private
exports.deletePost = async (req, res) => {
  try {
    const post = await CommunityPost.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    if (post.author && post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await post.deleteOne();
    res.json({ message: 'Post deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
