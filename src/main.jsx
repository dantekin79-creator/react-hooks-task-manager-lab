import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './components/App.jsx'
import { TaskProvider } from './context/TaskContext.jsx'

// Render the React application with TaskProvider for global state
createRoot(document.getElementById('root')).render(
  <StrictMode>
      {/* Wrap App in TaskProvider to provide task context */}
      <TaskProvider>
        <App />
      </TaskProvider>
  </StrictMode>,
)
