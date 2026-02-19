import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [categories, setCategories] = useState([
    { id: 1, name: 'Personal', color: '#3b82f6' },
    { id: 2, name: 'Work', color: '#10b981' },
    { id: 3, name: 'Shopping', color: '#f59e0b' }
  ]);
  
  const [todos, setTodos] = useState([]);
  const [newTodoText, setNewTodoText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(1);
  const [filterCategory, setFilterCategory] = useState('all');
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryColor, setNewCategoryColor] = useState('#8b5cf6');
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [editText, setEditText] = useState('');

  // Load data from localStorage on mount
  useEffect(() => {
    const savedCategories = localStorage.getItem('categories');
    const savedTodos = localStorage.getItem('todos');
    
    if (savedCategories) {
      setCategories(JSON.parse(savedCategories));
    }
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e) => {
    e.preventDefault();
    if (newTodoText.trim()) {
      const newTodo = {
        id: Date.now(),
        text: newTodoText.trim(),
        completed: false,
        categoryId: selectedCategory,
        createdAt: new Date().toISOString()
      };
      setTodos([...todos, newTodo]);
      setNewTodoText('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const startEditTodo = (todo) => {
    setEditingTodo(todo.id);
    setEditText(todo.text);
  };

  const saveEditTodo = (id) => {
    if (editText.trim()) {
      setTodos(todos.map(todo =>
        todo.id === id ? { ...todo, text: editText.trim() } : todo
      ));
    }
    setEditingTodo(null);
    setEditText('');
  };

  const cancelEdit = () => {
    setEditingTodo(null);
    setEditText('');
  };

  const addCategory = (e) => {
    e.preventDefault();
    if (newCategoryName.trim()) {
      const newCategory = {
        id: Date.now(),
        name: newCategoryName.trim(),
        color: newCategoryColor
      };
      setCategories([...categories, newCategory]);
      setNewCategoryName('');
      setNewCategoryColor('#8b5cf6');
      setShowCategoryForm(false);
    }
  };

  const deleteCategory = (id) => {
    if (categories.length > 1) {
      setCategories(categories.filter(cat => cat.id !== id));
      setTodos(todos.filter(todo => todo.categoryId !== id));
      if (selectedCategory === id) {
        setSelectedCategory(categories.find(cat => cat.id !== id).id);
      }
    }
  };

  const getCategoryById = (id) => {
    return categories.find(cat => cat.id === id);
  };

  const filteredTodos = filterCategory === 'all'
    ? todos
    : todos.filter(todo => todo.categoryId === parseInt(filterCategory));

  const completedCount = filteredTodos.filter(todo => todo.completed).length;
  const totalCount = filteredTodos.length;

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>📝 Multi-Category To-Do Manager</h1>
          <p className="subtitle">Organize your tasks by category</p>
        </header>

        {/* Add Todo Form */}
        <form onSubmit={addTodo} className="add-todo-form">
          <input
            type="text"
            value={newTodoText}
            onChange={(e) => setNewTodoText(e.target.value)}
            placeholder="Add a new task..."
            className="todo-input"
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(parseInt(e.target.value))}
            className="category-select"
            style={{ borderColor: getCategoryById(selectedCategory)?.color }}
          >
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          <button type="submit" className="add-button">
            Add Task
          </button>
        </form>

        {/* Category Management */}
        <div className="category-section">
          <div className="category-header">
            <h3>Categories</h3>
            <button
              onClick={() => setShowCategoryForm(!showCategoryForm)}
              className="toggle-form-button"
            >
              {showCategoryForm ? '✕ Cancel' : '+ New Category'}
            </button>
          </div>

          {showCategoryForm && (
            <form onSubmit={addCategory} className="category-form">
              <input
                type="text"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="Category name..."
                className="category-input"
              />
              <input
                type="color"
                value={newCategoryColor}
                onChange={(e) => setNewCategoryColor(e.target.value)}
                className="color-picker"
              />
              <button type="submit" className="add-category-button">
                Add
              </button>
            </form>
          )}

          <div className="categories-list">
            {categories.map(cat => (
              <div
                key={cat.id}
                className="category-chip"
                style={{ backgroundColor: `${cat.color}15`, borderColor: cat.color }}
              >
                <span style={{ color: cat.color }}>●</span>
                <span>{cat.name}</span>
                <span className="category-count">
                  {todos.filter(t => t.categoryId === cat.id).length}
                </span>
                {categories.length > 1 && (
                  <button
                    onClick={() => deleteCategory(cat.id)}
                    className="delete-category-button"
                    title="Delete category"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Filter */}
        <div className="filter-section">
          <label htmlFor="filter">Filter by category:</label>
          <select
            id="filter"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          <div className="stats">
            {completedCount} / {totalCount} completed
          </div>
        </div>

        {/* Todos List */}
        <div className="todos-container">
          {filteredTodos.length === 0 ? (
            <div className="empty-state">
              <p>No tasks yet. Add one above! 🎯</p>
            </div>
          ) : (
            <div className="todos-list">
              {filteredTodos.map(todo => {
                const category = getCategoryById(todo.categoryId);
                return (
                  <div
                    key={todo.id}
                    className={`todo-item ${todo.completed ? 'completed' : ''}`}
                    style={{ borderLeftColor: category?.color }}
                  >
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                      className="todo-checkbox"
                    />
                    
                    {editingTodo === todo.id ? (
                      <div className="edit-form">
                        <input
                          type="text"
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          className="edit-input"
                          autoFocus
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') saveEditTodo(todo.id);
                            if (e.key === 'Escape') cancelEdit();
                          }}
                        />
                        <div className="edit-actions">
                          <button
                            onClick={() => saveEditTodo(todo.id)}
                            className="save-button"
                          >
                            ✓
                          </button>
                          <button
                            onClick={cancelEdit}
                            className="cancel-button"
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="todo-content">
                          <span className="todo-text">{todo.text}</span>
                          <span
                            className="category-badge"
                            style={{ backgroundColor: category?.color }}
                          >
                            {category?.name}
                          </span>
                        </div>
                        <div className="todo-actions">
                          <button
                            onClick={() => startEditTodo(todo)}
                            className="edit-button"
                            title="Edit"
                          >
                            ✏️
                          </button>
                          <button
                            onClick={() => deleteTodo(todo.id)}
                            className="delete-button"
                            title="Delete"
                          >
                            🗑️
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
