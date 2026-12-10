import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Card({ product, onAdd, onOpen }) {
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    onAdd(product, qty)
    setAdded(true)
  }

  const handleQuantityChange = (event) => {
    const value = Number(event.target.value)
    setQty(Number.isFinite(value) ? Math.max(1, Math.floor(value)) : 1)
  }

  return (
    <article className="card">
      <div className="product-image-wrap">
        <button
          className="image-button"
          type="button"
          onClick={() => onOpen(product)}
          aria-label={`View details for ${product.title}`}
        >
          <img src={product.image} alt={product.title} />
        </button>
        <span className="product-badge">MY STORE SELECT</span>
      </div>
      <p className="product-brand">{product.brand}</p>
      <h2>
        <button className="product-title" type="button" onClick={() => onOpen(product)}>
          {product.title}
        </button>
      </h2>
      <p className="product-description">{product.description}</p>
      <p className="price">${product.price.toFixed(2)}</p>
      <label className="quantity-label">
        Qty:
        <input type="number" min="1" step="1" value={qty} onChange={handleQuantityChange} />
      </label>
      <div className="card-actions">
        <button className="primary-button" type="button" onClick={handleAdd}>Add to Cart</button>
        {added && <Link to="/cart" className="cart-link">Go to Cart</Link>}
      </div>
    </article>
  )
}
