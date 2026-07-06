// controllers/resourceController.js — Mental Health Resources
const Resource = require('../models/Resource');

// ── @route  GET /api/resources ──────────────────────────────
// ── @access Public
exports.getResources = async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category ? { category } : {};
    const resources = await Resource.find(filter).sort({ createdAt: -1 });
    res.json(resources);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── @route  GET /api/resources/:id ──────────────────────────
// ── @access Public
exports.getResource = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) return res.status(404).json({ message: 'Resource not found' });
    res.json(resource);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
