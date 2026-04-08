import { useState } from "react";
import Header from "./Components/Header";
import InputSection from "./Components/InputSection";
import TodoItem from "./Components/TodoItem";
import "./App.css";

export default function App() {
  const [todos, setTodos] = useState([
    { task: "Buy Cloths", date: "4/10/2025" },
    { task: "Go to office", date: "13/12/2025" }
  ]);

  const handleAddTodo = (task, date) => {
    if (!task.trim() || !date) return;
    setTodos((prevTodos) => [...prevTodos, { task: task.trim(), date }]);
  };

  const handleDeleteTodo = (index) => {
    setTodos((prevTodos) => prevTodos.filter((_, i) => i !== index));
  };

  return (
    <div className="container">
      <Header title="TODO List" />

      <InputSection onAdd={handleAddTodo} />

      {todos.map((item, index) => (
        <TodoItem
          key={index}
          id={index}
          task={item.task}
          date={item.date}
          onDelete={handleDeleteTodo}
        />
      ))}
    </div>
  );
}