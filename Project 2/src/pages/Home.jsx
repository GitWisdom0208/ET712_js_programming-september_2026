import { useState } from 'react'
import { Link } from 'react-router-dom'
import { accessories, shirts, shoes } from '../data/products.js'

const imagePath = (image) => `${import.meta.env.BASE_URL}images/${image}.jpg`

const slides = [
  { image: imagePath('tee-training'), name: 'Pro Training Tee', category: 'Shirts', brand: 'Nike' },
  { image: imagePath('sneaker'), name: 'Air Zoom Running Shoe', category: 'Shoes', brand: 'Nike' },
  { image: imagePath('bag-athletic'), name: 'Brasilía Training Duffel', category: 'Accessories', brand: 'Nike' },
  { image: imagePath('watch-athletic'), name: 'GPS Fitness Watch', category: 'Accessories', brand: 'Garmin' },
]

const featuredProducts = [
  { product: shirts[0], category: 'Shirts', route: '/shirts' },
  { product: shoes[0], category: 'Shoes', route: '/shoes' },
  { product: accessories[0], category: 'Accessories', route: '/accessories' },
]

export default function Home() {
  const [index, setIndex] = useState(0)
  const previousSlide = () => setIndex((current) => (current - 1 + slides.length) % slides.length)
  const nextSlide = () => setIndex((current) => (current + 1) % slides.length)

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Accel Athletics <span>/</span> New season</p>
          <h1>Performance gear.<br /><em>Everyday comfort.</em></h1>
          <p className="hero-description">
            Training apparel, running footwear, and performance gear engineered for every workout.
          </p>
          <div className="hero-actions">
            <Link className="primary-button" to="/shirts">Shop the collection</Link>
            <Link className="text-link" to="/accessories">Explore accessories <span aria-hidden="true">→</span></Link>
          </div>
          <div className="hero-trust">
            <span><b>01</b> Thoughtful essentials</span>
            <span><b>02</b> Made to move</span>
          </div>
        </div>
        <div className="hero-showcase">
          <div className="showcase-label">
            <span>Featured release</span>
            <span>{String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span>
          </div>
          <div className="showcase-image">
            <button
              className="slide-control previous"
              type="button"
              onClick={previousSlide}
              aria-label="Previous featured product"
            >
              ‹
            </button>
            <figure>
              <img src={slides[index].image} alt={slides[index].name} />
              <figcaption>
                <span>{slides[index].category}</span>
                <strong>{slides[index].name}</strong>
              </figcaption>
            </figure>
            <button
              className="slide-control next"
              type="button"
              onClick={nextSlide}
              aria-label="Next featured product"
            >
              ›
            </button>
          </div>
        </div>
        <span className="hero-index" aria-hidden="true">A / 26</span>
      </section>

      <section className="benefit-strip" aria-label="Store benefits">
        <div><span className="benefit-icon">✳</span><p><strong>Built for training</strong><span>Performance-tested gear for every level.</span></p></div>
        <div><span className="benefit-icon">↗</span><p><strong>Free shipping over $75</strong><span>Good gear, delivered to your door.</span></p></div>
        <div><span className="benefit-icon">↺</span><p><strong>30-day returns</strong><span>Find the right fit, stress-free.</span></p></div>
      </section>

      <section className="collection-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Find your fit</p>
            <h2>Shop the collection</h2>
          </div>
          <p>Training essentials, from warm-ups to recovery.</p>
        </div>
        <div className="category-grid">
          <Link className="category-card" to="/shirts">
            <img src={imagePath('tee-training')} alt="Athletic training shirts" />
            <span className="category-number">01 / APPAREL</span>
            <span className="category-title">Shirts <b aria-hidden="true">↗</b></span>
          </Link>
          <Link className="category-card" to="/shoes">
            <img src={imagePath('sneaker')} alt="" />
            <span className="category-number">02 / FOOTWEAR</span>
            <span className="category-title">Shoes <b aria-hidden="true">↗</b></span>
          </Link>
          <Link className="category-card" to="/accessories">
            <img src={imagePath('bag-athletic')} alt="Athletic training accessories" />
            <span className="category-number">03 / EXTRAS</span>
            <span className="category-title">Accessories <b aria-hidden="true">↗</b></span>
          </Link>
        </div>
      </section>

      <section className="featured-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Selected for you</p>
            <h2>Customer favorites</h2>
          </div>
        </div>
        <div className="featured-grid">
          {featuredProducts.map(({ product, category, route }) => (
            <article className="featured-card" key={product.id}>
              <Link className="featured-image" to={route}>
                <img src={product.image} alt={product.title} />
                <span>ACCEL SELECT</span>
              </Link>
              <p className="product-brand">{product.brand} <span>/ {category}</span></p>
              <h3>{product.title}</h3>
              <div className="featured-card-bottom">
                <span>${product.price.toFixed(2)}</span>
                <Link to={route} aria-label={`Shop ${category}`}>Shop now <b aria-hidden="true">→</b></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
