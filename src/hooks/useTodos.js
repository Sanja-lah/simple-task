import { useEffect, useState } from "react";

export function useTodos() {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem("todos");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function loadTodos() {
    if (loading) return;

    setLoading(true);
    setError("");

    setTimeout(() => {
      const now = new Date().toLocaleTimeString();
      const dataFromServer = [
        { id: Date.now(), text: `Server task (loaded at ${now})`, done: false },
      ];

      setTodos(dataFromServer);
      setLoading(false);
    }, 1500);
  }

  function resetToServer() {
    if (loading) return;
    localStorage.removeItem("todos");
    loadTodos();
  }

  function clearTodos() {
    setTodos([]);
  }

  function addTodo(text) {
    const newTodo = { id: Date.now(), text, done: false };
    setTodos((prev) => [newTodo, ...prev]);
  }

  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  useEffect(() => {
    const saved = localStorage.getItem("todos");
    if (!saved) {
      loadTodos();
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    loadTodos,
    resetToServer,
    clearTodos,
    loading,
    error,
  };
}