import React, { useState } from "react";
import Todoitem from "./Todoitem";
import "./Todo.css";

export default function Todo() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  function handleSubmit(e) {
    e.preventDefault();
    if (todo.trim() === "") return; 

    const newTodo = {
      id: Date.now(), 
      text: todo
    };

    setTodos([...todos, newTodo]);
    setTodo("");
  }

  return (
    <div className="container">
      <header className="header">
        <h3>Todoapp</h3>
      </header>
      <form onSubmit={handleSubmit}>
        <input
          onChange={(e) => setTodo(e.target.value)}
          value={todo}
          type="text"
          placeholder="Add a todo..."
        />
        <button type="submit">Add</button>
      </form>

      <div className="todos-list">
        {todos.map(item => (
          <Todoitem
            key={item.id}
            item={item}
            setTodos={setTodos}
          />
        ))}
      </div>

      <footer className="footer">
        <p>© 2025 My Todo App</p>
      </footer>
    </div>
  );
}




    
