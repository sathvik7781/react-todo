import React, { useState } from "react";

export default function Todo() {
  const [task, setTask] = useState("");
  const [taskList, setTaskList] = useState([]);
  function handleAdd() {
    setTaskList(...taskList, task);
    setTask("");
    console.log(tasklist);
  }
  return (
    <div>
      <input
        type="text"
        placeholder="Enter a task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}
