import React, { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);

  const API_BASE =
    process.env.REACT_APP_API_URL || `http://${window.location.hostname}:5000`;

  const fetchTodos = async () => {
    try {
      const response = await fetch(`${API_BASE}/api/todos`);
      if (response.ok) {
        const data = await response.json();
        setTodos(data);
      } else {
        console.error("Failed to fetch todos");
      }
    } catch (error) {
      console.error("Error fetching todos:", error);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleAddTodo = (newTodo) => {
    setTodos([newTodo, ...todos]);
  };

  const handleToggleTodo = async (id) => {
    try {
      const currentTodo = todos.find((t) => t._id === id);
      const response = await fetch(`${API_BASE}/api/todos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !currentTodo.completed }),
      });
      if (response.ok) {
        const updated = await response.json();
        setTodos(todos.map((t) => (t._id === id ? updated : t)));
      }
    } catch (error) {
      console.error("Error toggling todo:", error);
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      const response = await fetch(`${API_BASE}/api/todos/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        setTodos(todos.filter((t) => t._id !== id));
      }
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };

  return (
    <div className="App">
      <h1>Todo App</h1>
      <TodoForm onAdd={handleAddTodo} />
      <TodoList
        todos={todos}
        onToggle={handleToggleTodo}
        onDelete={handleDeleteTodo}
      />
    </div>
  );
}

export default App;
