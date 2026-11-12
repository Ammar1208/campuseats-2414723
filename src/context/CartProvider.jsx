import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useAuth } from '../hooks/useAuth.js'

export function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage('campuseats-cart', [])
  const [orders, setOrders] = useLocalStorage('campuseats-orders', [])
  const { user } = useAuth()
  // Feature 3 (Favourites): saved per user under ce-favs-<uid>.
  // Guests get key null = a fixed empty list that is never saved.
  const [favourites, setFavourites] = useLocalStorage(user ? 'ce-favs-' + user.uid : null, [])

  function addToCart(item) {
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

  function changeQty(itemId, delta) {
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

  function removeFromCart(itemId) {
    setCart((prevCart) => prevCart.filter((line) => line.item.id !== itemId))
  }

  function placeOrder(details) {
    const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)
    const newOrder = {
      ...details,
      items: cart,
      total,
      id: Date.now(),
      date: new Date().toLocaleString(),
    }
    setOrders((prev) => [newOrder, ...prev])
    setCart([])
  }

  function toggleFavorite(itemId) {
    if (!user) return // favourites need an account
    setFavourites((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    )
  }

  const count = cart.reduce((sum, line) => sum + line.qty, 0)
  const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)

  return (
    <CartContext.Provider
      value={{
        cart,
        orders,
        favourites,
        count,
        total,
        addToCart,
        changeQty,
        removeFromCart,
        placeOrder,
        toggleFavorite,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}