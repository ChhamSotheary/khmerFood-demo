import {
  Facebook,
  Instagram,
  MessageSquare,
  Phone,
  Mail,
  MapPin,
  Clock,
} from 'lucide-react'
import Logo from './Logo'
import '../styles/footer.css'

export default function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear()

  const scrollToContact = () => {
    document
      .getElementById('footer-contact')
      ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">
            <Logo size={44} />
            <span className="footer-brand-name">
              Khmer<span>Bite</span>
            </span>
          </div>
          <p className="footer-description">
            Bringing authentic Cambodian flavors and your favorite meals closer
            to you. Freshly prepared, thoughtfully delivered.
          </p>
          <div className="footer-social" role="list" aria-label="Social media links">
            <a
              href="https://facebook.com"
              className="social-link"
              role="listitem"
              aria-label="KhmerBite on Facebook"
              target="_blank"
              rel="noreferrer"
            >
              <Facebook width="20" height="20" aria-hidden="true" />
            </a>
            <a
              href="https://instagram.com"
              className="social-link"
              role="listitem"
              aria-label="KhmerBite on Instagram"
              target="_blank"
              rel="noreferrer"
            >
              <Instagram width="20" height="20" aria-hidden="true" />
            </a>
            <a
              href="https://t.me"
              className="social-link"
              role="listitem"
              aria-label="KhmerBite on Telegram"
              target="_blank"
              rel="noreferrer"
            >
              <MessageSquare width="20" height="20" aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav className="footer-column" aria-labelledby="footer-links-title">
          <h3 id="footer-links-title" className="footer-column-title">
            Quick Links
          </h3>
          <ul className="footer-links">
            <li>
              <button
                type="button"
                className="footer-link"
                onClick={() => onNavigate?.('home', 'hero')}
              >
                Home
              </button>
            </li>
            <li>
              <button
                type="button"
                className="footer-link"
                onClick={() => onNavigate?.('menu', 'menu')}
              >
                Menu
              </button>
            </li>
            <li>
              <button
                type="button"
                className="footer-link"
                onClick={() => onNavigate?.('about')}
              >
                About Us
              </button>
            </li>
            <li>
              <button
                type="button"
                className="footer-link"
                onClick={() => onNavigate?.('track')}
              >
                Track Order
              </button>
            </li>
            <li>
              <button type="button" className="footer-link" onClick={scrollToContact}>
                Contact
              </button>
            </li>
          </ul>
        </nav>

        <div className="footer-column" id="footer-contact" aria-labelledby="footer-contact-title">
          <h3 id="footer-contact-title" className="footer-column-title">
            Contact Us
          </h3>
          <ul className="footer-contact-list">
            <li>
              <MapPin width="18" height="18" aria-hidden="true" />
              <span>Street 240, Tonle Sap, Phnom Penh, Cambodia</span>
            </li>
            <li>
              <Phone width="18" height="18" aria-hidden="true" />
              <a href="tel:+85512345678">+855 12 345 678</a>
            </li>
            <li>
              <Mail width="18" height="18" aria-hidden="true" />
              <a href="mailto:hello@khmerbite.com">hello@khmerbite.com</a>
            </li>
          </ul>
        </div>

        <div className="footer-column" aria-labelledby="footer-hours-title">
          <h3 id="footer-hours-title" className="footer-column-title">
            Opening Hours
          </h3>
          <div className="footer-hours">
            <div className="footer-hours-item">
              <span className="footer-hours-day">Monday – Friday</span>
              <span className="footer-hours-time">9:00 AM – 10:00 PM</span>
            </div>
            <div className="footer-hours-item">
              <span className="footer-hours-day">Saturday – Sunday</span>
              <span className="footer-hours-time">10:00 AM – 11:00 PM</span>
            </div>
          </div>
          <div className="footer-hours-note">
            <Clock width="16" height="16" aria-hidden="true" />
            Free delivery on orders over $20
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copyright">
          © {currentYear} KhmerBite. All rights reserved.
        </p>
        <p className="footer-bottom-note">
          Made with love in Cambodia · Authentic flavors, delivered with care.
        </p>
      </div>
    </footer>
  )
}