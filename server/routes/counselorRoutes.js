// routes/counselorRoutes.js
const express = require('express');
const router  = express.Router();
const { getCounselors, getCounselor } = require('../controllers/counselorController');

router.get('/',     getCounselors);
router.get('/:id',  getCounselor);

module.exports = router;
