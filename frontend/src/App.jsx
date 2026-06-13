import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5050/tasks");
      setTasks(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!task.trim()) return;

    try {
      await axios.post("http://localhost:5050/add", {
        task,
      });

      setTask("");
      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  return (
  <div className="container">
    <h1>To-Do List</h1>

    <input
      type="text"
      placeholder="Enter task"
      value={task}
      onChange={(e) => setTask(e.target.value)}
    />

    <button onClick={addTask}>Add Task</button>

    <ul>
      {tasks.map((item) => (
        <li key={item._id}>{item.task}</li>
      ))}
    </ul>
  </div>
);
}

export default App;