import "./App.css";
import TodoApp from "./components/TodoApp";
import NotesApp from "./components/NotesApp";

function App() {
  return (
    <div className="container">
      <h1>📋 Smart To-Do & Notes Manager</h1>

      <div className="card">
        <TodoApp />
      </div>

      <div className="card">
        <NotesApp />
      </div>
    </div>
  );
}

export default App;