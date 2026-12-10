import React from "react";
import "./App.css";
import { useSelector, useDispatch } from "react-redux";
import AddTask from "./components/addtask";
import ListTask from "./components/tasklist";

export default function App() {
  return (
    <main className="app">
      <h1>My tasks</h1>
      <AddTask />
      <ListTask />
    </main>
  );
}
