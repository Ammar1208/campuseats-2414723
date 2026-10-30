import { useParams } from 'react-router'
import { useVendors } from '../hooks/useVendors.js'
import { useCart } from '../hooks/useCart.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

export function VendorPage() {
  const { id } = useParams()
  const { vendors, loading, error, reload } = useVendors()
  const { favourites, toggleFavorite } = useCart()

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={reload} />

  const vendor = vendors.find((v) => v.id === id)

  if (!vendor) {
    return (
      <div className="card error">
        <h2>Vendor not found</h2>
        <p>The vendor with ID "{id}" does not exist.</p>
      </div>
    )
  }

  return (
    <section>
      <h2 className="section-title">Menu: {vendor.name}</h2>
      <p className="muted">{vendor.location} &middot; Open: {vendor.openHours}</p>
      <MenuList
        items={vendor.menu}
        favourites={favourites}
        onToggleFavorite={toggleFavorite}
      />
    </section>
  )
}

export default VendorPage