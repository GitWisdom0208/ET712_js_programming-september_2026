import { Link } from 'react-router-dom'

const TAX_RATE = 0.0816

export default function Cart({ cart, onRemove }) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const tax = subtotal * TAX_RATE
  const total = subtotal + tax

  return (
    <section className="cart-page">
      <h1>Your Cart</h1>
      {cart.length === 0 ? (
        <p className="empty-cart">Your cart is empty. <Link to="/shirts">Start shopping</Link></p>
      ) : (
        <>
          <ul className="cart-list">
            {cart.map((item) => (
              <li key={item.id}>
                <img src={item.image} alt={item.title} width="72" height="72" />
                <span className="cart-item-name">{item.title} × {item.qty}</span>
                <span className="cart-item-price">${(item.price * item.qty).toFixed(2)}</span>
                <button
                  className="remove-button"
                  type="button"
                  onClick={() => onRemove(item.id)}
                  aria-label={`Remove ${item.title} from cart`}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <div className="totals">
            <p>Subtotal: ${subtotal.toFixed(2)}</p>
            <p>NY Sales Tax (8.16%): ${tax.toFixed(2)}</p>
            <p><strong>Total: ${total.toFixed(2)}</strong></p>
          </div>
        </>
      )}
    </section>
  )
}
