import express from 'express';

import { registerUser, loginUser, getUserProfile, updateUserProfile } from '../controllers/user.controller.js';
import protect from '../middleware/auth.middleware.js';

const router = express.Router();

// @route   POST /api/v1/users/register
// @desc    Register a new user
// @access  Public
router.post('/register', registerUser);

// @route   POST /api/v1/users/login
// @desc    Login a new user
// @access  Public
router.post('/login', loginUser);

/**
 *  @desc Get user profile details
 *  @route GET /api/v1/users/profile
 *  @access Private
 */
router.get('/profile', protect, getUserProfile);

/**
 *  @desc update user profile details
 *  @route PUT /api/v1/users/profile
 *  @access Private
 */
router.put('/profile', protect, updateUserProfile);

// TODO : implement get user profile and update user profile
export default router;