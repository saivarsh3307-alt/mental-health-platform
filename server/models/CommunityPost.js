// models/CommunityPost.js — Community Posts & Comments Schema
const mongoose = require('mongoose');

// Sub-schema for comments on a post
const commentSchema = new mongoose.Schema({
  content: {
    type: String,
    required: [true, 'Comment content is required'],
    maxlength: [300, 'Comment cannot exceed 300 characters'],
  },
  anonymous: {
    type: Boolean,
    default: true,
  },
  // If not anonymous, store who wrote the comment
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },
  authorName: {
    type: String,
    default: 'Anonymous',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Main community post schema
const communityPostSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Post title is required'],
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    content: {
      type: String,
      required: [true, 'Post content is required'],
      maxlength: [2000, 'Content cannot exceed 2000 characters'],
    },
    // If true, post author is hidden
    anonymous: {
      type: Boolean,
      default: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    authorName: {
      type: String,
      default: 'Anonymous',
    },
    tags: [{ type: String }],
    likes: {
      type: Number,
      default: 0,
    },
    // Array of comments
    comments: [commentSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('CommunityPost', communityPostSchema);
