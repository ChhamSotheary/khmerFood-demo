import { useEffect, useRef, useState } from 'react'
import { X, Star, Minus, Plus, Loader2, ShoppingBag } from 'lucide-react'
import '../styles/modal.css'

const SPICE_LEVELS = ['Mild', 'Medium', 'Spicy']

export default function DishModal({ isOpen, onClose, food, onAddToCart, onToast }) {
  const modalRef = useRef(null)
  const previousActiveElement = useRef(null)
  const [selectedSpice, setSelectedSpice] = useState('Medium')
  const [quantity, setQuantity] = useState(1)
  const [instructions, setInstructions] = useState('')
  const [isAdding, setIsAdding] = useState(false)

  useEffect(() => {
    if (isOpen && food) {
      previousActiveElement.current = document.activeElement
      setSelectedSpice(
        SPICE_LEVELS.includes(food.spiceLevel) ? food.spiceLevel : 'Medium'
      )
      setQuantity(1)
      setInstructions('')
      setIsAdding(false)
      document.body.style.overflow = 'hidden'
      requestAnimationFrame(() => modalRef.current?.focus())
    } else {
      document.body.style.overflow = ''
      previousActiveElement.current?.focus?.()
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen, food?.id])

  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab') return

      const focusableElements = modalRef.current?.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
      if (!focusableElements || focusableElements.length === 0) return

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen || !food) return null

  const handleAddToOrder = async () => {
    setIsAdding(true)
    await new Promise((resolve) => setTimeout(resolve, 400))
    onAddToCart({
      ...food,
      quantity,
      spiceLevel: selectedSpice,
      instructions,
    })
    onToast('success', `${food.name} added to your order!`)
    onClose()
    setIsAdding(false)
  }

  const handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <div
      className="modal-overlay open"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
    >
      <div ref={modalRef} className="modal" tabIndex={-1}>
        <div className="modal-image-wrapper">
          <img
            src={food.image}
            alt={`${food.name} - ${food.description}`}
            className="modal-image"
          />
          <span className="modal-image-badge">{food.category}</span>
          <button
            className="modal-close"
            onClick={onClose}
            aria-label="Close dish details"
          >
            <X width="24" height="24" aria-hidden="true" />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-header">
            <h2 id="modal-title" className="modal-title">
              {food.name}
            </h2>
            <div className="modal-rating">
              <span className="stars" aria-hidden="true">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star key={index} width="18" height="18" />
                ))}
              </span>
              <span>{food.rating}</span>
              <span className="count">(128 reviews)</span>
            </div>
          </div>

          <p id="modal-description" className="modal-description">
            {food.description}
          </p>

          <div className="modal-price-row">
            <div className="modal-price">${food.price.toFixed(2)}</div>
            <span className="modal-spice">{selectedSpice} spice</span>
          </div>

          <div className="modal-section">
            <h3 className="modal-section-title">Ingredients</h3>
            <div className="ingredient-tags" role="list" aria-label="Ingredients">
              {food.ingredients.map((ingredient) => (
                <span key={ingredient} className="ingredient-tag" role="listitem">
                  {ingredient}
                </span>
              ))}
            </div>
          </div>

          <div className="modal-section">
            <h3 className="modal-section-title">Spice Level</h3>
            <div className="spice-options" role="radiogroup" aria-label="Spice level">
              {SPICE_LEVELS.map((level) => (
                <button
                  key={level}
                  type="button"
                  className={`spice-btn ${selectedSpice === level ? 'active' : ''}`}
                  role="radio"
                  aria-checked={selectedSpice === level}
                  onClick={() => setSelectedSpice(level)}
                >
                  <span className="spice-dot" aria-hidden="true" />
                  {level}
                </button>
              ))}
            </div>
          </div>

          <div className="modal-section">
            <h3 className="modal-section-title">Special Instructions</h3>
            <textarea
              className="modal-textarea"
              placeholder="Any special requests? (e.g., no onions, extra spicy, allergy info)"
              value={instructions}
              onChange={(event) => setInstructions(event.target.value)}
              rows={3}
              aria-label="Special instructions"
            />
          </div>

          <div className="modal-section modal-quantity-section">
            <h3 className="modal-section-title">Quantity</h3>
            <div className="quantity-selector" role="group" aria-label="Quantity selector">
              <button
                type="button"
                className="quantity-btn"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
              >
                <Minus width="20" height="20" aria-hidden="true" />
              </button>
              <span className="quantity-value" aria-live="polite">
                {quantity}
              </span>
              <button
                type="button"
                className="quantity-btn"
                onClick={() => setQuantity(quantity + 1)}
                aria-label="Increase quantity"
              >
                <Plus width="20" height="20" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <footer className="modal-footer">
          <div className="modal-total">
            <span>Total</span>
            <strong>${(food.price * quantity).toFixed(2)}</strong>
          </div>
          <button type="button" className="btn btn-secondary modal-cancel" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="modal-add-btn"
            onClick={handleAddToOrder}
            disabled={isAdding}
          >
            {isAdding ? (
              <>
                <Loader2 width="20" height="20" className="spin" aria-hidden="true" />
                Adding...
              </>
            ) : (
              <>
                <ShoppingBag width="20" height="20" aria-hidden="true" />
                Add to Order
              </>
            )}
          </button>
        </footer>
      </div>
    </div>
  )
}