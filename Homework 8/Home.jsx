import React from "react";
import { Link } from "react-router-dom";

const dishes = [
  {
    name: "Margherita Pizza",
    desc: "San Marzano tomatoes, fresh mozzarella and basil on a wood-fired crust.",
    img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600",
  },
  {
    name: "Fettuccine Alfredo",
    desc: "Handmade pasta tossed in a silky parmesan cream sauce.",
    img: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=600",
  },
  {
    name: "Tiramisu",
    desc: "Espresso-soaked ladyfingers layered with mascarpone cream.",
    img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600",
  },
];

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-overlay">
          <h1>Welcome to Bella Tavola</h1>
          <p>Authentic Italian cooking, made fresh every day with love.</p>
          <Link to="/about" className="btn">
            Our Story
          </Link>
        </div>
      </section>

      <section className="section intro">
        <h2>A Taste of Italy in Every Bite</h2>
        <p>
          From our family kitchen to your table, Bella Tavola serves
          traditional recipes using locally sourced ingredients. Whether it's a
          quiet dinner for two or a celebration with friends, we'll make you
          feel at home.
        </p>
      </section>

      <section className="section">
        <h2>Our Favorites</h2>
        <div className="card-grid">
          {dishes.map((dish) => (
            <article className="card" key={dish.name}>
              <img src={dish.img} alt={dish.name} />
              <div className="card-body">
                <h3>{dish.name}</h3>
                <p>{dish.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;