
function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li>
      <label style={{ cursor: "pointer" }}>
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => onToggle(todo.id)}
        />

        <span
          style={{
            marginLeft: 8,
            textDecoration: todo.done ? "line-through" : "none",
          }}
        >
          {todo.text}
        </span>
      </label>

      <button style={{ marginLeft: 12 }} onClick={() => onDelete(todo.id)}>
        Delete
      </button>
    </li>
  );
}

export default TodoItem;