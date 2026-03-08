import React, { useRef, useState, useContext } from "react";
import TaskList from "./TaskList";
import { TaskContext } from "../context/TaskContext";

// Component for searching tasks
function SearchBar() {
  // State for the search query
  const [query, setQuery] = useState("");
  // Ref for the input element (for potential future use, e.g., focusing)
  const inputRef = useRef(null);

  // Handle input change to update the query
  function handleSearch(e) {
    setQuery(e.target.value);
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="text"
        placeholder="Search tasks..."
        value={query}
        onChange={handleSearch}
      />
      {/* Pass query to TaskList for filtering */}
      <TaskList query={query}/>
    </div>
  );
}

export default SearchBar;
