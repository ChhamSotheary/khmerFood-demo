import { Star, Truck, Leaf, Search } from 'lucide-react'
import '../styles/hero.css'

export default function Hero({ onSearch, onOrderNow, onExploreMenu }) {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="hero-glow hero-glow-one" aria-hidden="true" />
      <div className="hero-glow hero-glow-two" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-content">
          <span className="hero-label">Good food, good mood</span>
          <h1 id="hero-title" className="hero-title">
            Authentic Flavors,
            <br />
            <span className="highlight">Delivered Fast.</span>
          </h1>
          <p className="hero-subtitle">
            Discover the best local flavors and freshly prepared meals, delivered
            straight to your door.
          </p>
          <div className="hero-search" role="search">
            <Search
              className="hero-search-icon"
              width="22"
              height="22"
              aria-hidden="true"
            />
            <input
              type="search"
              className="hero-search-input"
              placeholder="Search dishes, noodles, drinks..."
              onChange={(event) => onSearch?.(event.target.value)}
              aria-label="Search dishes"
            />
          </div>
          <div className="hero-buttons">
            <button
              className="btn btn-primary"
              onClick={onOrderNow}
              aria-label="Order now"
            >
              Order Now
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <button
              className="btn btn-secondary"
              onClick={onExploreMenu}
              aria-label="Explore menu"
            >
              Explore Menu
            </button>
          </div>
          <div className="hero-trust" role="list" aria-label="Trust indicators">
            <div className="trust-item" role="listitem">
              <Star className="star" width="20" height="20" aria-hidden="true" />
              <span>
                <span className="trust-value">4.9/5</span> Customer Rating
              </span>
            </div>
            <div className="trust-item" role="listitem">
              <Truck className="star" width="20" height="20" aria-hidden="true" />
              <span>
                <span className="trust-value">20–30 min</span> Delivery
              </span>
            </div>
            <div className="trust-item" role="listitem">
              <Leaf className="star" width="20" height="20" aria-hidden="true" />
              <span>
                <span className="trust-value">Fresh</span> Prepared Daily
              </span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-shell">
            <div className="hero-image-wrapper">
              <img
                src={`${import.meta.env.BASE_URL}images/foods/beef-lok-lak.jpg`}
                alt="Beef Lok Lak, a Cambodian stir-fried beef dish served with rice and a fried egg"
                className="hero-image"
              />
              <span className="hero-photo-tag">Chef's Pick</span>
            </div>
            <div className="floating-card">
              <div className="floating-card-top">
                <div>
                  <div className="floating-card-title">Beef Lok Lak</div>
                  <div className="floating-card-meta">
                    <span className="floating-card-price">$6.50</span>
                    <div className="rating">
                      <Star
                        className="star"
                        width="16"
                        height="16"
                        aria-hidden="true"
                      />
                      <span>4.9</span>
                    </div>
                  </div>
                </div>
                <span className="floating-card-badge">Popular</span>
              </div>
              <div className="floating-card-foot">
                <Leaf width="16" height="16" aria-hidden="true" />
                Freshly prepared · 25 min
              </div>
            </div>
            <div className="delivery-badge">
              <Truck width="18" height="18" aria-hidden="true" />
              20–30 min delivery
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}