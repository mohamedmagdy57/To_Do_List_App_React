import React from "react";
import TodoItem from "./TodoItem";

const TodoList = ({ tasks, deleteTask }) => {
  return (
    <div className="list-group">
      {tasks.map((t) => (
        <TodoItem key={t.id} task={t} deleteTask={deleteTask} />
      ))}
    </div>
  );
};

export default TodoList;
