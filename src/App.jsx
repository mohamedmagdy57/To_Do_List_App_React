import React, { useState } from "react";
import TodoForm from "./Components/TodoForm";
import TodoList from "./Components/TodoList";

function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (taskText) => {
    if (!taskText.trim()) return;

    const newTask = {
      id: Date.now(),
      text: taskText
    };

    setTasks([...tasks, newTask]);
  };

  const deleteTask = (id) => {
    const updated = tasks.filter((t) => t.id !== id);
    setTasks(updated);
  };

  return (
    <div className="container py-5" style={{ maxWidth: "600px" }}>
      <h1 className="mb-4">To-Do App</h1>

      <TodoForm addTask={addTask} />

      <TodoList tasks={tasks} deleteTask={deleteTask} />
    </div>
  );
}

export default App;
