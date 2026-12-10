import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/task-slice";

export default function AddTask() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    const value = text.trim();
    if (value === "") return;
    dispatch(addTask(value));
    setText("");
  };

  return (
    <div className="add-task">
      <input
        type="text"
        placeholder="Type a new task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleAdd();
        }}
      />
      <button type="button" onClick={handleAdd}>
        Add
      </button>
    </div>
  );
}
