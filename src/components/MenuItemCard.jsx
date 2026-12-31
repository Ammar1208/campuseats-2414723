import { memo, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'

export function MenuItemCard({ item, isFavorite, isPending, onToggleFavorite, onAdd }) {
  const { user } = useAuth()
  const location = useLocation()
  const [popping, setPopping] = useState(false)

  return (
    <article className="card menu-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        {item.photoUrl
          ? <img className="photo" src={item.photoUrl} alt={item.name} />
          : <div className="thumb" aria-hidden="true">{item.name.charAt(0)}</div>}
        {user ? (
          onToggleFavorite && (
            <div style={{ textAlign: 'right' }}>
              <button
                type="button"
                className="heart-btn"
                onClick={() => {
                  setPopping(true)
                  onToggleFavorite(item.id)
                }}
                aria-label={`Favourite ${item.name}`}
                aria-pressed={Boolean(isFavorite)}
                title={isFavorite ? 'Remove from favourites' : 'Add to favourites'}
              >
                <span
                  className={popping ? 'heart-icon is-popping' : 'heart-icon'}
                  onAnimationEnd={() => setPopping(false)}
                >
                  <img className="heart-off" src="/heart-outline.svg" alt="" />
                  <img className="heart-on" src="/heart.svg" alt="" />
                </span>
              </button>
              {isPending && <p className="pending-note" role="status">Waiting to sync</p>}
            </div>
          )
        ) : (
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
      <button className="btn" disabled={!item.available} onClick={() => onAdd(item)}>
        {item.available ? 'Add to cart' : 'Sold out'}
      </button>
    </article>
  )
}

// re-render only when a prop changes
export default memo(MenuItemCard)