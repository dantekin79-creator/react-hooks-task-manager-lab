import React, { createContext, useState, useEffect } from "react";

// Create a context for task management
export const TaskContext = createContext();

// TaskProvider component that provides global state for tasks
export function TaskProvider({ children }) {
  // State to hold the list of tasks
  const [tasks, setTasks] = useState([]);

  // Fetch tasks from the backend on component mount
  useEffect(() => {
    fetch('http://localhost:6001/tasks')
      .then(r => r.json())
      .then(data => setTasks(data));
  }, []);

  // Function to add a new task by posting to the backend
  const addTask = (title) => {
    fetch('http://localhost:6001/tasks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title, completed: false }),
    })
      .then(r => r.json())
      .then(newTask => setTasks([...tasks, newTask]));
  };

  // Function to toggle the completion status of a task
  const toggleComplete = (id) => {
    const task = tasks.find(t => t.id === id);
    fetch(`http://localhost:6001/tasks/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ completed: !task.completed }),
    })
      .then(r => r.json())
      .then(updatedTask => {
        setTasks(tasks.map(t => t.id === id ? updatedTask : t));
      });
  };

  // Provide the tasks and functions to child components
  return (
    <TaskContext.Provider value={{ tasks, addTask, toggleComplete }}>
      {children}
    </TaskContext.Provider>
  );
}
