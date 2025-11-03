import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/todos';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getTodos = async () => {
  const res = await api.get('/');
  return res.data;
};

export const addTodo = async (title) => {
  const res = await api.post('/', { title });
  return res.data;
};

export const deleteTodo = async (id) => {
  const res = await api.delete(`/${id}`);
  return res.data;
};

export const toggleTodo = async (id) => {
  const res = await api.put(`/${id}/toggle`);
  return res.data;
};

export const updateTodo = async (id, newTitle) => {
  const res = await api.put(`/${id}/edit`, { title: newTitle });
  return res.data;
};