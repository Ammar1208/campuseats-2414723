// Feature 3 (Favourites): pure logic. No React, no Firebase.
// Returns a NEW array; the input array is never changed.
export function toggleFavourite(ids, itemId) {
  return ids.includes(itemId)
    ? ids.filter((id) => id !== itemId)
    : [...ids, itemId]
}