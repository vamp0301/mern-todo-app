import { useEffect, useState } from "react";
import axios from "axios";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

const API = import.meta.env.VITE_API_URL;

function App() {
  const [tasks, setTasks] = useState([]);

  // fetch tasks
  const fetchTasks = async () => {
    try {
      const res = await axios.get(API);
      setTasks(res.data.data);
    } catch (error) {
      console.log("Error fetching tasks", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // add task
  const addTask = async (task) => {
    try {
      await axios.post(API, task);
      fetchTasks();
    } catch (error) {
      console.log("Error adding task", error);
    }
  };

  // delete task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      fetchTasks();
    } catch (error) {
      console.log("Error deleting task", error);
    }
  };

  // complete task
  const completeTask = async (id) => {
    try {
      await axios.put(`${API}/${id}`, { completed: true });
      fetchTasks();
    } catch (error) {
      console.log("Error updating task", error);
    }
  };
  // edit task
  const editTask = async (id, updatedData) => {
  try {
    await axios.put(`${API}/${id}`, updatedData);
    fetchTasks();
  } catch (error) {
    console.log("Error editing task", error);
  }
};

  return (
    <div className="container">
      <h1>To-Do App</h1>
      <TaskForm addTask={addTask} />
      <TaskList
  tasks={tasks}
  deleteTask={deleteTask}
  completeTask={completeTask}
  editTask={editTask}
/>
    </div>
  );
}

export default App;