// controllers/counselorController.js — Counselor Directory
const Counselor = require('../models/Counselor');

// ── @route  GET /api/counselors ─────────────────────────────
// ── @access Public
exports.getCounselors = async (req, res) => {
  try {
    const counselors = await Counselor.find().sort({ rating: -1 });
    res.json(counselors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── @route  GET /api/counselors/:id ─────────────────────────
// ── @access Public
exports.getCounselor = async (req, res) => {
  try {
    const counselor = await Counselor.findById(req.params.id);
    if (!counselor) return res.status(404).json({ message: 'Counselor not found' });
    res.json(counselor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
