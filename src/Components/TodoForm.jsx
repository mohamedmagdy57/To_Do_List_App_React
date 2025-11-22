import React, { useState } from "react";

const TodoForm = ({ addTask }) => {
  const [value, setValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addTask(value);
    setValue("");
  };

  return (
    <form onSubmit={handleSubmit} className="d-flex mb-4">
      <input
        type="text"
        className="form-control me-2"
        placeholder="Enter a task..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      <button className="btn btn-primary">Add</button>
    </form>
  );
};

export default TodoForm;
