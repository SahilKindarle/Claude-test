import { useState } from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import FilterBar from './components/FilterBar'
import './App.css'

export default function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Buy groceries', completed: false },
    { id: 2, text: 'Read a book', completed: true },
  ])
  const [filter, setFilter] = useState('all')

  const addTodo = (text) => {
    setTodos((prev) => [{ id: Date.now(), text, completed: false }, ...prev])
  }

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  const editTodo = (id, text) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, text } : t)))
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.completed))
  }

  const filtered = todos.filter((t) => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  const activeCount = todos.filter((t) => !t.completed).length

  return (
    <div className="app">
      <h1 className="title">todos</h1>
      <div className="card">
        <TodoInput onAdd={addTodo} />
        {filtered.length > 0 ? (
          <TodoList
            todos={filtered}
            onToggle={toggleTodo}
            onEdit={editTodo}
            onDelete={deleteTodo}
          />
        ) : (
          <p className="empty">No todos here!</p>
        )}
        <FilterBar
          filter={filter}
          onFilter={setFilter}
          activeCount={activeCount}
          hasCompleted={todos.some((t) => t.completed)}
          onClearCompleted={clearCompleted}
        />
      </div>
      <p className="hint">Double-click a todo to edit it</p>
    </div>
  )
}
