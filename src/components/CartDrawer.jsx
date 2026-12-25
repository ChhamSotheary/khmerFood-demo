import { useEffect, useRef } from 'react'
import { X, Plus, Minus, Trash2, CreditCard, ShoppingBag } from 'lucide-react'
import '../styles/cart.css'

const DELIVERY_FEE = 1.5

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}) {
  const closeButtonRef = useRef(null)
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )
  const total = subtotal + DELIVERY_FEE
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  useEffect(() => {
    if (!isOpen) return undefined

    closeButtonRef.current?.focus()
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  const handleQuantityChange = (itemId, delta) => {
    const item = cartItems.find((entry) => entry.id === itemId)
    if (!item) return
    const newQuantity = item.quantity + delta
    if (newQuantity >= 1) {
      onUpdateQuantity(itemId, newQuantity)
    }
  }

  return (
    <>
      <div
        className={`cart-overlay ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden={!isOpen}
      />
      <aside
        className={`cart-drawer ${isOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        aria-hidden={!isOpen}
      >
        <header className="cart-header">
          <div>
            <h2 className="cart-title">Your Cart</h2>
            <p className="cart-subtitle">
              {itemCount} {itemCount === 1 ? 'item' : 'items'} ready to cook
            </p>
          </div>
          <button
            ref={closeButtonRef}
            className="cart-close"
            onClick={onClose}
            aria-label="Close cart"
          >
            <X width="24" height="24" aria-hidden="true" />
          </button>
        </header>

        <div className="cart-content">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <span className="cart-empty-icon">
                <ShoppingBag width="36" height="36" aria-hidden="true" />
              </span>
              <h3>Your cart is empty</h3>
              <p>Add some delicious dishes to get started</p>
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Browse the Menu
              </button>
            </div>
          ) : (
            <div className="cart-items" role="list" aria-label="Cart items">
              {cartItems.map((item) => (
                <article key={item.id} className="cart-item" role="listitem">
                  <img
                    src={item.image}
                    alt=""
                    className="cart-item-image"
                    loading="lazy"
                    aria-hidden="true"
                  />
                  <div className="cart-item-details">
                    <div className="cart-item-top">
                      <div>
                        <h4 className="cart-item-name">{item.name}</h4>
                        <p className="cart-item-price">${item.price.toFixed(2)} each</p>
                        {item.spiceLevel ? (
                          <span className="cart-item-spice">{item.spiceLevel} spice</span>
                        ) : null}
                        {item.instructions ? (
                          <p className="cart-item-note">“{item.instructions}”</p>
                        ) : null}
                      </div>
                      <span className="cart-item-total">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                    <div className="cart-item-controls">
                      <button
                        className="quantity-btn"
                        onClick={() => handleQuantityChange(item.id, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        disabled={item.quantity <= 1}
                      >
                        <Minus width="16" height="16" aria-hidden="true" />
                      </button>
                      <span className="quantity-value" aria-live="polite">
                        {item.quantity}
                      </span>
                      <button
                        className="quantity-btn"
                        onClick={() => handleQuantityChange(item.id, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        <Plus width="16" height="16" aria-hidden="true" />
                      </button>
                      <button
                        className="cart-item-remove"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name} from cart`}
                      >
                        <Trash2 width="18" height="18" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <footer className="cart-footer">
            <div className="cart-summary">
              <div className="cart-summary-row">
                <span>Subtotal</span>
                <span className="cart-summary-value">${subtotal.toFixed(2)}</span>
              </div>
              <div className="cart-summary-row">
                <span>Delivery Fee</span>
                <span className="cart-summary-value">${DELIVERY_FEE.toFixed(2)}</span>
              </div>
              <div className="cart-summary-row total">
                <span>Total</span>
                <span className="cart-summary-value">${total.toFixed(2)}</span>
              </div>
            </div>
            <button
              className="cart-checkout-btn"
              onClick={onCheckout}
              disabled={cartItems.length === 0}
            >
              <CreditCard width="20" height="20" aria-hidden="true" />
              Proceed to Checkout
            </button>
            <p className="cart-footer-note">
              Prices in USD. Delivery fee applied at checkout.
            </p>
          </footer>
        )}
      </aside>
    </>
  )
}