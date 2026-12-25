import { useState, useCallback, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FoodMenu from './components/FoodMenu'
import CartDrawer from './components/CartDrawer'
import DishModal from './components/DishModal'
import Footer from './components/Footer'
import ToastContainer from './components/Toast'
import { foods, categories, sortOptions } from './data/foods'
import AboutPage from './pages/AboutPage'
import TrackOrderPage from './pages/TrackOrderPage'

function readStored(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

function generateOrderNumber() {
  const date = new Date()
  const year = date.getFullYear().toString().slice(-2)
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const day = date.getDate().toString().padStart(2, '0')
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0')
  return `KHB-${year}${month}${day}-${random}`
}

function App() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeSort, setActiveSort] = useState('popular')
  const [searchQuery, setSearchQuery] = useState('')
  const [favorites, setFavorites] = useState(() => readStored('khmerbite_favorites', []))
  const [cartItems, setCartItems] = useState(() => readStored('khmerbite_cart', []))
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [selectedFood, setSelectedFood] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [toasts, setToasts] = useState([])
  const [view, setView] = useState('home')

  useEffect(() => {
    localStorage.setItem('khmerbite_favorites', JSON.stringify(favorites))
  }, [favorites])

  useEffect(() => {
    localStorage.setItem('khmerbite_cart', JSON.stringify(cartItems))
  }, [cartItems])

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  const showToast = useCallback((type, message) => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, type, message }])
    setTimeout(() => {
      setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, removing: true } : t)))
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id))
      }, 200)
    }, 3000)
  }, [])

  const scrollToId = useCallback((id) => {
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 80)
  }, [])

  const handleNavigate = useCallback(
    (id, sectionId) => {
      const target = id === 'about' ? 'about' : id === 'track' ? 'track' : 'home'
      setView(target)
      if (id === 'home' || id === 'menu') {
        scrollToId(sectionId || id)
      }
    },
    [scrollToId],
  )

  const handleSearch = useCallback(
    (query, scrollToMenu = false) => {
      setSearchQuery(query)
      if (scrollToMenu && view !== 'home') {
        setView('home')
        scrollToId('menu')
      }
    },
    [view, scrollToId],
  )

  const handleAddToCart = useCallback(
    (food) => {
      setCartItems((prev) => {
        const existing = prev.find((item) => item.id === food.id)
        if (existing) {
          return prev.map((item) =>
            item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item
          )
        }
        return [...prev, { ...food, quantity: 1 }]
      })
      showToast('success', `${food.name} added to cart!`)
    },
    [showToast],
  )

  const handleUpdateQuantity = useCallback((id, quantity) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    )
  }, [])

  const handleRemoveItem = useCallback(
    (id) => {
      setCartItems((prev) => prev.filter((item) => item.id !== id))
      showToast('info', 'Item removed from cart')
    },
    [showToast],
  )

  const handleToggleFavorite = useCallback(
    (id) => {
      setFavorites((prev) => {
        if (prev.includes(id)) {
          showToast('info', 'Removed from favorites')
          return prev.filter((favId) => favId !== id)
        }
        showToast('success', 'Added to favorites!')
        return [...prev, id]
      })
    },
    [showToast],
  )

  const handleOpenDetail = useCallback((food) => {
    setSelectedFood(food)
    setIsModalOpen(true)
  }, [])

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false)
    setSelectedFood(null)
  }, [])

  const handleCartAddFromModal = useCallback((foodWithOptions) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === foodWithOptions.id)
      if (existing) {
        return prev.map((item) =>
          item.id === foodWithOptions.id
            ? {
                ...item,
                quantity: item.quantity + foodWithOptions.quantity,
                spiceLevel: foodWithOptions.spiceLevel ?? item.spiceLevel,
                instructions:
                  foodWithOptions.instructions || item.instructions
                    ? foodWithOptions.instructions || item.instructions
                    : item.instructions,
              }
            : item
        )
      }
      return [...prev, foodWithOptions]
    })
  }, [])

  const handleCheckout = useCallback(() => {
    if (cartItems.length === 0) return
    const orderNumber = generateOrderNumber()
    setCartItems([])
    setIsCartOpen(false)
    showToast('success', `Order placed! Your order number is ${orderNumber}`)
  }, [cartItems, showToast])

  const handleOrderNow = useCallback(() => {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const handleExploreMenu = useCallback(() => {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <>
      <Navbar
        cartCount={cartCount}
        searchQuery={searchQuery}
        onSearch={handleSearch}
        onCartClick={() => setIsCartOpen(true)}
        onNavigate={handleNavigate}
        activeView={view}
      />
      {view === 'about' && <AboutPage onNavigate={handleNavigate} />}
      {view === 'track' && <TrackOrderPage />}
      {view === 'home' && (
        <main>
          <Hero
            onSearch={handleSearch}
            onOrderNow={handleOrderNow}
            onExploreMenu={handleExploreMenu}
          />
          <FoodMenu
            foods={foods}
            categories={categories}
            sortOptions={sortOptions}
            activeCategory={activeCategory}
            activeSort={activeSort}
            favorites={favorites}
            onCategoryChange={setActiveCategory}
            onSortChange={setActiveSort}
            onSearch={searchQuery}
            onAddToCart={handleAddToCart}
            onToggleFavorite={handleToggleFavorite}
            onOpenDetail={handleOpenDetail}
          />
        </main>
      )}
      <Footer onNavigate={handleNavigate} />
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />
      <DishModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        food={selectedFood}
        onAddToCart={handleCartAddFromModal}
        onToast={showToast}
      />
      <ToastContainer
        toasts={toasts}
        onRemove={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />
    </>
  )
}

export default App