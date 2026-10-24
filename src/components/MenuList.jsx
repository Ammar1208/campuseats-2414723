import MenuItemCard from './MenuItemCard.jsx'

function MenuList({ items, onAdd, favourites, onToggleFavorite }) {
  if (items.length === 0) {
    return <p className="muted">No items match your selection.</p>
  }
  return (
    <div className="grid">
      {items.map((item) => (
        <MenuItemCard
          key={item.id}
          item={item}
          onAdd={onAdd}
          isFavorite={favourites.includes(item.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  )
}

export default MenuList