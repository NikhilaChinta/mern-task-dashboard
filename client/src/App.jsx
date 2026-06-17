import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");

  // Get tasks from backend when page loads
  useEffect(() => {
    fetch("http://localhost:5000/tasks")
      .then((response) => response.json())
      .then((data) => {
        setTasks(data);
      });
  }, []);

  // Add new task
  function addTask() {
    if (task.trim() === "") {
      alert("Please enter a task");
      return;
    }

    fetch("http://localhost:5000/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text: task,
      }),
    })
      .then((response) => response.json())
      .then((newTask) => {
        setTasks([...tasks, newTask]);
        setTask("");
      });
  }

  // Delete task
  function deleteTask(id) {
    fetch(`http://localhost:5000/tasks/${id}`, {
      method: "DELETE",
    })
      .then((response) => response.json())
      .then(() => {
        const updatedTasks = tasks.filter(
          (task) => task._id !== id
        );

        setTasks(updatedTasks);
      });
  }

  // Complete or Undo task
  function completeTask(id) {
    fetch(`http://localhost:5000/tasks/${id}`, {
      method: "PUT",
    })
      .then((response) => response.json())
      .then(() => {
        const updatedTasks = tasks.map((task) =>
          task._id === id
            ? {
                ...task,
                completed: !task.completed,
              }
            : task
        );

        setTasks(updatedTasks);
      });
  }

  return (
    <div className="container">
      <h1 className="title">
        Task Management Dashboard
      </h1>

      <div className="add-task">
        <input
          type="text"
          placeholder="Enter a new task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>
          Add Task
        </button>
      </div>

      {tasks.map((item) => (
        <div
          className="task-card"
          key={item._id}
        >
          <h3>{item.text}</h3>

          <p className="status">
            Status:
            {item.completed
              ? " Completed"
              : " Pending"}
          </p>

          <button
            className="complete"
            onClick={() => completeTask(item._id)}
          >
            {item.completed
              ? "Undo"
              : "Complete"}
          </button>

          <button
            className="delete"
            onClick={() => deleteTask(item._id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;