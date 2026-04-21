// server.js - Main entry point for the backend
// This file sets up Express, connects to MongoDB, and registers all routes

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables from .env file
dotenv.config();

const app = express();

// ===========================
// MIDDLEWARE
// ===========================

// Allow cross-origin requests from various local development ports
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175', 'http://localhost:5176'],
  credentials: true,
}));

// Parse incoming JSON request bodies
app.use(express.json());

// ===========================
// ROUTES
// ===========================

// Import route handlers
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');

// Mount routes at their respective base paths
app.use('/api/auth', authRoutes);       // e.g. POST /api/auth/login
app.use('/api/products', productRoutes); // e.g. GET /api/products
app.use('/api/orders', orderRoutes);    // e.g. POST /api/orders

// Root test endpoint - just to verify the server is alive
app.get('/', (req, res) => {
  res.json({ message: 'Artisans Store API is running! 🎨' });
});

// ===========================
// ERROR HANDLING
// ===========================

// Catch-all for unknown routes (404)
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.originalUrl} not found` });
});

// Global error handler (catches errors passed via next(err))
app.use((err, req, res, next) => {
  console.error('Server Error:', err.stack);
  res.status(500).json({ message: err.message || 'Something went wrong on the server' });
});

// ===========================
// DATABASE CONNECTION + START
// ===========================

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Connect to MongoDB first, then start the server
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected successfully');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1); // Exit if DB fails to connect
  });
