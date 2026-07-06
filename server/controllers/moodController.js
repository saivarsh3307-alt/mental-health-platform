// controllers/moodController.js — Save, Get, Delete Mood Entries
const MoodEntry = require('../models/MoodEntry');

// ── @route  POST /api/mood ───────────────────────────────────
// ── @access Private
exports.saveMood = async (req, res) => {
  const { mood, emoji, note } = req.body;

  // Validate mood value
  if (!mood || mood < 1 || mood > 5) {
    return res.status(400).json({ message: 'Mood must be between 1 and 5' });
  }

  try {
    const entry = await MoodEntry.create({
      user:  req.user._id,
      mood,
      emoji: emoji || '😐',
      note:  note  || '',
    });
    res.status(201).json(entry);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── @route  GET /api/mood ────────────────────────────────────
// ── @access Private
exports.getMoods = async (req, res) => {
  try {
    // Get all mood entries for logged-in user, newest first
    const entries = await MoodEntry.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(30); // Last 30 entries for chart

    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── @route  DELETE /api/mood/:id ─────────────────────────────
// ── @access Private
exports.deleteMood = async (req, res) => {
  try {
    const entry = await MoodEntry.findById(req.params.id);

    if (!entry) {
      return res.status(404).json({ message: 'Mood entry not found' });
    }

    // Make sure the entry belongs to the logged-in user
    if (entry.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this entry' });
    }

    await entry.deleteOne();
    res.json({ message: 'Mood entry deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
