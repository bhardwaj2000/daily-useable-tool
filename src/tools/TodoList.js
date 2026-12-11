import React, { useState, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from '../components/ToastContext';

const TodoList = () => {
  const [todos, setTodos] = useLocalStorage('notpad-todos', []);
  const [newTodo, setNewTodo] = useState('');
  const [filter, setFilter] = useState('all');
  const { addToast } = useToast();

  const addTodo = () => {
    if (!newTodo.trim()) return;
    const todo = {
      id: Date.now(),
      text: newTodo.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTodos([...todos, todo]);
    setNewTodo('');
    addToast('Task added!', 'success');
  };

  const toggleTodo = (id) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
    addToast('Task deleted', 'info');
  };

  const clearCompleted = () => {
    const hasCompleted = todos.some((t) => t.completed);
    if (!hasCompleted) return;
    setTodos(todos.filter((t) => !t.completed));
    addToast('Completed tasks cleared', 'info');
  };

  const filteredTodos = todos.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;

  return (
    <div className="tool-container">
      <h2 className="tool-title">✅ To-Do List</h2>
      <p className="tool-description">Manage your tasks with persistent local storage</p>

      <div className="input-group">
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <input
            type="text"
            className="input-field"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Add a new task..."
            onKeyDown={(e) => e.key === 'Enter' && addTodo()}
            style={{ flex: 1 }}
          />
          <button className="btn-primary" onClick={addTodo}>Add</button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {['all', 'active', 'completed'].map((f) => (
          <button
            key={f}
            className={`btn-secondary ${filter === f ? 'btn-primary' : ''}`}
            onClick={() => setFilter(f)}
            style={filter === f ? { background: 'var(--primary-color)', color: 'white', borderColor: 'var(--primary-color)' } : {}}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
        {todos.some((t) => t.completed) && (
          <button className="btn-secondary" onClick={clearCompleted} style={{ marginLeft: 'auto' }}>
            🗑️ Clear Completed
          </button>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {filteredTodos.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem' }}>
            {filter === 'all' ? 'No tasks yet. Add one above!' : `No ${filter} tasks`}
          </p>
        ) : (
          filteredTodos.map((todo) => (
            <div
              key={todo.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '1rem',
                background: 'var(--bg-color)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-color)',
                transition: 'all 0.2s'
              }}
            >
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                style={{ width: 20, height: 20, cursor: 'pointer' }}
              />
              <span
                style={{
                  flex: 1,
                  textDecoration: todo.completed ? 'line-through' : 'none',
                  color: todo.completed ? 'var(--text-secondary)' : 'var(--text-color)'
                }}
              >
                {todo.text}
              </span>
              <button
                onClick={() => deleteTodo(todo.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '1.2rem',
                  color: 'var(--text-secondary)',
                  padding: '0.25rem'
                }}
              >
                🗑️
              </button>
            </div>
          ))
        )}
      </div>

      <p style={{ marginTop: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
        {activeCount} task{activeCount !== 1 ? 's' : ''} remaining
      </p>
    </div>
  );
};

export default TodoList;
