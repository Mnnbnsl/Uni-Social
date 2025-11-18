import User from '../models/user.model.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

/**
 *  @desc Register a new user
 *  @route POST /api/v1/users/register
 *  @access Public 
 */
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please provide all required fields." });
    }

    const emailPattern = /^[a-zA-Z0-9._%+-]+@nitj\.ac\.in$/;
    if (!emailPattern.test(email)) {
      return res.status(400).json({ message: "Please enter a valid NITJ email." });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User with this email already exists." });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword
    });

    // Use toJSON() → clean, safe, id instead of _id
    res.status(201).json({
      message: 'User registered successfully',
      user: newUser.toJSON()  // FIXED
    });

  } catch (err) {
    console.error('Error during user registration:', err);
    res.status(500).json({ message: 'An internal server error occurred.' });
  }
};

/**
 *  @desc Login an existing user
 *  @route POST /api/v1/users/login
 *  @access Public
 */
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const emailPattern = /^[a-zA-Z0-9._%+-]+@nitj\.ac\.in$/;
    if (!emailPattern.test(email)) {
      return res.status(400).json({ message: "Please enter a valid NITJ email." });
    }

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found." });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password." });

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: user.toJSON()  // FIXED
    });
  } catch (err) {
    console.error("Error during user login:", err);
    res.status(500).json({ message: "An internal server error occurred." });
  }
};

/**
 *  @desc Get user profile details
 *  @route GET /api/v1/users/profile
 *  @access Private
 */
const getUserProfile = async (req, res) => {
  try {
    // req.user is already populated by auth middleware
    res.status(200).json({
      message: 'User profile fetched successfully.',
      user: req.user.toJSON()  // FIXED
    });
  } catch (err) {
    console.error('Error during fetching user profile:', err);
    res.status(500).json({ message: 'An internal server error has occurred.' });
  }
};

/**
 *  @desc Update user profile details
 *  @route PUT /api/v1/users/profile
 *  @access Private
 */
const updateUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    // Update fields
    user.name = req.body.name || user.name;

    if (req.body.email && req.body.email !== user.email) {
      const emailPattern = /^[a-zA-Z0-9._%+-]+@nitj\.ac\.in$/;
      if (!emailPattern.test(req.body.email)) {
        return res.status(400).json({ message: "Invalid NITJ email." });
      }
      const exists = await User.findOne({ email: req.body.email });
      if (exists) return res.status(400).json({ message: 'Email already in use.' });
      user.email = req.body.email;
    }

    if (req.body.profile) {
      user.profile.bio = req.body.profile.bio ?? user.profile.bio;
      user.profile.major = req.body.profile.major ?? user.profile.major;
      user.profile.year = req.body.profile.year ?? user.profile.year;
      user.profile.profilePictureUrl = req.body.profile.profilePictureUrl ?? user.profile.profilePictureUrl;
    }

    if (req.body.courses) {
      user.courses = [...new Set([...user.courses, ...req.body.courses])];
    }

    if (req.body.clubs) {
      user.clubs = [...new Set([...user.clubs, ...req.body.clubs])];
    }

    const updatedUser = await user.save();

    res.status(200).json({
      message: 'User profile updated successfully!',
      data: updatedUser.toJSON()  // FIXED
    });
  } catch (err) {
    console.error('Error during updating user profile:', err);
    res.status(500).json({ message: 'An internal server error has occurred.' });
  }
};

export { registerUser, loginUser, getUserProfile, updateUserProfile };