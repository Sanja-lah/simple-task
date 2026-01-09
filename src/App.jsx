import "./App.css";

import Header from "./Header";
import Filters from "./components/Filters";
import Search from "./components/Search";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

import { useTodos } from "./hooks/useTodos";
import { useFilters } from "./hooks/useFilters";
import { useFilteredTodos } from "./hooks/useFilteredTodos";

function App() {
  const {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    loadTodos,
    resetToServer,
    clearTodos,
    loading,
    error,
  } = useTodos();

  const { search, setSearch, filter, setFilter, resetFilters } = useFilters();

  function confirmClearTodos() {
    if (loading) return;
    const ok = window.confirm("Are you sure you want to delete all tasks?");
    if (ok) clearTodos();
  }

  const completedCount = todos.filter((t) => t.done).length;

  const filteredTodos = useFilteredTodos(todos, search, filter);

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

      {loading && <p>Loading tasks...</p>}

      {error && <p>{error}</p>}
      {error && (
        <button onClick={loadTodos} disabled={loading}>
          Retry
        </button>
      )}

      {!loading && !error && filteredTodos.length === 0 && (
        <p>No tasks to display.</p>
      )}

      {!loading && !error && (
        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />
      )}

      {todos.length > 0 && (
        <button onClick={confirmClearTodos} disabled={loading}>
          Clear all
        </button>
      )}

      <button onClick={resetToServer} disabled={loading}>
        Reset to server
      </button>
    </div>
  );
}

export default App;