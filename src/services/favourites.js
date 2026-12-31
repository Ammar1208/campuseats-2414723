import { doc, onSnapshot, setDoc, arrayUnion, arrayRemove } from 'firebase/firestore'
import { db } from '../firebase.js'

// Feature 3: favourites/{uid} = { itemIds: [ ...menu item ids ] }

// Live: passes the ids, and whether a change is still waiting to reach the server.
export function subscribeToFavourites(uid, onData, onError) {
  return onSnapshot(
    doc(db, 'favourites', uid),
    { includeMetadataChanges: true },
    (snap) => onData(snap.exists() ? (snap.data().itemIds ?? []) : [], snap.metadata.hasPendingWrites),
    onError,
  )
}

// setDoc + merge: creates the document the first time, and only touches itemIds after that.
export function addFavourite(uid, itemId) {
  return setDoc(doc(db, 'favourites', uid), { itemIds: arrayUnion(itemId) }, { merge: true })
}

export function removeFavourite(uid, itemId) {
  return setDoc(doc(db, 'favourites', uid), { itemIds: arrayRemove(itemId) }, { merge: true })
}

// Writes the whole list. Allowed by the rule (only the itemIds field).
export function saveFavourites(uid, itemIds) {
  return setDoc(doc(db, 'favourites', uid), { itemIds })
}