import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2>Oops! This dish isn't on the menu.</h2>
      <p>The page you're looking for doesn't exist or has been moved.</p>
      <Link to="/" className="btn">
        Back to Home
      </Link>
    </div>
  );
}

export default NotFound;