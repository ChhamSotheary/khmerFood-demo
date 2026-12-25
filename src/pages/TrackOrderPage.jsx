import { useState } from 'react'
import {
  Search,
  PackageSearch,
  Truck,
  ChefHat,
  Store,
  Bike,
  Check,
  Circle,
  Clock,
  MapPin,
  Phone,
  Mail,
  CreditCard,
} from 'lucide-react'
import '../styles/track.css'

const SAMPLE_ORDER = {
  id: 'KHB-261225-0001',
  date: 'December 25, 2026 · 6:42 PM',
  statusIndex: 3,
  address: '123 Street 240, Phnom Penh, Cambodia',
  driver: 'Sokha D.',
  eta: 'Today, 7:45 PM',
  etaDescription: 'Arriving in about 12–18 minutes',
  payment: 'Card •••• 4242',
  items: [
    { name: 'Beef Lok Lak', quantity: 2, price: 6.5 },
    { name: 'Iced Khmer Coffee', quantity: 2, price: 2.5 },
    { name: 'Mango Sticky Rice', quantity: 1, price: 3.5 },
  ],
}

const STATUSES = [
  {
    label: 'Order Received',
    description: 'We received your order and started processing it.',
  },
  {
    label: 'Preparing Your Food',
    description: 'Our kitchen is preparing your dishes with care.',
  },
  {
    label: 'Ready for Delivery',
    description: 'Your order is packed and ready for the driver.',
  },
  {
    label: 'Out for Delivery',
    description: 'Your order is on the way with our delivery partner.',
  },
  {
    label: 'Delivered',
    description: 'Enjoy your meal! Thank you for choosing KhmerBite.',
  },
]

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState('')
  const [error, setError] = useState('')
  const [trackedOrder, setTrackedOrder] = useState(null)

  const handleTrack = (event) => {
    event.preventDefault()
    if (!orderId.trim()) {
      setError('Please enter a valid Order ID.')
      setTrackedOrder(null)
      return
    }
    setError('')
    setTrackedOrder(SAMPLE_ORDER)
  }

  const useSampleOrder = () => {
    setOrderId(SAMPLE_ORDER.id)
    setError('')
    setTrackedOrder(SAMPLE_ORDER)
  }

  const reset = () => {
    setTrackedOrder(null)
    setError('')
    setOrderId('')
  }

  const itemsSubtotal = trackedOrder
    ? trackedOrder.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      )
    : 0
  const deliveryFee = 1.5
  const currentStatus = trackedOrder
    ? STATUSES[trackedOrder.statusIndex]
    : null

  return (
    <main className="track-page">
      <section className="track-hero">
        <span className="track-badge">Order Tracking</span>
        <h1>Track Your Order</h1>
        <p>
          Stay updated on your order and follow its progress from preparation to
          delivery.
        </p>
        <form className="track-search-card" onSubmit={handleTrack} role="search">
          <Search width="20" height="20" aria-hidden="true" />
          <input
            type="text"
            placeholder="Enter your Order ID... e.g. KHB-261225-0001"
            value={orderId}
            onChange={(event) => setOrderId(event.target.value)}
            aria-label="Order ID"
            autoComplete="off"
          />
          <button type="submit">Track Order</button>
        </form>
        {error && (
          <p className="track-error" role="alert">
            {error}
          </p>
        )}
        <p className="track-demo-note">
          Frontend demonstration — sample data. Real-time tracking is not connected.
        </p>
      </section>

      {!trackedOrder && !error && (
        <section className="track-preview">
          <div className="track-preview-card">
            <span className="track-preview-icon">
              <PackageSearch width="40" height="40" aria-hidden="true" />
            </span>
            <h2>Ready to Track Your Order?</h2>
            <p>
              Enter your order ID above to see the latest available updates, or
              load the sample order to explore the tracking experience.
            </p>
            <button type="button" className="btn btn-primary" onClick={useSampleOrder}>
              Use Sample Order
            </button>
          </div>
          <div className="track-preview-steps">
            <div className="track-preview-step">
              <span className="track-preview-number">1</span>
              <div>
                <h3>Order Received</h3>
                <p>Confirm your order and payment details.</p>
              </div>
            </div>
            <div className="track-preview-step">
              <span className="track-preview-number">2</span>
              <div>
                <h3>Food Is Prepared</h3>
                <p>Watch your meal move through the kitchen.</p>
              </div>
            </div>
            <div className="track-preview-step">
              <span className="track-preview-number">3</span>
              <div>
                <h3>On Its Way</h3>
                <p>Follow your order until it is delivered.</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {error && !trackedOrder && (
        <section className="track-notfound" role="status">
          <PackageSearch width="40" height="40" aria-hidden="true" />
          <h2>Order Not Found</h2>
          <p>
            We could not find an order with that ID. Please check your order ID
            and try again, or use the sample order.
          </p>
          <div className="track-notfound-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={useSampleOrder}
            >
              Use Sample Order
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setError('')
                setOrderId('')
              }}
            >
              Try Again
            </button>
          </div>
        </section>
      )}

      {trackedOrder && currentStatus && (
        <section className="track-result">
          <div className="track-order-card">
            <header className="track-order-header">
              <div>
                <span className="track-eyebrow">Order Details</span>
                <h2>{trackedOrder.id}</h2>
                <p>{trackedOrder.date}</p>
              </div>
              <div className="track-order-actions">
                <span className="track-status-badge">
                  <span className="track-status-dot" aria-hidden="true" />
                  {currentStatus.label}
                </span>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={reset}
                >
                  Track Another
                </button>
              </div>
            </header>

            <div className="track-demo-banner" role="note">
              <Truck width="18" height="18" aria-hidden="true" />
              <span>
                Demo mode: this is a frontend sample with simulated data, not a
                live order.
              </span>
            </div>

            <div className="track-layout">
              <div className="track-main">
                <div className="track-progress-card">
                  <div className="track-progress-top">
                    <span>Your order status</span>
                    <span>Step {trackedOrder.statusIndex + 1} of {STATUSES.length}</span>
                  </div>
                  <div
                    className="track-progress-track"
                    role="progressbar"
                    aria-label="Order progress"
                    aria-valuemin={1}
                    aria-valuemax={STATUSES.length}
                    aria-valuenow={trackedOrder.statusIndex + 1}
                  >
                    <span
                      style={{
                        width: `${((trackedOrder.statusIndex + 1) / STATUSES.length) * 100}%`,
                      }}
                    />
                  </div>

                  <div className="track-timeline">
                    {STATUSES.map((status, index) => {
                      const isCompleted = index < trackedOrder.statusIndex
                      const isActive = index === trackedOrder.statusIndex
                      return (
                        <div
                          key={status.label}
                          className={`timeline-step ${
                            isCompleted ? 'completed' : ''
                          } ${isActive ? 'active' : ''}`}
                        >
                          <div className="timeline-marker" aria-hidden="true">
                            {isCompleted ? (
                              <Check width="16" height="16" />
                            ) : (
                              <Circle width="16" height="16" />
                            )}
                          </div>
                          <div className="timeline-content">
                            <h4>{status.label}</h4>
                            <p>{status.description}</p>
                            {isActive ? (
                              <span className="timeline-active">Current status</span>
                            ) : null}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="track-items-card">
                  <div className="track-card-heading">
                    <h3>Items</h3>
                    <span>{trackedOrder.items.length} line items</span>
                  </div>
                  <ul className="track-items-list">
                    {trackedOrder.items.map((item) => (
                      <li key={item.name}>
                        <div>
                          <strong>{item.name}</strong>
                          <span>
                            Qty {item.quantity} · ${item.price.toFixed(2)} each
                          </span>
                        </div>
                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="track-items-summary">
                    <div>
                      <span>Items subtotal</span>
                      <span>${itemsSubtotal.toFixed(2)}</span>
                    </div>
                    <div>
                      <span>Delivery fee</span>
                      <span>${deliveryFee.toFixed(2)}</span>
                    </div>
                    <div className="total">
                      <span>Total</span>
                      <span>${(itemsSubtotal + deliveryFee).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <aside className="track-side">
                <div className="track-info-card">
                  <div className="track-card-heading">
                    <h3>Delivery Info</h3>
                    <MapPin width="20" height="20" aria-hidden="true" />
                  </div>
                  <div className="track-info-row">
                    <MapPin width="18" height="18" aria-hidden="true" />
                    <span>{trackedOrder.address}</span>
                  </div>
                  <div className="track-info-row">
                    <Clock width="18" height="18" aria-hidden="true" />
                    <span>Estimated delivery: {trackedOrder.eta}</span>
                  </div>
                  <div className="track-info-row">
                    <Bike width="18" height="18" aria-hidden="true" />
                    <span>Driver: {trackedOrder.driver}</span>
                  </div>
                  <div className="track-info-row">
                    <CreditCard width="18" height="18" aria-hidden="true" />
                    <span>Payment: {trackedOrder.payment}</span>
                  </div>
                </div>

                <div className="track-info-card track-eta-card">
                  <div className="track-card-heading">
                    <h3>Estimated Delivery</h3>
                    <Truck width="20" height="20" aria-hidden="true" />
                  </div>
                  <p className="track-eta">{trackedOrder.eta}</p>
                  <p className="track-eta-description">
                    {trackedOrder.etaDescription}
                  </p>
                  <div className="track-eta-meta">
                    <span><Store width="16" height="16" aria-hidden="true" /> Kitchen</span>
                    <span><ChefHat width="16" height="16" aria-hidden="true" /> Preparing</span>
                    <span><Bike width="16" height="16" aria-hidden="true" /> On the way</span>
                  </div>
                </div>

                <div className="track-support">
                  <h3>Need help with your order?</h3>
                  <p>
                    Contact our support team and we will be happy to assist with
                    your order.
                  </p>
                  <div className="track-support-actions">
                    <a
                      className="btn btn-secondary"
                      href="tel:+85512345678"
                    >
                      <Phone width="18" height="18" aria-hidden="true" />
                      Call Support
                    </a>
                    <a
                      className="btn btn-ghost"
                      href="mailto:support@khmerbite.com"
                    >
                      <Mail width="18" height="18" aria-hidden="true" />
                      Email Support
                    </a>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      )}

      <section className="track-help">
        <div className="track-help-icon">
          <PackageSearch width="28" height="28" aria-hidden="true" />
        </div>
        <div>
          <h3>Need help with your order?</h3>
          <p>
            If you have questions about your order, please contact us and we will
            be happy to help.
          </p>
        </div>
        <div className="track-help-actions">
          <a className="btn btn-secondary" href="tel:+85512345678">
            <Phone width="18" height="18" aria-hidden="true" />
            Call Support
          </a>
          <a className="btn btn-ghost" href="mailto:support@khmerbite.com">
            <Mail width="18" height="18" aria-hidden="true" />
            Email Support
          </a>
        </div>
      </section>
    </main>
  )
}