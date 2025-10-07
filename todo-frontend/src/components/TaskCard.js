import React from "react";

function TaskCard({ task, onDone }) {
  return (
    <div className="task-card">
      <div>
        <h3>{task.title}</h3>
        <p>{task.description}</p>
      </div>
      <button onClick={() => onDone(task.id)}>Done</button>
    </div>
  );
}

export default TaskCard;