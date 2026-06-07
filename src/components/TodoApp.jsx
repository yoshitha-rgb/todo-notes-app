import { useState, useEffect } from "react";

function TodoApp() {
  const [task, setTask] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (task.trim() === "") return;

    const newTask = {
      task,
      priority,
      dueDate,
      addedTime: new Date().toLocaleString(),
      completed: false,
    };

    setTasks([...tasks, newTask]);

    setTask("");
    setPriority("Medium");
    setDueDate("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const toggleComplete = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed =
      !updatedTasks[index].completed;

    setTasks(updatedTasks);
  };

  return (
    <div>
      <h2>📋 To-Do App</h2>

      <input
        type="text"
        placeholder="Enter Task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <input
        type="datetime-local"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <button onClick={addTask}>
        Add Task
      </button>

      <ul>
        {tasks.map((item, index) => (
          <li
            key={index}
            style={{
              backgroundColor: item.completed
                ? "#d4edda"
                : "#f3f3f3",
              padding: "12px",
              marginTop: "10px",
              borderRadius: "10px",
            }}
          >
            <h3>{item.task}</h3>

            <p>🔥 Priority: {item.priority}</p>

            <p>⏰ Due: {item.dueDate}</p>

            <p>📅 Added: {item.addedTime}</p>

            <button
              onClick={() =>
                toggleComplete(index)
              }
            >
              {item.completed
                ? "Completed ✓"
                : "Mark Complete"}
            </button>

            <button
              onClick={() =>
                deleteTask(index)
              }
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;