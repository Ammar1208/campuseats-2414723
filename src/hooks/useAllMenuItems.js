import { useEffect, useMemo, useState } from 'react'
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

  const allItems = useMemo(() => {
    const names = new Map((vendors ?? []).map((v) => [v.id, v.name]))
    const owners = new Map((vendors ?? []).map((v) => [v.id, v.ownerUid ?? null]))
    return (items ?? []).map((item) => ({
      ...item,
      vendorName: names.get(item.vendorId) ?? '',
      vendorOwnerUid: owners.get(item.vendorId) ?? null,
    }))
  }, [vendors, items])

  return { items: allItems, loading: (vendors === null || items === null) && !error, error }
}