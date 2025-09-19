import React, { useState } from 'react'; // Import useState hook
import './App.css';

function App() {
  // 1. State for managing todos
  const [todos, setTodos] = useState([]); // Array to store todo objects
  const [newTodo, setNewTodo] = useState(''); // String for the new todo input field

  // 2. Event handler for input field changes
  const handleInputChange = (event) => {
    setNewTodo(event.target.value);
  };

  // 3. Event handler for adding a new todo
  const handleAddTodo = () => {
    if (newTodo.trim() === '') { // Prevent adding empty todos
      alert('Todo cannot be empty!');
      return;
    }
    // Add a new todo object to the todos array
    setTodos([...todos, { id: Date.now(), text: newTodo, completed: false }]);
    setNewTodo(''); // Clear the input field after adding
  };

  // 4. Event handler for toggling todo completion
  const handleToggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // 5. Event handler for deleting a todo
  const handleDeleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="App">
      <h1>Index info Todo List</h1>

      {/* Input form for new todos */}
      <div className="todo-input-container">
        <input
          type="text"
          value={newTodo}
          onChange={handleInputChange}
          placeholder="Add a new todo..."
          className="todo-input"
        />
        <button onClick={handleAddTodo} className="add-button">
          Add Todo
        </button>
      </div>

      {/* List of todos */}
      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <span onClick={() => handleToggleComplete(todo.id)} className="todo-text">
              {todo.text}
            </span>
            <button onClick={() => handleDeleteTodo(todo.id)} className="delete-button">
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;