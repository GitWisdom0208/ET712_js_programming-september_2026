import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="page">
      <h1>404 – Page Not Found</h1>
      <img
        className="hero"
        src="https://picsum.photos/seed/lost/900/350"
        alt="Lost in the woods"
      />
      <p>
        Fun fact: the 404 error code comes from HTTP, where the first 4 means a
        client error and the last two digits identify the specific problem, here
        a resource the server couldn't find.
      </p>
      <Link to="/" className="btn">
        Back to Home
      </Link>
    </section>
  );
}

export default NotFound;
