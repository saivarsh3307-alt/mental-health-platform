// routes/communityRoutes.js
const express = require('express');
const router  = express.Router();
const {
  getPosts, getPost, createPost,
  addComment, likePost, deletePost
} = require('../controllers/communityController');
const { protect } = require('../middleware/authMiddleware');

router.get('/',                   getPosts);         // Public
router.get('/:id',                getPost);          // Public
router.post('/',         protect, createPost);       // Private
router.post('/:id/comment', protect, addComment);    // Private
router.post('/:id/like',    protect, likePost);      // Private
router.delete('/:id',       protect, deletePost);    // Private

module.exports = router;
