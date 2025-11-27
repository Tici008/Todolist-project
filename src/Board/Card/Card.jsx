import React, { useState } from "react";
import "./Card.css";
import Editicon from "../../ICON/Editicon";
import Pinningicon from "../../ICON/Pinningicon";
import Dateicon from "../../ICON/Dateicon";
import Flagicon from "../../ICON/Flagicon";
import FlagiconGreen from "../../ICON/FlagiconGreen";
import FlagiconYellow from "../../ICON/FlagiconYellow";

function Card({ title, description, flag, endDate, assign }) {
  const renderColorFlag = () => {
    switch (flag) {
      case "red":
        return <Flagicon />;
      case "green":
        return <FlagiconGreen />;
      case "yellow":
        return <FlagiconYellow />;
    }
  };

  return (
    <div className="card-container">
      <div className="card-header">
        <p>{title}</p>
        <Editicon />
      </div>
      <p className="card-note">{description}</p>
      <span className="card-tag">{assign}</span>
      <div className="card-divider"></div>
      <div className="card-footer">
        <div className="card-attach">
          <Pinningicon />
          <span>3</span>
        </div>
        {renderColorFlag()}

        <div className="card-date">
          <Dateicon />
          <span> Apr 12</span>
        </div>
      </div>
    </div>
  );
}

export default Card;
