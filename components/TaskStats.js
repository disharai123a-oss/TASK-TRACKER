export default function TaskStats({ tasks }) {
  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = tasks.filter((task) => !task.completed).length;

  return (
    <section className="stats-grid" aria-label="Task statistics">
      <div className="stat-card">
        <span className="stat-label">Total Tasks</span>
        <strong>{tasks.length}</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Completed</span>
        <strong>{completedTasks}</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Pending</span>
        <strong>{pendingTasks}</strong>
      </div>
    </section>
  );
}
