function CartItem({ item, removeFromCart }) {
  return (
    <article className="cart-item">
      <img src={item.image} alt={item.name} />
      <div className="cart-info">
        <h4>{item.name}</h4>
        <p>{item.description}</p>
      </div>
      <span className="price">${item.price}</span>
      <button
        className="remove"
        onClick={() => removeFromCart(item.id)}
        aria-label={`Remove ${item.name} from cart`}
      >
        Remove
      </button>
    </article>
  );
}

export default CartItem;
