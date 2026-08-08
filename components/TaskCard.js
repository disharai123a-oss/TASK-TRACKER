export default function TaskCard({ task, onToggle, onDelete }) {
  const priorityClass = task.priority.toLowerCase();

  return (
    <article className={`task-card ${task.completed ? "completed" : ""}`}>
      <div className="task-content">
        <div className="task-topline">
          <span className={`priority-badge ${priorityClass}`}>
            {task.priority}
          </span>
          <span className={`status-badge ${task.completed ? "done" : "pending"}`}>
            {task.completed ? "✓ Completed" : "Pending"}
          </span>
        </div>

        <h3>{task.title}</h3>
        <p>{task.description}</p>
      </div>

      <div className="task-actions">
        <button
          type="button"
          className="secondary-button"
          onClick={() => onToggle(task.id)}
        >
          {task.completed ? "Mark Pending" : "Mark Completed"}
        </button>
        <button
          type="button"
          className="delete-button"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}
