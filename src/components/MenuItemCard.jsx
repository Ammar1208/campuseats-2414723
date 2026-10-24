function MenuItemCard({ item, onAdd, isFavorite, onToggleFavorite }) {
  return (
    <article className="card menu-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div className="thumb" aria-hidden="true">{item.name.charAt(0)}</div>
        <button
          type="button"
          onClick={() => onToggleFavorite(item.id)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.25rem' }}
          title={isFavorite ? "Remove from favourites" : "Add to favourites"}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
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

export default MenuItemCard