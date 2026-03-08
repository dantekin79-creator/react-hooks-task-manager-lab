import React from "react";
import TaskForm from "./TaskForm";
import SearchBar from "./SearchBar";

// Main App component that renders the task manager interface
function App() {
  return (
    <div>
      <h1>Task Manager</h1>
      {/* Form to add new tasks */}
      <TaskForm />
      {/* Search bar and task list */}
      <SearchBar />
    </div>
  );
}

export default App;
