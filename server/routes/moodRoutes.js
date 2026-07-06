// routes/moodRoutes.js
const express = require('express');
const router  = express.Router();
const { saveMood, getMoods, deleteMood } = require('../controllers/moodController');
const { protect } = require('../middleware/authMiddleware');

// All mood routes require authentication
router.post('/',       protect, saveMood);
router.get('/',        protect, getMoods);
router.delete('/:id',  protect, deleteMood);

module.exports = router;
