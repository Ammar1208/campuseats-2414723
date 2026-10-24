import { useState, useEffect } from 'react'
import Header from './components/Header.jsx'
import VendorCard from './components/VendorCard.jsx'
import MenuList from './components/MenuList.jsx'
import Footer from './components/Footer.jsx'
import CartPage from './components/CartPage.jsx'
import { Loading, ErrorMessage } from './components/Status.jsx'

function App() {
  // Fetched data: one piece of state for each situation
  const [vendors, setVendors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0) // bump it to fetch again

  const [selectedVendorId, setSelectedVendorId] = useState(null)
  const [view, setView] = useState('menu') // 'menu' | 'cart' | 'done'
  const [cart, setCart] = useState([])  // lines of { item, qty }
  const [lastOrder, setLastOrder] = useState(null)

  // Personal feature state: 3 · Favourite items
  const [favourites, setFavourites] = useState([])
  const [favoritesOnly, setFavoritesOnly] = useState(false)

  // Runs after the first render, and again whenever reloadKey changes.
  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(null)

    fetch('/api/vendors.json', { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((data) => {
        setVendors(data)
        if (data.length > 0) {
          setSelectedVendorId(data[0].id)
        }
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })

    return () => controller.abort() // cleanup: cancel an old request
  }, [reloadKey])

  // Cart quantity handlers
  function handleAddToCart(item) {
    setCart((prevCart) => {
      const existingLine = prevCart.find((line) => line.item.id === item.id)
      if (existingLine) {
        return prevCart.map((line) =>
          line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line
        )
      }
      return [...prevCart, { item, qty: 1 }]
    })
  }

  function handleChangeQty(itemId, delta) {
    setCart((prevCart) =>
      prevCart
        .map((line) => {
          if (line.item.id === itemId) {
            const newQty = line.qty + delta
            return newQty > 0 ? { ...line, qty: newQty } : null
          }
          return line
        })
        .filter(Boolean)
    )
  }

  function handleRemove(itemId) {
    setCart((prevCart) => prevCart.filter((line) => line.item.id !== itemId))
  }

  function handlePlaceOrder(details) {
    const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)
    setLastOrder({ ...details, total })
    setCart([])
    setView('done')
  }

  // Favorite toggle handler
  function handleToggleFavorite(itemId) {
    setFavourites((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    )
  }

  // Compute total quantity for header badge using reduce
  const cartCount = cart.reduce((sum, line) => sum + line.qty, 0)

  const selectedVendor = vendors.find((v) => v.id === selectedVendorId)

  // Filter menu items if "Favourites only" toggle is active
  const rawMenu = selectedVendor ? selectedVendor.menu : []
  const displayedMenu = rawMenu.filter((item) =>
    favoritesOnly ? favourites.includes(item.id) : true
  )

  // Determine what content to render based on loading, error, or view state
  let content
  if (view === 'cart') {
    content = (
      <CartPage
        cart={cart}
        onChangeQty={handleChangeQty}
        onRemove={handleRemove}
        onPlaceOrder={handlePlaceOrder}
      />
    )
  } else if (view === 'done') {
    content = (
      <div className="card">
        <h2>Order Placed Successfully!</h2>
        <p>Pickup Time: <strong>{lastOrder?.pickupTime}</strong></p>
        <p>Mahallah: <strong>{lastOrder?.mahallah}</strong></p>
        <p>Total Paid: <strong>RM {lastOrder?.total.toFixed(2)}</strong></p>
        <button className="btn" onClick={() => setView('menu')}>Back to Vendors</button>
      </div>
    )
  } else if (loading) {
    content = <Loading />
  } else if (error) {
    content = (
      <ErrorMessage
        message={error}
        onRetry={() => setReloadKey((k) => k + 1)}
      />
    )
  } else {
    content = (
      <>
        <section>
          <h2 className="section-title">Choose a vendor</h2>
          <div className="vendor-grid">
            {vendors.map((vendor) => (
              <VendorCard
                key={vendor.id}
                vendor={vendor}
                isSelected={vendor.id === selectedVendorId}
                onSelect={setSelectedVendorId}
              />
            ))}
          </div>
        </section>
        {selectedVendor && (
          <section>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h2 className="section-title" style={{ margin: 0 }}>Menu: {selectedVendor.name}</h2>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontWeight: 600 }}>
                <input
                  type="checkbox"
                  checked={favoritesOnly}
                  onChange={(e) => setFavoritesOnly(e.target.checked)}
                />
                Favourites only ({favourites.length})
              </label>
            </div>
            <MenuList
              items={displayedMenu}
              onAdd={handleAddToCart}
              favourites={favourites}
              onToggleFavorite={handleToggleFavorite}
            />
          </section>
        )}
      </>
    )
  }

  return (
    <>
      <Header
        cartCount={cartCount}
        onShowMenu={() => setView('menu')}
        onShowCart={() => setView('cart')}
      />
      <main className="container">{content}</main>
      <Footer />
    </>
  )
}

export default App