import React from "react";
import "./Column.css";
import ColumnHeader from "./Column-header/ColumnHeader";
import Card from "../Card/Card";

function Column({ name, count, children, onAddTask }) {
  return (
    <div className="column-container">
      <ColumnHeader onAddTask={onAddTask} name={name} count={count} />

      <div className="card-list">{children}</div>
    </div>
  );
}

export default Column;
