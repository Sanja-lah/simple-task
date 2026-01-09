import { useState } from "react";

export function useFilters() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  function resetFilters() {
    setSearch("");
    setFilter("all");
  }

  return {
    search,
    setSearch,
    filter,
    setFilter,
    resetFilters,
  };
}