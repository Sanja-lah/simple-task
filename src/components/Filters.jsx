function Filters({ filter, setFilter, resetFilters }) {
  return (
    <div>
      <button onClick={() => setFilter("all")} disabled={filter === "all"}>
        All
      </button>

      <button
        onClick={() => setFilter("active")}
        disabled={filter === "active"}
      >
        Active
      </button>

      <button
        onClick={() => setFilter("completed")}
        disabled={filter === "completed"}
      >
        Completed
      </button>

      <button onClick={resetFilters}>Reset</button>
    </div>
  );
}

export default Filters;