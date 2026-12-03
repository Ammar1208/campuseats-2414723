import { collection, collectionGroup, doc, onSnapshot, writeBatch } from 'firebase/firestore'
import { db } from '../firebase.js'

// Your own shop is always listed first. Vendor ids start with the owner's matric number.
const MY_MATRIC = '2414723'

// Firestore returns documents ordered by id, so we move our own shop to the top here.
// Array.sort is stable: the other vendors keep their original (id) order.
function ownShopFirst(vendors) {
  const rank = (v) => (v.id.startsWith(MY_MATRIC) ? 0 : 1)
  return [...vendors].sort((a, b) => rank(a) - rank(b))
}

// Every subscribe function returns an unsubscribe function for useEffect cleanup.
export function subscribeToVendors(onData, onError) {
  return onSnapshot(
    collection(db, 'vendors'),
    (snapshot) =>
      onData(ownShopFirst(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })))),
    onError,
  )
}

export function subscribeToVendor(vendorId, onData, onError) {
  return onSnapshot(
    doc(db, 'vendors', vendorId),
    (snap) => onData(snap.exists() ? { id: snap.id, ...snap.data() } : null),
    onError,
  )
}

// Menus are a subcollection: vendors/{vendorId}/menu/{itemId}
export function subscribeToMenu(vendorId, onData, onError) {
  // TODO 1: same as subscribeToVendors, but listen to the menu subcollection.
  // Each item also gets vendorId so the cart knows which vendor it belongs to.
  return onSnapshot(
    collection(db, 'vendors', vendorId, 'menu'),
    (snapshot) => onData(snapshot.docs.map((d) => ({ id: d.id, vendorId, ...d.data() }))),
    onError,
  )
}

// Feature 3 (Favourites page): every menu item of every vendor, in one listener.
// d.ref.parent.parent is the vendor document that owns the menu item.
export function subscribeToAllMenuItems(onData, onError) {
  return onSnapshot(
    collectionGroup(db, 'menu'),
    (snapshot) =>
      onData(snapshot.docs.map((d) => ({ id: d.id, vendorId: d.ref.parent.parent.id, ...d.data() }))),
    onError,
  )
}

// One-off: copy public/api/vendors.json into Firestore. A batch writes all or nothing.
export async function seedDemoData(vendors) {
  const batch = writeBatch(db)
  for (const { menu, id, ...vendor } of vendors) {
    batch.set(doc(db, 'vendors', id), vendor) 
    for (const { id: itemId, ...item } of menu) {
      batch.set(doc(db, 'vendors', id, 'menu', itemId), item)
    }
  }
  await batch.commit()
}