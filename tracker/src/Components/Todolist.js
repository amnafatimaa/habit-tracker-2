import React, { useState } from "react";
import "./Todoitem.css"; 

function Todolist({ task, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);

  const handleUpdate = () => {
    onUpdate(task._id, title);
    setEditing(false);
  };

  return (
    <div className="todo-item">
      {editing ? (
        <>
          <input
            className="todo-edit-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button className="todo-save-btn" onClick={handleUpdate}>
            Save
          </button>
          <button className="todo-cancel-btn" onClick={() => setEditing(false)}>
            Cancel
          </button>
        </>
      ) : (
        <>
          <span className="todo-text">{task.title}</span>
          <button className="todo-edit-btn" onClick={() => setEditing(true)}>
            Edit
          </button>
          <button
            className="todo-delete-btn"
            onClick={() => onDelete(task._id)}
          >
            Delete
          </button>
        </>
      )}
    </div>
  );
}

export default Todolist;
