import React, { useState } from "react";
import { Input, Select, Button } from "antd";
import Flagicon from "../../../../ICON/Flagicon";
import Closeicon from "../../../../ICON/Closeicon";

const { TextArea } = Input;

const onSearch = (value) => {
  console.log("search:", value);
};
const formButtonStyle = {
  display: "flex",
  gap: "10px",
  margin: "20px 0px 15px",
};
function CreateTask({ onCancel, onSave }) {
  const [description, setDescription] = useState("");
  const [title, setTitle] = useState("");
  const [assign, setAssign] = useState("");
  const [flag, setFlag] = useState("");
  const handleInputDescriptionChange = (e) => {
    const value = e.target.value;
    setDescription(value);
  };
  const handleInputTitleChange = (e) => {
    const value = e.target.value;
    setTitle(value);
  };
  const handleInputAssignChange = (e) => {
    const value = e.target.value;
    setAssign(value);
  };
  const handleSaveProcess = () => {
    const newTaskData = {
      id: Date.now(),
      title: title,
      description: description,
      assign: assign,
      flag: flag,
    };
    onSave(newTaskData);
  };
  const onChange = (value) => {
    setFlag(value);
  };

  return (
    <div className="task-create-container">
      <div
        style={{
          display: "flex",
          marginBottom: "15px",
          justifyContent: "space-between",
        }}
      >
        <div>
          <h3
            style={{
              fontFamily: "Roboto, sans-serif",
              fontOpticalSizing: "auto",
              fontWeight: "700",
              fontSize: "18px",
              fontStyle: "normal",
              fontVariationSettings: "width 100",
            }}
          >
            New Task
          </h3>
        </div>
        <button
          style={{
            cursor: "pointer",
            height: "24px",
            width: "24px",
            border: "none",
            backgroundColor: "white",
          }}
          onClick={onCancel}
        >
          <Closeicon />
        </button>
      </div>
      <div>
        <Input
          value={title}
          size="large"
          placeholder="Type title of task"
          onChange={handleInputTitleChange}
        />
        <Input
          value={assign}
          size="large"
          placeholder="Assign"
          onChange={handleInputAssignChange}
        />
        <div>
          <TextArea
            value={description}
            size="large"
            rows={4}
            placeholder="Description"
            onChange={handleInputDescriptionChange}
          />
          <Select
            size="large"
            showSearch
            placeholder="Select status"
            optionFilterProp="label"
            onChange={onChange}
            onSearch={onSearch}
            options={[
              {
                value: "green",
                label: "Green",
              },
              {
                value: "yellow",
                label: "Yellow",
              },
              {
                value: "red",
                label: "Red",
              },
            ]}
          />
        </div>
      </div>
      <div style={formButtonStyle}>
        <Button variant="solid" block onClick={onCancel}>
          Cancel
        </Button>
        <Button
          color="purple"
          variant="solid"
          block
          onClick={handleSaveProcess}
        >
          Save
        </Button>
      </div>
    </div>
  );
}

export default CreateTask;
