/**
 * Task Routes
 * ----------------------------------
 * Defines all API endpoints related to tasks
 * Connects routes with controller functions
 */

const express = require('express');
const router = express.Router();

// Import controller functions
const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');

/**
 * ----------------------------------
 * ROUTES
 * Base URL: /api/tasks
 * ----------------------------------
 */

// Create a new task
// POST /api/tasks
router.post('/', createTask);

// Get all tasks
// GET /api/tasks
router.get('/', getTasks);

// Update a task
// PUT /api/tasks/:id
router.put('/:id', updateTask);

// Delete a task
// DELETE /api/tasks/:id
router.delete('/:id', deleteTask);

/**
 * Export router
 */
module.exports = router;