import { useEffect, useState } from 'react'
import { Menu, X, Search, ShoppingCart } from 'lucide-react'
import Logo from './Logo'
import '../styles/navbar.css'

export default function Navbar({
  cartCount,
  searchQuery,
  onSearch,
  onCartClick,
  onNavigate,
  activeView,
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState(activeView)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (activeView !== 'home') {
      setActiveSection(activeView)
      return
    }

    const handleScroll = () => {
      const hero = document.getElementById('hero')
      const menu = document.getElementById('menu')
      if (menu && menu.getBoundingClientRect().top <= 90) {
        setActiveSection('menu')
      } else if (hero && hero.getBoundingClientRect().top <= 90) {
        setActiveSection('home')
      } else {
        setActiveSection('menu')
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [activeView])

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobileMenuOpen])

  const navLinks = [
    { id: 'home', label: 'Home', section: 'hero' },
    { id: 'menu', label: 'Menu', section: 'menu' },
    { id: 'about', label: 'About', section: null },
  ]

  const handleNavigate = (id, sectionId) => {
    setIsMobileMenuOpen(false)
    onNavigate?.(id, sectionId)
  }

  const handleTrackOrder = () => {
    setIsMobileMenuOpen(false)
    onNavigate?.('track')
  }

  const handleSearchChange = (event) => {
    onSearch?.(event.target.value, true)
  }

  return (
    <>
      <nav
        className={`navbar ${isScrolled ? 'scrolled' : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="navbar-inner">
          <div className="navbar-brand">
            <Logo size={40} />
            <span className="navbar-title">
              Khmer<span>Bite</span>
            </span>
          </div>

          <div className="navbar-menu" role="menubar">
            {navLinks.map((link) => (
              <button
                key={link.id}
                className={`navbar-link ${activeSection === link.id ? 'active' : ''}`}
                role="menuitem"
                onClick={() => handleNavigate(link.id, link.section)}
                aria-current={activeSection === link.id ? 'page' : undefined}
              >
                {link.label}
              </button>
            ))}
            <button
              className={`navbar-link navbar-track ${activeSection === 'track' ? 'active' : ''}`}
              role="menuitem"
              onClick={handleTrackOrder}
              aria-current={activeSection === 'track' ? 'page' : undefined}
            >
              Track Order
            </button>
          </div>

          <div className="navbar-actions">
            <div className="navbar-search" role="search">
              <Search
                className="navbar-search-icon"
                width="18"
                height="18"
                aria-hidden="true"
              />
              <input
                type="search"
                className="navbar-search-input"
                placeholder="Search dishes..."
                value={searchQuery}
                onChange={handleSearchChange}
                aria-label="Search dishes"
              />
            </div>
            <button
              className="cart-btn"
              onClick={onCartClick}
              aria-label={`Shopping cart, ${cartCount} items`}
            >
              <ShoppingCart width="22" height="22" aria-hidden="true" />
              {cartCount > 0 && (
                <span className="cart-count" aria-live="polite">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              className="mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              <Menu width="24" height="24" aria-hidden="true" />
            </button>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <>
          <div
            className="mobile-menu-overlay open"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside
            id="mobile-menu"
            className="mobile-menu-panel open"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
          >
            <div className="mobile-menu-header">
              <div className="navbar-brand">
                <Logo size={40} />
                <span className="navbar-title">
                  Khmer<span>Bite</span>
                </span>
              </div>
              <button
                className="mobile-menu-close"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <X width="24" height="24" aria-hidden="true" />
              </button>
            </div>
            <nav className="mobile-menu-nav" role="navigation">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  className={`mobile-menu-link ${activeSection === link.id ? 'active' : ''}`}
                  onClick={() => handleNavigate(link.id, link.section)}
                  role="menuitem"
                  aria-current={activeSection === link.id ? 'page' : undefined}
                >
                  {link.label}
                </button>
              ))}
              <button
                className={`mobile-menu-link ${activeSection === 'track' ? 'active' : ''}`}
                onClick={handleTrackOrder}
                role="menuitem"
                aria-current={activeSection === 'track' ? 'page' : undefined}
              >
                Track Order
              </button>
              <div className="mobile-menu-divider" />
              <button
                className="mobile-menu-link mobile-menu-cta"
                onClick={() => handleNavigate('menu', 'menu')}
                role="menuitem"
              >
                Explore the Menu
              </button>
            </nav>
            <div className="mobile-menu-footer">
              <p>Open daily · 9:00 AM – 11:00 PM</p>
              <span>KhmerBite · Authentic Cambodian Flavors</span>
            </div>
          </aside>
        </>
      )}
    </>
  )
}