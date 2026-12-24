import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000"
});

// Check backend
export const checkStatus = () => api.get("/");

// Get all tasks
export const getTasks = () => api.get("/tasks");

// Add a task
export const addTask = (task) => api.post("/tasks", task);

// Delete a task
export const deleteTask = (id) => api.delete(`/tasks/${id}`);

// Update a task
export const updateTask = (id, task) => api.patch(`/tasks/${id}`, task);

export default api;