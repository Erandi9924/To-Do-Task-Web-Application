import React from "react";
import TaskCard from "./TaskCard";

function TaskList({ tasks, onDone }) {
  return (
    <div className="task-list">
      {tasks.slice(-5).map((task) => (
        <TaskCard key={task.id} task={task} onDone={onDone} />
      ))}
    </div>
  );
}

export default TaskList;
