import { useDispatch, useSelector } from "react-redux";
import Task from "./Task";
import { editTask, setFilter } from "../redux/task-slice";

const FILTERS = [
  { value: "all", label: "All" },
  { value: "done", label: "Done" },
  { value: "notDone", label: "Not done" },
];

export default function ListTask() {
  const dispatch = useDispatch();
  const { tasks, filter } = useSelector((state) => state.tasks);

  const visibleTasks = tasks.filter((task) => {
    if (filter === "done") return task.isDone;
    if (filter === "notDone") return !task.isDone;
    return true;
  });

  return (
    <section>
      <div className="filters" role="group" aria-label="Filter tasks">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            className={filter === f.value ? "active" : ""}
            aria-pressed={filter === f.value}
            onClick={() => dispatch(setFilter(f.value))}
          >
            {f.label}
          </button>
        ))}
      </div>

      {visibleTasks.length === 0 ? (
        <p className="empty">No tasks here. Add one above.</p>
      ) : (
        <ul className="task-list">
          {visibleTasks.map((task) => (
            <Task key={task.id} task={task} />
          ))}
        </ul>
      )}
    </section>
  );
}
