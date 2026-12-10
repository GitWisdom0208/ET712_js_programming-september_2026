import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Navbar({ cartCount }) {
  const [open, setOpen] = useState(false)
  const closeMenu = () => setOpen(false)

  return (
    <header className="site-header">
      <div className="announcement-bar">
        <span>Complimentary shipping on orders over $75</span>
        <span className="announcement-divider" aria-hidden="true">|</span>
        <span>Easy 30-day returns</span>
      </div>
      <div className="masthead">
        <Link to="/" className="brand" onClick={closeMenu} aria-label="Accel Athletics home">
          <span className="brand-mark" aria-hidden="true">A</span>
          <span className="brand-name">ACCEL<span>ATHLETICS</span></span>
        </Link>
        <p className="masthead-note">Built for motion. Designed for every day.</p>
        <Link to="/cart" className="header-cart" onClick={closeMenu}>
          <span className="cart-icon" aria-hidden="true">▱</span>
          <span>Bag</span>
          <span className="cart-count">{cartCount}</span>
        </Link>
      </div>
      <nav className="navbar" aria-label="Main navigation">
        <button
          className="menu-btn"
          type="button"
          onClick={() => setOpen((isOpen) => !isOpen)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="primary-navigation"
        >
          <span aria-hidden="true">{open ? '×' : '☰'}</span>
          <span className="menu-label">Menu</span>
        </button>
        <ul id="primary-navigation" className={open ? 'nav-links open' : 'nav-links'}>
          <li><Link to="/" onClick={closeMenu}>Home</Link></li>
          <li><Link to="/shirts" onClick={closeMenu}>Shirts</Link></li>
          <li><Link to="/shoes" onClick={closeMenu}>Shoes</Link></li>
          <li><Link to="/accessories" onClick={closeMenu}>Accessories</Link></li>
          <li className="mobile-cart-link"><Link to="/cart" onClick={closeMenu}>Bag ({cartCount})</Link></li>
        </ul>
        <span className="nav-caption">Curated performance gear</span>
      </nav>
    </header>
  )
}
