
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';

import TaskDashboard from './components/taskdashboard';
import AddTask from './components/addtask';

import {
  checkStatus,
  getTasks,
  addTask,
  deleteTask as deleteTaskFromDB
} from './services/apiService';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load tasks from MongoDB
  const doLoadTasks = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await getTasks();

      console.log('Tasks received from backend:', response.data);

      // Support both array and object API responses
      const taskData = Array.isArray(response.data)
        ? response.data
        : response.data.tasks || [];

      setTasks(taskData);

    } catch (err) {
      console.error('Error loading tasks:', err);
      setError('Unable to load tasks. Please check your backend connection.');
    } finally {
      setLoading(false);
    }
  };

  // Check backend connection
  const doCheckServerStatus = async () => {
    try {
      const result = await checkStatus();
      console.log('Backend connected:', result.data);
    } catch (err) {
      console.error('Backend connection error:', err);
    }
  };

  // Run when application starts
  useEffect(() => {
    doCheckServerStatus();
    doLoadTasks();
  }, []);

  // Add new task
  const handleAddTask = async (newTask) => {
    try {
      const response = await addTask(newTask);

      console.log('Task added:', response.data);

      // Reload tasks from database
      await doLoadTasks();

      return true;

    } catch (err) {
      console.error('Error adding task:', err);
      alert('Unable to add task. Please check the backend.');
      return false;
    }
  };

  // Delete task
  const handleDeleteTask = async (id) => {
    try {
      await deleteTaskFromDB(id);

      setTasks((previousTasks) =>
        previousTasks.filter(
          (task) => String(task._id || task.id) !== String(id)
        )
      );

    } catch (err) {
      console.error('Error deleting task:', err);
      alert('Unable to delete task.');
    }
  };

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>

          <Route
            path="/"
            element={
              <TaskDashboard
                tasks={tasks}
                deleteTask={handleDeleteTask}
                loading={loading}
                error={error}
              />
            }
          />

          <Route
            path="/addtask"
            element={
              <AddTask
                addTask={handleAddTask}
              />
            }
          />

        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
