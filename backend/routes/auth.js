// Auth routes - Register and Login
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const bcrypt = require('bcryptjs');

// Helper: generate a JWT token for a given user ID
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '7d', // Token expires in 7 days
  });
};

// POST /api/auth/register
// Register a new user account
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const normalizedEmail = email?.toLowerCase().trim();

    // Check all required fields are provided
    if (!name || !normalizedEmail || !password) {
      return res.status(400).json({ message: 'Please fill in all fields' });
    }

    // Check if email is already registered
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already in use' });
    }

    // Create new user (NO HASHING - STORES AS PLAIN TEXT)
    let user = await User.create({
      name,
      email: normalizedEmail,
      password: password, // Store directly
    });

    // Send back user info and a JWT token
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error('Register error:', error.message);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// POST /api/auth/login
// Login with email and password
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = email?.toLowerCase().trim();

    // Basic validation
    if (!normalizedEmail || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    // Find user by email
    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      console.log(`❌ Login failed: User not found for email "${normalizedEmail}"`);
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Check if password matches
    const isMatch = await user.matchPassword(password);
    console.log(`🔍 [DEBUG] User: ${user.email} | Role: ${user.role} | Pwd Match: ${isMatch}`);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Send back user info and token
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error('Login error:', error.message);
    res.status(500).json({ message: 'Server error during login' });
  }
});

// GET /api/auth/me
// Get current logged-in user info (requires valid token)
router.get('/me', async (req, res) => {
  try {
    const { protect } = require('../middleware/auth');
    // This is handled with middleware in server.js, but here for reference
    res.json({ message: 'Use /api/auth/me with Authorization header' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
