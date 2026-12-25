import '../styles/menu.css'

export default function CategoryFilter({ categories, activeCategory, onCategoryChange, sortOptions, activeSort, onSortChange }) {
  return (
    <div className="menu-controls" role="group" aria-label="Menu filters">
      <div className="category-filter" role="radiogroup" aria-label="Food categories">
        {categories.map((category) => (
          <button
            key={category}
            className={`category-btn ${activeCategory === category ? 'active' : ''}`}
            role="radio"
            aria-checked={activeCategory === category}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="sort-wrapper">
        <label htmlFor="sort-select" className="visually-hidden">Sort by</label>
        <select
          id="sort-select"
          className="sort-select"
          value={activeSort}
          onChange={(e) => onSortChange(e.target.value)}
          aria-label="Sort dishes"
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
