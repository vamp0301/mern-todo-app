import TaskItem from "./TaskItem";

function TaskList({ tasks, deleteTask, completeTask }) {
  return (
    <div>
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          deleteTask={deleteTask}
          completeTask={completeTask}
        />
      ))}
    </div>
  );
}

export default TaskList;