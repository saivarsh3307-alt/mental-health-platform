// models/MoodEntry.js — Mood Tracking Schema
const mongoose = require('mongoose');

const moodEntrySchema = new mongoose.Schema(
  {
    // Reference to the user who logged this mood
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    // Mood score: 1=Very Sad, 2=Sad, 3=Neutral, 4=Happy, 5=Very Happy
    mood: {
      type: Number,
      required: [true, 'Mood value is required'],
      min: 1,
      max: 5,
    },
    // Emoji representation of the mood
    emoji: {
      type: String,
      default: '😐',
    },
    // Optional personal note about the mood
    note: {
      type: String,
      maxlength: [500, 'Note cannot exceed 500 characters'],
      default: '',
    },
    // Date the mood was recorded
    date: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('MoodEntry', moodEntrySchema);
