import { createSlice, nanoid } from "@reduxjs/toolkit";

// Each task: { id, description, isDone }
const initialState = {
  tasks: [
    { id: nanoid(), description: "Learn Redux", isDone: false },
    { id: nanoid(), description: "Build the ToDo app", isDone: false },
  ],
  filter: "all", // "all" | "done" | "notDone"
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.tasks.push({
        id: nanoid(),
        description: action.payload,
        isDone: false,
      });
    },
    editTask: (state, action) => {
      const { id, description } = action.payload;
      const task = state.tasks.find((t) => t.id === id);
      if (task) task.description = description;
    },
    toggleTask: (state, action) => {
      const task = state.tasks.find((t) => t.id === action.payload);
      if (task) task.isDone = !task.isDone;
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload);
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { addTask, editTask, toggleTask, deleteTask, setFilter } =
  tasksSlice.actions;
export default tasksSlice.reducer;
