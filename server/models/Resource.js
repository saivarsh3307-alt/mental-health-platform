// models/Resource.js — Mental Health Resources Schema
const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    url: {
      type: String,
      default: '',
    },
    category: {
      type: String,
      enum: ['Article', 'Video', 'Hotline', 'Exercise', 'App', 'Other'],
      default: 'Article',
    },
    tags: [{ type: String }],
    imageUrl: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Resource', resourceSchema);
