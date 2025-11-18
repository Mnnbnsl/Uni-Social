import express from 'express';
import Post from '../models/post.model.js';
import protect from '../middleware/auth.middleware.js';
import { createPost, deletePost, getAllPosts, getPostsByUser, likeOrUnlikePost } from '../controllers/posts.controller.js';


const router = express.Router();

// @desc    Create a new post
// @route   POST /api/posts
// @access  Private
router.post('/', protect, createPost);

// @desc    Get all posts (for feed)
// @route   GET /api/posts
// @access  Private
router.get('/',protect, getAllPosts);

// @desc    Get all posts by a specific user (for their profile)
// @route   GET /api/posts/user/:userId
// @access  Private
router.get('/user/:userId', protect, getPostsByUser);

// @desc    Delete a post
// @route   DELETE /api/posts/:postId
// @access  Private
router.delete('/:postId', protect, deletePost);

// @desc    Like or unlike a post
// @route   PUT /api/posts/:postId/like
// @access  Private
router.put('/:postId/like', protect, likeOrUnlikePost);

export default router;