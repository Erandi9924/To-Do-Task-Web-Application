import React, { useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (task) => {
    const newTask = { id: Date.now(), ...task, completed: false };
    setTasks([...tasks, newTask]);
  };

  const markDone = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="App">
      <div className="main-layout">
        {/* Left side - Add Task */}
        <div className="left-panel">
          <h2>Add a Task</h2>
          <TaskForm onAddTask={addTask} />
        </div>

        {/* Divider */}
        <div className="divider"></div>

        {/* Right side - Task List */}
        <div className="right-panel">
          <TaskList tasks={tasks} onDone={markDone} />
        </div>
      </div>
    </div>
  );
}

export default App;
