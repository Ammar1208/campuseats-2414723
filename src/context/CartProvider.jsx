import { useCallback, useEffect, useMemo, useState } from 'react'
import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useAuth } from '../hooks/useAuth.js'
import { subscribeToFavourites, saveFavourites } from '../services/favourites.js'
import { toggleFavourite } from '../features.js'

const NO_FAVOURITES = [] // one shared empty array, so a guest does not get a new [] every render
const NOTHING_PENDING = { uid: null, ids: NO_FAVOURITES }

export function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage('campuseats-cart', [])
  const { user } = useAuth()

  // Favourites live in Firestore (favourites/{uid}). Remember which uid the ids belong to.
  const [favState, setFavState] = useState({ uid: null, ids: NO_FAVOURITES })

  // Hearts changed while offline. Kept in localStorage so the label survives a reload.
  const [pending, setPending] = useLocalStorage('campuseats-pending-favs', NOTHING_PENDING)

  useEffect(() => {
    if (!user) return
    const unsubscribe = subscribeToFavourites(
      user.uid,
      (ids, waiting) => {
        setFavState({ uid: user.uid, ids })
        if (!waiting) setPending(NOTHING_PENDING) // the server has everything
      },
      (err) => console.error('Favourites listener failed:', err),
    )
    return unsubscribe
  }, [user, setPending])

  const favourites = user && favState.uid === user.uid ? favState.ids : NO_FAVOURITES
  const pendingFavourites = user && pending.uid === user.uid ? pending.ids : NO_FAVOURITES

  // useCallback: the SAME function every render, so memo(MenuItemCard) can skip work.
  const addToCart = useCallback((item) => {
    setCart((prev) => {
      const existing = prev.find((line) => line.item.id === item.id)
      if (existing) return prev.map((line) => (line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line))
      return [...prev, { item, qty: 1 }]
    })
  }, [setCart])

  const changeQty = useCallback((itemId, delta) => {
    setCart((prev) => prev
      .map((line) => (line.item.id === itemId ? { ...line, qty: line.qty + delta } : line))
      .filter((line) => line.qty > 0))
  }, [setCart])

  const removeFromCart = useCallback((itemId) => {
    setCart((prev) => prev.filter((line) => line.item.id !== itemId))
  }, [setCart])

  const clearCart = useCallback(() => {
    setCart([])
  }, [setCart])

  // Feature 3: the pure function decides the new list, Firestore stores it.
  // The listener above updates the heart, so no setState for it here.
  const toggleFavorite = useCallback(async (itemId) => {
    if (!user) return // favourites need an account
    if (!navigator.onLine) {
      setPending((prev) => ({
        uid: user.uid,
        ids: [...new Set([...(prev.uid === user.uid ? prev.ids : []), itemId])],
      }))
    }
    try {
      await saveFavourites(user.uid, toggleFavourite(favourites, itemId))
    } catch (err) {
      console.error('Could not update favourites:', err)
    }
  }, [user, favourites, setPending])

  // useMemo: a new value object only when something it holds has changed.
  const value = useMemo(() => {
    const count = cart.reduce((sum, line) => sum + line.qty, 0)
    const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)
    return { cart, favourites, pendingFavourites, count, total, addToCart, changeQty, removeFromCart, clearCart, toggleFavorite }
  }, [cart, favourites, pendingFavourites, addToCart, changeQty, removeFromCart, clearCart, toggleFavorite])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}