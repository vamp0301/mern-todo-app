import { useState } from "react";

function TaskForm({ addTask }) {
  // State variables
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [category, setCategory] = useState("Work");

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!title.trim()) {
      alert("Title is required");
      return;
    }

    // Send data to parent (App.jsx)
    addTask({
      title,
      description,
      dueDate,
      category,
    });

    // Reset form
    setTitle("");
    setDescription("");
    setDueDate("");
    setCategory("Work");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      {/* Title Input */}
      <input
        className="input"
        type="text"
        placeholder="Enter task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* Description Input */}
      <input
        className="input"
        type="text"
        placeholder="Enter description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      {/* Due Date */}
      <input
        className="input"
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      {/* Category Dropdown */}
      <select
        className="input"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="Work">Work</option>
        <option value="Personal">Personal</option>
        <option value="Study">Study</option>
        <option value="Other">Other</option>
      </select>

      {/* Submit Button */}
      <button className="btn" type="submit">
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;