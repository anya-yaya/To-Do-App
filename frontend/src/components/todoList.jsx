import { useState } from 'react';

function TodoList({ todos, onDelete, onToggle, onEdit }) {
  const [editingId, setEditingId] = useState(null);
  const [newTitle, setNewTitle] = useState('');

  const handleEditClick = (todo) => {
    setEditingId(todo._id);
    setNewTitle(todo.title);
  };

  const handleSave = (id) => {
    if (newTitle.trim()) {
      onEdit(id, newTitle);
      setEditingId(null);
      setNewTitle('');
    }
  };

  if (!todos || todos.length === 0) {
    return <p className="empty">No todos yet. Add one!</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li key={todo._id} className={todo.completed ? 'completed' : ''}>
          {editingId === todo._id ? (
            <>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSave(todo._id)}
              />
              <button onClick={() => handleSave(todo._id)}>💾</button>
              <button onClick={() => setEditingId(null)}>❌</button>
            </>
          ) : (
            <div className="todo-item">
              <span onClick={() => onToggle(todo._id)}>{todo.title}</span>
              <div className="actions">
              <button onClick={() => handleEditClick(todo)}>✏️</button>
              <button onClick={() => onDelete(todo._id)}>🗑️</button>
            </div>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

export default TodoList;
