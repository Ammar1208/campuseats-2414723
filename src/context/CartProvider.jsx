import { useEffect, useState } from 'react'
import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useAuth } from '../hooks/useAuth.js'
import { subscribeToFavourites, addFavourite, removeFavourite } from '../services/favourites.js'

export function CartProvider({ children }) {
  // The cart stays in localStorage. Orders now live in Firestore (services/orders.js).
  const [cart, setCart] = useLocalStorage('campuseats-cart', [])
  const { user } = useAuth()

  // Feature 3 (Favourites): favourites/{uid} in Firestore, read live.
  // We remember which uid the ids belong to, so one user's list is never shown to another.
  const [favState, setFavState] = useState({ uid: null, ids: [] })

  useEffect(() => {
    if (!user) return
    const unsubscribe = subscribeToFavourites(
      user.uid,
      (ids) => setFavState({ uid: user.uid, ids }),
      (err) => console.error('Favourites listener failed:', err),
    )
    return unsubscribe // stop listening on logout / user change
  }, [user])

  const favourites = user && favState.uid === user.uid ? favState.ids : []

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

  function clearCart() {
    setCart([])
  }

  // Writing goes in an event handler. No setFavourites here: the listener above updates the heart.
  async function toggleFavorite(itemId) {
    if (!user) return // favourites need an account
    try {
      if (favourites.includes(itemId)) {
        await removeFavourite(user.uid, itemId)
      } else {
        await addFavourite(user.uid, itemId)
      }
    } catch (err) {
      console.error('Could not update favourites:', err)
    }
  }

  const count = cart.reduce((sum, line) => sum + line.qty, 0)
  const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)

  return (
    <CartContext.Provider
      value={{
        cart,
        favourites,
        count,
        total,
        addToCart,
        changeQty,
        removeFromCart,
        clearCart,
        toggleFavorite,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}