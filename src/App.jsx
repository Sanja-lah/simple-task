import "./App.css";
import { useState, useEffect } from "react";

import Header from "./Header";
import Filters from "./components/Filters";
import Search from "./components/Search";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos
      ? JSON.parse(savedTodos)
      : [
        { id: 1, text: "Learn React basics", done: true },
        { id: 2, text: "Build a Todo application", done: false },
      ];
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function addTodo(text) {
    const newTodo = {
      id: Date.now(),
      text,
      done: false,
    };

    setTodos((prev) => [newTodo, ...prev]);
  }

  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );
  }

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  function resetFilters() {
    setSearch("");
    setFilter("all");
  }

  function clearTodos() {
    const ok = window.confirm("Are you sure you want to delete all tasks?");
    if (ok) {
      setTodos([]);
    }
  }

  const completedCount = todos.filter((t) => t.done).length;

  const filteredTodos = todos
    .filter((t) =>
      t.text.toLowerCase().includes(search.toLowerCase())
    )
    .filter((t) => {
      if (filter === "active") return !t.done;
      if (filter === "completed") return t.done;
      return true;
    });

  return (
    <div className="card">
      <Header title="Simple task" />
      <h1>My List</h1>

      <p>
        Total: {todos.length} | Completed: {completedCount}
      </p>
      <p>Visible: {filteredTodos.length}</p>

      <Filters
        filter={filter}
        setFilter={setFilter}
        resetFilters={resetFilters}
      />

      <Search search={search} setSearch={setSearch} />

      <TodoInput onAdd={addTodo} />

      {filteredTodos.length === 0 && (
        <p>No tasks to display.</p>
      )}

      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />

      {todos.length > 0 && (
        <button onClick={clearTodos}>Clear all</button>
      )}
    </div>
  );
}

export default App;