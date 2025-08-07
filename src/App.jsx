import { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState([]);

  const handleSubmit = () => {
    setTodos([...todos, input]);
    setInput("");
  };

  const deleteTodo = (deleteTodoItem) => {
    setTodos(todos.filter((todo) => todo !== deleteTodoItem));
  };

  return (
    <>
      <div className="todo-input-container">
        <label htmlFor="">Enter Todo</label>
        <div className="todo-input-sub-container">
          <input
            className="todo-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            type="text"
            placeholder="Enter your todo task here..."
          />
          <button onClick={handleSubmit}>Submit</button>
        </div>
      </div>

      <div className="todos-container">
        {todos.map((todo) => {
          return (
            <div>
              Pending Tasks: <strong data-testid={todo}> {todo} </strong>
              <button
                data-testid={`delete.${todo}`}
                onClick={() => deleteTodo(todo)}
                className="delete-button"
              >
                Delete
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default App;
