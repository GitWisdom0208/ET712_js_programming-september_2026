import { useState } from 'react'
import { HashRouter, Link, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Cart from './pages/Cart.jsx'
import Home from './pages/Home.jsx'
import ProductPage from './pages/ProductPage.jsx'
import { accessories, shirts, shoes } from './data/products.js'
import './App.css'

export default function App() {
  const [cart, setCart] = useState([])

  const addToCart = (product, qty) => {
    setCart((previousCart) => {
      const existing = previousCart.find((item) => item.id === product.id)
      if (existing) {
        return previousCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + qty } : item,
        )
      }
      return [...previousCart, { ...product, qty }]
    })
  }

  const removeFromCart = (id) => {
    setCart((previousCart) => previousCart.filter((item) => item.id !== id))
  }

  const cartCount = cart.reduce((count, item) => count + item.qty, 0)

  return (
    <HashRouter>
      <Navbar cartCount={cartCount} />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/shirts"
            element={<ProductPage title="Shirts" products={shirts} onAdd={addToCart} />}
          />
          <Route
            path="/shoes"
            element={<ProductPage title="Shoes" products={shoes} onAdd={addToCart} />}
          />
          <Route
            path="/accessories"
            element={<ProductPage title="Accessories" products={accessories} onAdd={addToCart} />}
          />
          <Route path="/cart" element={<Cart cart={cart} onRemove={removeFromCart} />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <Link to="/" className="footer-brand">Accel Athletics</Link>
        <p>Performance gear for training, recovery, and everyday movement.</p>
        <span>© {new Date().getFullYear()} Accel Athletics</span>
      </footer>
    </HashRouter>
  )
}
