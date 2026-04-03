/**
 * Task Controller
 * ----------------------------------
 * Handles all business logic for tasks
 * (Create, Read, Update, Delete)
 */

const Task = require('../models/Task');

/**
 * ----------------------------------
 * @desc    Create a new task
 * @route   POST /api/tasks
 * @access  Public
 * ----------------------------------
 */
exports.createTask = async (req, res) => {
  try {
    const { title } = req.body;

    // Validation: Title is required
    if (!title || title.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Title is required',
      });
    }

    // Create task in DB
    const task = await Task.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * ----------------------------------
 * @desc    Get all tasks
 * @route   GET /api/tasks
 * @access  Public
 * ----------------------------------
 */
exports.getTasks = async (req, res) => {
  try {
    // Fetch all tasks (latest first)
    const tasks = await Task.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * ----------------------------------
 * @desc    Update a task
 * @route   PUT /api/tasks/:id
 * @access  Public
 * ----------------------------------
 */
exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;

    // Find task by ID
    const task = await Task.findById(id);

    // Check if task exists
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    // Prevent marking completed again
    if (task.completed && req.body.completed) {
      return res.status(400).json({
        success: false,
        message: 'Task is already completed',
      });
    }

    // Update task
    const updatedTask = await Task.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,            // return updated document
        runValidators: true,  // apply schema validation
      }
    );

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: updatedTask,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * ----------------------------------
 * @desc    Delete a task
 * @route   DELETE /api/tasks/:id
 * @access  Public
 * ----------------------------------
 */
exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    // Find task
    const task = await Task.findById(id);

    // Check if exists
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    // Delete task
    await task.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};