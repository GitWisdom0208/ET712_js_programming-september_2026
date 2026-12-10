export default function ModalWindow({ product, onClose }) {
  if (!product) return null

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="close-btn"
          type="button"
          onClick={onClose}
          aria-label="Close product details"
        >
          ✕
        </button>
        <p className="product-brand">{product.brand}</p>
        <h2 id="modal-title">{product.title}</h2>
        <img src={product.image} alt={product.title} />
        <p><strong>Image:</strong> {product.imageInfo}</p>
        <p>{product.description}</p>
        <p className="price">${product.price.toFixed(2)}</p>
      </section>
    </div>
  )
}
