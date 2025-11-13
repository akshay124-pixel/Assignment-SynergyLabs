import axios from "axios";

const API_BASE = "https://jsonplaceholder.typicode.com";

// Create axios instance with base configuration
export const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
});

// API functions for CRUD operations
export const fetchUsers = () => api.get("/users");

export const fetchUser = (id) => api.get(`/users/${id}`);

export const createUser = (data) => api.post("/users", data);

export const updateUser = (id, data) => api.put(`/users/${id}`, data);

export const deleteUser = (id) => api.delete(`/users/${id}`);
