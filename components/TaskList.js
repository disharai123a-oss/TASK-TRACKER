import TaskCard from "./TaskCard";

export default function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  if (tasks.length === 0) {
    return (
      <section className="empty-state">
        <div className="empty-icon">✓</div>
        <h2>No tasks found</h2>
        <p>Add your first task or choose another filter.</p>
      </section>
    );
  }

  return (
    <section className="task-list" aria-label="Task list">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggle={onToggleTask}
          onDelete={onDeleteTask}
        />
      ))}
    </section>
  );
}
