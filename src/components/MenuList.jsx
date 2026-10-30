import MenuItemCard from './MenuItemCard.jsx'

export function MenuList({ items, favourites, onToggleFavorite }) {
  if (items.length === 0) {
    return <p className="muted">No items match your selection.</p>
  }
  return (
    <div className="grid">
      {items.map((item) => (
        <MenuItemCard
          key={item.id}
          item={item}
          isFavorite={favourites?.includes(item.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  )
}

export default MenuList