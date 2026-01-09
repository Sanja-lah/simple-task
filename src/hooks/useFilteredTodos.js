import { useMemo } from "react";

export function useFilteredTodos(todos, search, filter) {
  return useMemo(() => {
    const s = search.toLowerCase();

    return todos
      .filter((t) => t.text.toLowerCase().includes(s))
      .filter((t) => {
        if (filter === "active") return !t.done;
        if (filter === "completed") return t.done;
        return true;
      });
  }, [todos, search, filter]);
}