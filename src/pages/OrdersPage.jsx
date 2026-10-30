import { useCart } from '../hooks/useCart.js'

export function OrdersPage() {
  const { orders } = useCart()

  if (orders.length === 0) {
    return <p className="muted">No past orders yet.</p>
  }

  return (
    <div>
      <h2 className="section-title">My Orders</h2>
      {orders.map((order) => (
        <div key={order.id} className="card" style={{ marginBottom: '1rem' }}>
          <p><strong>Order ID:</strong> {order.id}</p>
          <p><strong>Date:</strong> {order.date}</p>
          <p><strong>Name:</strong> {order.name}</p>
          <p><strong>Mahallah:</strong> {order.mahallah}</p>
          <p><strong>Pickup Time:</strong> {order.pickupTime}</p>
          <p><strong>Total:</strong> RM {order.total.toFixed(2)}</p>
          <h4>Items:</h4>
          <ul>
            {order.items.map((line) => (
              <li key={line.item.id}>
                {line.item.name} x {line.qty} (RM {(line.item.price * line.qty).toFixed(2)})
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

export default OrdersPage