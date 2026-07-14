import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, User, Menu, X, Laptop } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const Navbar = () => {
  const { cart, user } = useStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const cartItemsCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          <Laptop className="icon-logo" size={24} />
          <span>KINETIC.</span>
        </Link>

        <nav className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/products" onClick={() => setIsMenuOpen(false)}>Shop</Link>
          <Link to="/category/ultrabook" onClick={() => setIsMenuOpen(false)}>Ultrabooks</Link>
          <Link to="/category/gaming" onClick={() => setIsMenuOpen(false)}>Gaming</Link>
          <Link to="/category/workstation" onClick={() => setIsMenuOpen(false)}>Workstations</Link>
        </nav>

        <div className="navbar-actions">
          <button className="icon-btn" onClick={() => navigate('/search')} aria-label="Search">
            <Search size={20} />
          </button>
          <button className="icon-btn" onClick={() => navigate(user ? '/dashboard' : '/auth')} aria-label="User Account">
            <User size={20} />
          </button>
          <button className="icon-btn cart-btn" onClick={() => navigate('/cart')} aria-label="Cart">
            <ShoppingCart size={20} />
            {cartItemsCount > 0 && <span className="cart-badge">{cartItemsCount}</span>}
          </button>
          <button className="icon-btn mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
