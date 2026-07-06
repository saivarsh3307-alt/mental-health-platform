// routes/resourceRoutes.js
const express = require('express');
const router  = express.Router();
const { getResources, getResource } = require('../controllers/resourceController');

router.get('/',     getResources);
router.get('/:id',  getResource);

module.exports = router;
