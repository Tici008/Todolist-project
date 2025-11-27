import React, { useState } from "react";
import "./Board.css";
import Column from "./Column/column";
import Card from "./Card/Card";

function Board() {
  const [task, setTask] = useState({
    "To Do": [],
    "In Progress": [],
  });
  const handleAddTask = (taskData, columnName) => {
    const newTask = {
      ...taskData,
    };

    setTask((prevTask) => ({
      ...prevTask,
      [columnName]: [...prevTask[columnName], newTask],
    }));
  };

  return (
    <div className="board">
      <Column
        name={"To Do"}
        count={task["To Do"].length}
        tasks={task["To Do"]}
        onAddTask={handleAddTask}
      >
        {task["To Do"].map((task) => (
          <Card
            id={task.id}
            title={task.title}
            description={task.description}
            flag={task.flag}
            endDate={task.endDate}
            assign={task.assign}
          />
        ))}
      </Column>
      <Column
        name={"In Progress"}
        count={task["In Progress"].length}
        tasks={task["In Progress"]}
        onAddTask={handleAddTask}
      >
        {task["In Progress"].map((task) => (
          <Card
            key={task.id}
            title={task.title}
            description={task.description}
            flag={task.flag}
            endDate={task.endDate}
            assign={task.assign}
          />
        ))}
      </Column>
    </div>
  );
}

export default Board;
