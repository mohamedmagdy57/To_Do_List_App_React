import React from "react";

const TodoItem = ({ task, deleteTask }) => {
  return (
    <div className="list-group-item d-flex justify-content-between align-items-center">
      <span>{task.text}</span>

      <button
        className="btn btn-sm btn-danger"
        onClick={() => deleteTask(task.id)}
      >
        Delete
      </button>
    </div>
  );
};

export default TodoItem;
