/**
 * Task Model (MongoDB Schema)
 * ----------------------------------
 * Defines the structure of a Task document
 * Includes validation and default values
 */

const mongoose = require('mongoose');

// Create Task Schema
const taskSchema = new mongoose.Schema(
  {
    // Task Title (Required)
    title: {
      type: String,
      required: [true, 'Title is required'], // Validation
      trim: true, // Removes extra spaces
    },

    // Task Description (Optional)
    description: {
      type: String,
      default: '',
      trim: true,
    },

    // Task Completion Status
    completed: {
      type: Boolean,
      default: false,
    },

    // Due Date (Optional)
    dueDate: {
      type: Date,
    },

    // Task Category (Optional)
    category: {
      type: String,
      enum: ['Work', 'Personal', 'Study', 'Other'], // Restrict values
      default: 'Other',
    },
  },
  {
    timestamps: true, // Adds createdAt & updatedAt automatically
  }
);

/**
 * Export Model
 * ----------------------------------
 * Collection name will be "tasks" (auto plural)
 */
module.exports = mongoose.model('Task', taskSchema);