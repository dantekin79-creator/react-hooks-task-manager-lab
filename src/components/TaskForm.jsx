import React, { useState, useId, useContext } from "react";
import { TaskContext } from "../context/TaskContext";

// Component for adding new tasks
function TaskForm() {
  // State for the task name input
  const [taskName, setTaskName] = useState("");
  // Get addTask function from context
  const { addTask } = useContext(TaskContext);
  // Generate unique ID for the input for accessibility
  const inputId = useId();

  // Handle form submission to add a new task
  function handleSubmit(e) {
    e.preventDefault();
    if (taskName.trim() === "") return;
    // Call addTask from context with trimmed title
    addTask(taskName.trim());
    // Clear the input
    setTaskName("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor={inputId}>New Task:</label>
      <input
        id={inputId}
        type="text"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
        placeholder="Add a new task..."
      />
      <button type="submit">Add Task</button>
    </form>
  );
}

export default TaskForm;
