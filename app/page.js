"use client";

import { useEffect, useState } from "react";
import Header from "../components/Header";
import TaskStats from "../components/TaskStats";
import TaskForm from "../components/TaskForm";
import FilterButtons from "../components/FilterButtons";
import TaskList from "../components/TaskList";
import Footer from "../components/Footer";

const initialTasks = [
  {
    id: 1,
    title: "Learn Next.js Components",
    description: "Complete the assignment on components and state.",
    completed: false,
    priority: "High",
  },
  {
    id: 2,
    title: "Explore Open Source Repositories",
    description: "Find three interesting repositories related to your domain.",
    completed: true,
    priority: "Medium",
  },
];

export default function Home() {
  const [tasks, setTasks] = useState(initialTasks);
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [isLoaded, setIsLoaded] = useState(false);

  // localStorage is only available in the browser, so load it after the page mounts.
  useEffect(() => {
    const savedTasks = localStorage.getItem("task-tracker-tasks");

    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (error) {
        console.error("Could not load saved tasks.", error);
      }
    }

    setIsLoaded(true);
  }, []);

  // Save changes only after the initial localStorage load has finished.
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("task-tracker-tasks", JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  const addTask = (newTask) => {
    setTasks((currentTasks) => [...currentTasks, newTask]);
  };

  const toggleTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId)
    );
  };

  const filteredTasks = tasks.filter((task) => {
    if (selectedFilter === "Pending") return !task.completed;
    if (selectedFilter === "Completed") return task.completed;
    return true;
  });

  return (
    <main className="page-container">
      <div className="app-shell">
        <Header />

        <TaskStats tasks={tasks} />

        <section className="controls-section" aria-label="Task controls">
          <FilterButtons
            selectedFilter={selectedFilter}
            onFilterChange={setSelectedFilter}
          />
          <TaskForm onAddTask={addTask} />
        </section>

        <TaskList
          tasks={filteredTasks}
          onToggleTask={toggleTask}
          onDeleteTask={deleteTask}
        />

        <Footer />
      </div>
    </main>
  );
}
