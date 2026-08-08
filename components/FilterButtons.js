const filters = ["All", "Pending", "Completed"];

export default function FilterButtons({ selectedFilter, onFilterChange }) {
  return (
    <section className="filter-section" aria-label="Filter tasks">
      <div className="section-heading compact-heading">
        <div>
          <p className="eyebrow">VIEW</p>
          <h2>Tasks</h2>
        </div>
      </div>

      <div className="filter-buttons">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`filter-button ${
              selectedFilter === filter ? "active" : ""
            }`}
            onClick={() => onFilterChange(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
    </section>
  );
}
