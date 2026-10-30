import { useCart } from '../hooks/useCart.js'
import { useVendors } from '../hooks/useVendors.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

export function FavouritesPage() {
  const { vendors, loading, error, reload } = useVendors()
  const { favourites, toggleFavorite } = useCart()

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={reload} />

  const allItems = vendors.flatMap((v) => v.menu)
  const favoriteItems = allItems.filter((item) => favourites.includes(item.id))

  return (
    <section>
      <h2 className="section-title">My Favourites</h2>
      {favoriteItems.length === 0 ? (
        <p className="muted">No favourite items added yet. Click the heart icon on any menu item!</p>
      ) : (
        <MenuList
          items={favoriteItems}
          favourites={favourites}
          onToggleFavorite={toggleFavorite}
        />
      )}
    </section>
  )
}

export default FavouritesPage