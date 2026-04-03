/**
 * Entry point of the application
 * ----------------------------------
 * Responsibilities:
 * 1. Load environment variables
 * 2. Connect to MongoDB
 * 3. Start the Express server
 */

// Load environment variables from .env file
require('dotenv').config();

// Import Express app
const app = require('./src/app');

// Import database connection function
const connectDB = require('./src/config/db');

// Define PORT (from .env or fallback)
const PORT = process.env.PORT || 3174;

// Step 1: Connect to MongoDB
connectDB();

// Step 2: Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});