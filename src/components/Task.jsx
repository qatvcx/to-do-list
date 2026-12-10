import { useState } from "react";
import { useDispatch } from "react-redux";
import { editTask, toggleTask, deleteTask } from "../redux/task-slice";

export default function Task({ task }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.description);

  const save = () => {
    const text = draft.trim();
    if (!text) return;
    dispatch(editTask({ id: task.id, description: text }));
    setIsEditing(false);
  };

  const cancel = () => {
    setDraft(task.description);
    setIsEditing(false);
  };

  return (
    <li className={`task ${task.isDone ? "done" : ""}`}>
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(toggleTask(task.id))}
        aria-label={`Mark "${task.description}" as done`}
      />

      {isEditing ? (
        <>
          <input
            className="edit-input"
            value={draft}
            autoFocus
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") save();
              if (e.key === "Escape") cancel();
            }}
          />
          <button onClick={save}>Save</button>
          <button className="ghost" onClick={cancel}>
            Cancel
          </button>
        </>
      ) : (
        <>
          <span className="description">{task.description}</span>
          <button className="ghost" onClick={() => setIsEditing(true)}>
            Edit
          </button>
          <button
            className="danger"
            onClick={() => dispatch(deleteTask(task.id))}
          >
            Delete
          </button>
        </>
      )}
    </li>
  );
}
