import ProductCard from "../components/ProductCard";
import products from "../data/products";

function Products({ cart, addToCart }) {
  return (
    <section className="page">
      <h1>Shop Tech Gadgets</h1>
      <img
        className="hero"
        src="https://picsum.photos/seed/shop/900/350"
        alt="Online shopping"
      />
      <p>
        Curious note: online shopping carts date back to the 1990s, when
        e-commerce pioneers realized customers needed a virtual basket to
        collect items before checkout.
      </p>
      <div className="grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            inCart={cart.some((item) => item.id === product.id)}
            addToCart={addToCart}
          />
        ))}
      </div>
    </section>
  );
}

export default Products;
