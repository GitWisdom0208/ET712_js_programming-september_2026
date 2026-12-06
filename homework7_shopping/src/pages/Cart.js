import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";

function Cart({ cart, removeFromCart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <section className="page">
      <h1>Your Shopping Cart</h1>
      <img
        className="hero"
        src="https://picsum.photos/seed/cart/900/350"
        alt="Shopping cart"
      />
      <p>
        Curious note: many online stores keep your cart for days because people
        often add items, leave, and come back to decide later.
      </p>

      {cart.length === 0 ? (
        <p className="empty">
          Your cart is empty. <Link to="/products">Go shopping!</Link>
        </p>
      ) : (
        <>
          {cart.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              removeFromCart={removeFromCart}
            />
          ))}
          <h2 className="total">Total: ${total}</h2>
        </>
      )}
    </section>
  );
}

export default Cart;
