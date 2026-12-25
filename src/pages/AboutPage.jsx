import {
  Utensils,
  Leaf,
  ShoppingBag,
  Truck,
  Target,
  Eye,
  HeartHandshake,
  Clock,
  ArrowRight,
  Check,
} from 'lucide-react'
import '../styles/about.css'

export default function AboutPage({ onNavigate }) {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const freshFeatures = [
    {
      icon: <Leaf width={24} height={24} aria-hidden="true" />,
      title: 'Fresh Ingredients',
      description:
        'Seasonal produce, quality proteins, and aromatics sourced with care and prepared the same day.',
    },
    {
      icon: <HeartHandshake width={24} height={24} aria-hidden="true" />,
      title: 'Quality Checks',
      description:
        'Every dish is reviewed before it leaves the kitchen so flavor, texture, and presentation stay consistent.',
    },
    {
      icon: <Clock width={24} height={24} aria-hidden="true" />,
      title: 'Made to Order',
      description:
        'Meals are prepared after you order, keeping your food hot, fresh, and ready to enjoy.',
    },
    {
      icon: <Truck width={24} height={24} aria-hidden="true" />,
      title: 'Careful Delivery',
      description:
        'Sealed containers and reliable routing help your meal arrive at its best, within 20–30 minutes.',
    },
  ]

  const whyChoose = [
    {
      icon: <Utensils width={24} height={24} aria-hidden="true" />,
      title: 'Authentic Khmer Food',
      description:
        'Discover traditional flavors and beloved Cambodian dishes, cooked with local recipes.',
    },
    {
      icon: <Leaf width={24} height={24} aria-hidden="true" />,
      title: 'Freshly Prepared',
      description:
        'Enjoy meals prepared with attention to freshness, quality, and balanced seasoning.',
    },
    {
      icon: <ShoppingBag width={24} height={24} aria-hidden="true" />,
      title: 'Easy Ordering',
      description:
        'Browse dishes, customize your meal, and check out through a simple, guided experience.',
    },
    {
      icon: <Truck width={24} height={24} aria-hidden="true" />,
      title: 'Convenient Delivery',
      description:
        'Receive your favorite meals at your door with clear tracking and timely updates.',
    },
  ]

  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero-text">
          <span className="about-badge">About KhmerBite</span>
          <h1>Bringing Authentic Khmer Flavors to Your Doorstep.</h1>
          <p>
            KhmerBite makes it easier to enjoy delicious local flavors and freshly
            prepared meals. We connect food lovers with authentic dishes through a
            convenient and enjoyable ordering experience.
          </p>
          <div className="about-hero-actions">
            <button
              type="button"
              className="about-btn primary"
              onClick={() => onNavigate?.('menu', 'menu')}
            >
              Explore Our Menu
              <ArrowRight width="18" height="18" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="about-btn ghost"
              onClick={() => scrollTo('about-story')}
            >
              Discover Our Story
            </button>
          </div>
          <div className="about-hero-stats">
            <div>
              <strong>12</strong>
              <span>Signature dishes</span>
            </div>
            <div>
              <strong>4.9</strong>
              <span>Average rating</span>
            </div>
            <div>
              <strong>20–30</strong>
              <span>Minute delivery</span>
            </div>
          </div>
        </div>
        <div className="about-hero-media">
          <img
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=900&q=80"
            alt="A spread of colorful Cambodian dishes"
          />
          <div className="about-float-card">
            <span className="about-float-icon">
              <Utensils width="22" height="22" aria-hidden="true" />
            </span>
            <div>
              <strong>Authentic recipes</strong>
              <span>Family-approved Khmer flavors</span>
            </div>
          </div>
        </div>
      </section>

      <section id="about-story" className="about-story">
        <div className="about-story-media">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=80"
            alt="Freshly prepared food being served at a restaurant"
          />
          <span className="about-story-badge">Our Story</span>
        </div>
        <div className="about-story-text">
          <span className="about-badge">Our Story</span>
          <h2>More Than Just Food, It's an Experience.</h2>
          <p>
            KhmerBite was created to make enjoying delicious food simple,
            convenient, and accessible. We believe that great food brings people
            together, and every meal deserves care and attention.
          </p>
          <p>
            From the first stir-fry to the final delivery bag, our kitchen and
            delivery teams work as one to protect the qualities that make Khmer
            food special: bold aromatics, balanced spice, and honest flavor.
          </p>
          <ul className="about-checklist">
            <li>
              <Check width="18" height="18" aria-hidden="true" />
              Traditional recipes, reimagined for delivery
            </li>
            <li>
              <Check width="18" height="18" aria-hidden="true" />
              Fresh ingredients and careful preparation
            </li>
            <li>
              <Check width="18" height="18" aria-hidden="true" />
              Clear pricing and reliable local delivery
            </li>
          </ul>
        </div>
      </section>

      <section className="about-mv">
        <div className="mv-card">
          <div className="mv-icon">
            <Target width="24" height="24" aria-hidden="true" />
          </div>
          <h3>Our Mission</h3>
          <p>
            To make ordering delicious meals convenient while delivering a quality
            food experience that customers can trust.
          </p>
        </div>
        <div className="mv-card">
          <div className="mv-icon">
            <Eye width="24" height="24" aria-hidden="true" />
          </div>
          <h3>Our Vision</h3>
          <p>
            To become a convenient destination for discovering and enjoying
            authentic Cambodian food, one memorable meal at a time.
          </p>
        </div>
      </section>

      <section className="about-fresh">
        <div className="section-heading">
          <span className="about-badge">Fresh &amp; Quality</span>
          <h2>Why Every Dish Matters</h2>
          <p>
            Great food starts with great ingredients and careful hands. Here is
            what we focus on before anything reaches your table.
          </p>
        </div>
        <div className="fresh-grid">
          {freshFeatures.map((feature) => (
            <div key={feature.title} className="fresh-card">
              <div className="fresh-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about-why">
        <div className="section-heading">
          <span className="about-badge">Why Choose KhmerBite</span>
          <h2>A Better Way to Enjoy Khmer Food</h2>
        </div>
        <div className="why-grid">
          {whyChoose.map((feature) => (
            <div key={feature.title} className="why-card">
              <div className="why-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about-cta">
        <span className="about-badge">Ready When You Are</span>
        <h2>Ready to Discover Your Next Favorite Meal?</h2>
        <p>Explore our menu and find something delicious today.</p>
        <button
          type="button"
          className="about-btn primary"
          onClick={() => onNavigate?.('menu', 'menu')}
        >
          Explore the Menu
          <ArrowRight width="18" height="18" aria-hidden="true" />
        </button>
      </section>
    </main>
  )
}