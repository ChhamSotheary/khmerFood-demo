import { useState } from 'react'
import { Heart, Clock, Star } from 'lucide-react'
import '../styles/food-card.css'

export default function FoodCard({ food, onAddToCart, onToggleFavorite, onOpenDetail, isFavorite }) {
  const [isAdded, setIsAdded] = useState(false)

  const handleAddToCart = (e) => {
    e.stopPropagation()
    onAddToCart(food)
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 1500)
  }

  const handleFavorite = (e) => {
    e.stopPropagation()
    onToggleFavorite(food.id)
  }

  const handleClick = () => {
    onOpenDetail(food)
  }

  return (
    <article
      className={`food-card ${isAdded ? 'added' : ''}`}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleClick()
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${food.name}`}
    >
      <div className="food-card-image-wrapper">
        <img
          src={food.image}
          alt={`${food.name} - ${food.description}`}
          className="food-card-image"
          loading="lazy"
        />
        <div className="food-card-badges">
          <span className="prep-time-badge">
            <Clock width="12" height="12" aria-hidden="true" />
            {food.prepTime}
          </span>
        </div>
        <button
          className={`food-card-favorite ${isFavorite ? 'active' : ''}`}
          onClick={handleFavorite}
          aria-label={isFavorite ? `Remove ${food.name} from favorites` : `Add ${food.name} to favorites`}
          aria-pressed={isFavorite}
        >
          <Heart width="18" height="18" aria-hidden="true" />
        </button>
      </div>
      <div className="food-card-content">
        <h3 className="food-card-name">{food.name}</h3>
        <p className="food-card-description">{food.description}</p>
        <div className="food-card-footer">
          <div className="food-card-rating">
            <Star className="star" width="16" height="16" aria-hidden="true" />
            <span>{food.rating}</span>
          </div>
          <span className="food-card-price">${food.price.toFixed(2)}</span>
        </div>
        <button
          className="food-card-add-btn"
          onClick={handleAddToCart}
          aria-label={`Add ${food.name} to cart for $${food.price.toFixed(2)}`}
        >
          {isAdded ? 'Added!' : 'Add to Cart'}
        </button>
      </div>
    </article>
  )
}
