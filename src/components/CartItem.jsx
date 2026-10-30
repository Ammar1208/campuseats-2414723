import { useCart } from '../hooks/useCart.js'

export function CartItem({ line }) {
  const { item, qty } = line
  const { changeQty, removeFromCart } = useCart()

  return (
    <li className="cart-line">
      <div>
        <p className="cart-name">{item.name}</p>
        <p className="muted">RM {item.price.toFixed(2)} each</p>
      </div>
      <div className="qty">
        <button type="button" onClick={() => changeQty(item.id, -1)}>-</button>
        <span>{qty}</span>
        {/* TODO: add one */}
        <button type="button" onClick={() => changeQty(item.id, 1)}>+</button>
      </div>
      {/* TODO: price * qty, 2 decimals */}
      <p className="line-total">RM {(item.price * qty).toFixed(2)}</p>
      {/* TODO: remove */}
      <button type="button" className="link danger" onClick={() => removeFromCart(item.id)}>
        Remove
      </button>
    </li>
  )
}

export default CartItem