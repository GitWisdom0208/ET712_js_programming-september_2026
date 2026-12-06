function ProductCard({ product, inCart, addToCart }) {
  return (
    <article className="card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p className="price">${product.price}</p>
      <button onClick={() => addToCart(product)} disabled={inCart}>
        {inCart ? "Added ✓" : "Add to Cart"}
      </button>
    </article>
  );
}

export default ProductCard;
