import React, { useState, useEffect } from "react";

export default function Todo() {
  const [task, setTask] = useState("");
  const [taskList, setTaskList] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(taskList));
  }, [taskList]);

  function handleAdd() {
    if (task.trim() === "") return;
    setTaskList([...taskList, task]);
    setTask("");
  }

  function handleDelete(index) {
    const updatedList = [...taskList];
    updatedList.splice(index, 1);
    setTaskList(updatedList);
  }

  return (
    <div>
      <h2>Todo App</h2>
      <input
        type="text"
        placeholder="Enter a task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />{" "}
      &nbsp;
      <button onClick={handleAdd}>Add</button>
      {taskList.map((item, index) => (
        <div key={index}>
          <p>
            {item} &nbsp;
            <button onClick={() => handleDelete(index)}>Delete</button>
          </p>
        </div>
      ))}
    </div>
  );
}
