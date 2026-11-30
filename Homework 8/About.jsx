import React from "react";

function About() {
  return (
    <>
      <section className="page-banner">
        <h1>Our Story</h1>
        <p>Family recipes, made with love.</p>
      </section>
      <section className="section about-content">
        <img
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=900"
          alt="A welcoming Italian restaurant dining room"
        />
        <div className="about-text">
          <h2>Welcome to Bella Tavola</h2>
          <p>
            Bella Tavola brings the warmth of an Italian family table to your
            neighborhood. We prepare familiar, comforting dishes with fresh
            ingredients and care.
          </p>
          <p>
            Join us for a relaxed meal, a special occasion, or simply a taste
            of Italy close to home.
          </p>
        </div>
      </section>
    </>
  );
}

export default About;
