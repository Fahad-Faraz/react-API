import axios from "axios";
import React, { useEffect, useState } from "react";
import "./App.css"; 

function App() {
  let [todos, setTodos] = useState([]);
  let [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/todos")
      .then((response) => {
        setTodos(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching todos:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container">
      <h1 className="title">Todo List</h1>
      {loading ? (
        <p className="loading">Loading...</p>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className={`todo-item ${todo.completed ? "completed" : ""}`}
            >
              {todo.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
