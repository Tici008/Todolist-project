import React, { useState } from "react";
import "./ColumnHeader.css";
import CreateTask from "./CreateTask/CreateTask.jsx";

function ColumnHeader({ name, count, onAddTask }) {
  const [isCreating, setIsCreating] = useState(false);
  const handleCreateTaskClick = () => setIsCreating(true);
  const handleCancel = () => setIsCreating(false);
  const handleSaveTask = (newData) => {
    onAddTask(newData, name);
    handleCancel();
  };
  const formStyle = {
    position: "absolute",
    backgroundColor: "white",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.25), 0 4px 6px rgba(0, 0, 0, 0.1)",
    borderRadius: "12px",
    position: "absolute",
    top: "12%",
    left: "33%",
    zIndex: "100",
    padding: "20px",
    width: "450px",
  };

  return (
    <div className="column-header-container">
      <div className="column-header-container1">
        <p>{name}</p>
        <span className="num">{count}</span>
      </div>

      <div className="column-header-container2">
        <button
          className="column-header-button"
          onClick={handleCreateTaskClick}
        >
          +
        </button>
        <button className="column-header-button">···</button>
      </div>
      {isCreating && (
        <div style={formStyle}>
          <CreateTask onSave={handleSaveTask} onCancel={handleCancel} />
        </div>
      )}
    </div>
  );
}

export default ColumnHeader;
