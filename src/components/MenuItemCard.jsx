import { Link, useLocation } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'

export function MenuItemCard({ item, isFavorite, onToggleFavorite }) {
  const { addToCart } = useCart()
  const { user } = useAuth()
  const location = useLocation()

  return (
    <article className="card menu-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        {item.photoUrl
          ? <img className="photo" src={item.photoUrl} alt={item.name} />
          : <div className="thumb" aria-hidden="true">{item.name.charAt(0)}</div>}
        {user ? (
          // Signed in: the heart toggles and is saved under ce-favs-<uid>
          onToggleFavorite && (
            <button
              type="button"
              onClick={() => onToggleFavorite(item.id)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.25rem' }}
              title={isFavorite ? 'Remove from favourites' : 'Add to favourites'}
            >
              {isFavorite ? '❤️' : '🤍'}
            </button>
          )
        ) : (
          // Guest: no heart, just a link that returns here after login
          <Link
            to="/login"
            state={{ from: location.pathname }}
            style={{ fontSize: '0.8rem', textAlign: 'right' }}
          >
            Log in to save favourites
          </Link>
        )}
      </div>
      <p className="tag">{item.category}</p>
      <h3>{item.name}</h3>
      <p className="muted">{item.description}</p>
      <p className="price">RM {item.price.toFixed(2)}</p>
      <button className="btn" disabled={!item.available} onClick={() => addToCart(item)}>
        {item.available ? 'Add to cart' : 'Sold out'}
      </button>
    </article>
  )
}

export default MenuItemCard