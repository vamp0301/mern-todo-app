import { useState } from "react";

function TaskItem({ task, deleteTask, completeTask, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);

  const handleUpdate = () => {
    editTask(task._id, { title, description });
    setIsEditing(false);
  };

  return (
    <div className="task">
      {isEditing ? (
        <>
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
          <input value={description} onChange={(e) => setDescription(e.target.value)} />
          <button onClick={handleUpdate}>Save</button>
        </>
      ) : (
        <>
          <div>
            <h3 className={task.completed ? "completed" : ""}>
              {task.title}
            </h3>
            <p>{task.description}</p>
            <p>📅 {task.dueDate?.slice(0, 10)}</p>
            <p>🏷 {task.category}</p>
          </div>

          <div>
            <button onClick={() => completeTask(task._id)}>✔</button>
            <button onClick={() => deleteTask(task._id)}>✖</button>
            <button onClick={() => setIsEditing(true)}>✏</button>
          </div>
        </>
      )}
    </div>
  );
}

export default TaskItem;