import React, { useEffect, useState } from "react";
import Todolist from "./Todolist";
import "./Todoitem.css"; 

function Todoitem() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState(null);

  const fetchTasks = () => {
    fetch("https://api.freeapi.app/api/v1/todos")
      .then((res) => res.json())
      .then((data) => setTasks(data.data))
      .catch(() => setError("failed to load Task"));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = () => {
    if (input.trim() === "") return;
    fetch("https://api.freeapi.app/api/v1/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: input }),
    })
      .then((res) => res.json())
      .then((data) => setTasks([...tasks, data.data]))
      .catch(() => setError("failed to add task"));
    setInput("");
  };

  const deleteTask = (id) => {
    fetch(`https://api.freeapi.app/api/v1/todos/${id}`, {
      method: "DELETE",
    })
      .then(() => setTasks(tasks.filter((task) => task._id !== id)))
      .catch(() => setError("failed to delete task"));
  };

  const updateTask = (id, updatedTitle) => {
    if (updatedTitle.trim() === "") return;
    fetch(`https://api.freeapi.app/api/v1/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: updatedTitle }),
    })
      .then((res) => res.json())
      .then((data) =>
        setTasks(tasks.map((task) => (task._id === id ? data.data : task)))
      )
      .catch(() => setError("failed to update task"));
  };

  return (
    <div className="todo-container">
      <h2 className="todo-title">TO-DO LIST</h2>

      <div className="todo-input-box">
        <input
          className="todo-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a Task"
        />
        <button className="todo-add-btn" onClick={addTask}>
          Add
        </button>
      </div>

      {error && <p className="todo-error">{error}</p>}

      <div className="todo-list">
        {tasks.map((task) => (
          <Todolist
            key={task._id}
            task={task}
            onDelete={deleteTask}
            onUpdate={updateTask}
          />
        ))}
      </div>
    </div>
  );
}

export default Todoitem;
