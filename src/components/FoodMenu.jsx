import { useMemo } from 'react'
import CategoryFilter from './CategoryFilter'
import FoodCard from './FoodCard'
import '../styles/menu.css'

export default function FoodMenu({
  foods,
  categories,
  sortOptions,
  activeCategory,
  activeSort,
  favorites,
  onCategoryChange,
  onSortChange,
  onSearch,
  onAddToCart,
  onToggleFavorite,
  onOpenDetail,
}) {
  const filteredFoods = useMemo(() => {
    let result = [...foods]

    if (activeCategory !== 'All') {
      result = result.filter((food) => food.category === activeCategory)
    }

    if (onSearch) {
      const searchTerm = onSearch.trim().toLowerCase()
      if (searchTerm) {
        result = result.filter(
          (food) =>
            food.name.toLowerCase().includes(searchTerm) ||
            food.description.toLowerCase().includes(searchTerm) ||
            food.category.toLowerCase().includes(searchTerm)
        )
      }
    }

    switch (activeSort) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price)
        break
      case 'top-rated':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'popular':
      default:
        result.sort((a, b) => {
          if (a.isPopular && !b.isPopular) return -1
          if (!a.isPopular && b.isPopular) return 1
          return b.rating - a.rating
        })
        break
    }

    return result
  }, [foods, activeCategory, activeSort, onSearch])

  return (
    <section id="menu" className="menu section" aria-labelledby="menu-title">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">The Menu</span>
          <h2 id="menu-title" className="section-title">
            Explore Our Menu
          </h2>
          <p className="section-subtitle">
            Fresh ingredients. Authentic recipes. Made with love.
          </p>
        </div>

        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={onCategoryChange}
          sortOptions={sortOptions}
          activeSort={activeSort}
          onSortChange={onSortChange}
        />

        <div className="menu-results" role="status" aria-live="polite">
          <span>
            {filteredFoods.length}{' '}
            {filteredFoods.length === 1 ? 'dish' : 'dishes'} found
          </span>
          {activeCategory !== 'All' || onSearch ? (
            <button
              type="button"
              className="menu-reset"
              onClick={() => {
                onCategoryChange('All')
                onSortChange('popular')
              }}
            >
              Clear filters
            </button>
          ) : null}
        </div>

        <div className="menu-grid" role="list" aria-label="Food items">
          {filteredFoods.length > 0 ? (
            filteredFoods.map((food) => (
              <FoodCard
                key={food.id}
                food={food}
                isFavorite={favorites.includes(food.id)}
                onAddToCart={onAddToCart}
                onToggleFavorite={onToggleFavorite}
                onOpenDetail={onOpenDetail}
              />
            ))
          ) : (
            <div className="menu-empty" role="status">
              <svg
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
              <h3>No dishes found</h3>
              <p>Try adjusting your search or filter</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}