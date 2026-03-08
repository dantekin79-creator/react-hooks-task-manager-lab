import React, { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

// Component for displaying and filtering the list of tasks
function TaskList({ query }) {
  // Get tasks and toggleComplete from context
  const { tasks, toggleComplete } = useContext(TaskContext);
  // Filter tasks based on the search query (case-insensitive)
  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <ul>
      {filteredTasks.map((task) => (
        <li key={task.id}>
          {/* Display task title with strikethrough if completed */}
          <span style={{ textDecoration: task.completed ? "line-through" : "none" }}>
            {task.title}
          </span>
          {/* Button to toggle completion status */}
          <button data-testid={task.id} onClick={() => toggleComplete(task.id)}>
            {task.completed ? "Undo" : "Complete"}
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
