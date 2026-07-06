// models/Counselor.js — Counselor Directory Schema
const mongoose = require('mongoose');

const counselorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Counselor name is required'],
      trim: true,
    },
    specialization: {
      type: String,
      default: 'General Mental Health',
    },
    email: {
      type: String,
      default: '',
    },
    phone: {
      type: String,
      default: '',
    },
    available: {
      type: Boolean,
      default: true,
    },
    bio: {
      type: String,
      default: '',
    },
    imageUrl: {
      type: String,
      default: '',
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: 5,
    },
    experience: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Counselor', counselorSchema);
