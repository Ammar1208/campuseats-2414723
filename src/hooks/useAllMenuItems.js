import { useEffect, useState } from 'react'
import { subscribeToVendors, subscribeToAllMenuItems } from '../services/vendors.js'

// Every menu item of every vendor, each with its vendorName. Two listeners, two cleanups.
export function useAllMenuItems() {
  const [vendors, setVendors] = useState(null) // null = not loaded yet
  const [items, setItems] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    const stopVendors = subscribeToVendors(setVendors, (err) => setError(err.message))
    const stopItems = subscribeToAllMenuItems(setItems, (err) => setError(err.message))
    return () => {
      stopVendors()
      stopItems()
    }
  }, [])

  const names = new Map((vendors ?? []).map((v) => [v.id, v.name]))
  const allItems = (items ?? []).map((item) => ({ ...item, vendorName: names.get(item.vendorId) ?? '' }))

  return { items: allItems, loading: (vendors === null || items === null) && !error, error }
}