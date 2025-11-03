import { useEffect, useState } from 'react';
import './styles/apps.css';
import { api, getTodos, addTodo, deleteTodo, toggleTodo, updateTodo } from './service/api';
import TodoInput from './components/todoInput';
import TodoList from './components/todoList';

function App() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const data = await getTodos();
      setTodos(data);
    } catch (err) {
      console.error('Error fetching todos:', err);
    }
  };

  const handleAdd = async (text) => {
    if (!text.trim()) return;
    try{
    const newTodo = await addTodo(text);
    setTodos([...todos, newTodo]);
    } catch (err) {
      console.error('Error adding todo:', err);
    }
  };

  const handleDelete = async (id) => {
    try{
    await deleteTodo(id);
    setTodos(todos.filter((t) => t._id !== id));
    } catch (err) {
      console.error('Error deleting todo:', err);
    }
  };

  const handleToggle = async (id) => {
    try{
    const updated = await toggleTodo(id);
    setTodos( (t) => t.map((item) => (item._id === id ? updated : item)));
    } catch (err) {
      console.error('Error toggling todo:', err);
    }
  };

  const handleEdit = async (id, newTitle) => {
    if (!newTitle.trim()) return;
    try{
    const updated = await updateTodo(id, newTitle);
    console.log('Updated response:', updated);
    setTodos((t) => t.map((item) => (String(item._id) === String(id) ? updated : item)));
    } catch (err) {
      console.error('Error updating todo:', err);
    }
  };

  return (
    <div className="app">
      <h1>📝 To Do List</h1>
      <TodoInput onAdd={handleAdd} />
      <TodoList todos={todos} onDelete={handleDelete} onToggle={handleToggle} onEdit={handleEdit} />
    </div>
  );
}

export default App;

