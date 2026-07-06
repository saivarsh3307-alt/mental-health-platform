// controllers/authController.js — Register, Login, Profile
const User          = require('../models/User');
const generateToken = require('../utils/generateToken');
const { validationResult } = require('express-validator');

// ── @route  POST /api/auth/register ─────────────────────────
// ── @access Public
exports.register = async (req, res) => {
  // Check for validation errors from express-validator
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: errors.array()[0].msg });
  }

  const { name, email, password } = req.body;

  try {
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email is already registered' });
    }

    // Create new user (password hashed by pre-save hook in model)
    const user = await User.create({ name, email, password });

    // Return user data with JWT token
    res.status(201).json({
      _id:   user._id,
      name:  user.name,
      email: user.email,
      role:  user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── @route  POST /api/auth/login ─────────────────────────────
// ── @access Public
exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Find user by email
    const user = await User.findOne({ email });

    // Check password matches
    if (user && (await user.matchPassword(password))) {
      return res.json({
        _id:   user._id,
        name:  user.name,
        email: user.email,
        role:  user.role,
        token: generateToken(user._id),
      });
    }

    res.status(401).json({ message: 'Invalid email or password' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── @route  GET /api/auth/me ─────────────────────────────────
// ── @access Private (requires JWT)
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
