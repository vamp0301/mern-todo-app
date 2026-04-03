/**
 * Main Express App Configuration
 * ----------------------------------
 * Responsibilities:
 * 1. Initialize Express app
 * 2. Setup middleware
 * 3. Register routes
 * 4. Export app (used in server.js)
 */

const express = require('express');
const cors = require('cors');

// Initialize app
const app = express();

/**
 * ---------------------------
 * MIDDLEWARE
 * ---------------------------
 */

// Enable CORS (allows frontend to communicate with backend)
app.use(cors());

// Parse incoming JSON requests
app.use(express.json());

/**
 * ---------------------------
 * ROUTES
 * ---------------------------
 */

// Import task routes
const taskRoutes = require('./routes/taskRoutes');

// Base route for tasks
app.use('/api/tasks', taskRoutes);

/**
 * ---------------------------
 * DEFAULT ROUTE
 * ---------------------------
 */

// Health check route (for testing server)
app.get('/', (req, res) => {
  res.send('🚀 API is running...');
});

/**
 * ---------------------------
 * ERROR HANDLING (OPTIONAL BUT GOOD PRACTICE)
 * ---------------------------
 */

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

/**
 * Export the app
 */
module.exports = app;