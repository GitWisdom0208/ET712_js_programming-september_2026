import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="page">
      <h1>Welcome to the World of React</h1>
      <img
        className="hero"
        src="https://picsum.photos/seed/code/900/350"
        alt="Code on a screen"
      />
      <p>
        Did you know? React uses a Virtual DOM, a lightweight copy of the real
        page, to figure out the smallest set of changes needed before updating
        the browser. That is a big reason React apps feel fast.
      </p>
      <div className="cta">
        <Link to="/products" className="btn">
          Browse Products
        </Link>
        <Link to="/cart" className="btn secondary">
          View Cart
        </Link>
      </div>
    </section>
  );
}

export default Home;
