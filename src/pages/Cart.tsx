import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Trash2, ChevronRight, ShoppingBag, ArrowRight } from 'lucide-react';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, cartTotal } = useStore();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="cart-page container section-padding text-center animate-fade-in">
        <div className="empty-state" style={{ padding: '4rem 1rem' }}>
          <ShoppingBag size={48} style={{ margin: '0 auto 1rem', color: 'var(--text-tertiary)' }} />
          <h2 style={{ marginBottom: '1rem' }}>Your cart is empty</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            Looks like you haven't added any premium laptops to your cart yet.
          </p>
          <button className="btn-primary" onClick={() => navigate('/products')}>
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page container section-padding animate-fade-in">
      <div className="breadcrumb">
        <Link to="/">Home</Link>
        <ChevronRight size={14} />
        <span>Shopping Cart</span>
      </div>

      <h1 className="section-title">Shopping Cart</h1>
      
      <div className="cart-layout">
        <div className="cart-items">
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-img" />
              <div className="cart-item-details">
                <Link to={`/product/${item.id}`} className="cart-item-name">{item.name}</Link>
                <div className="cart-item-brand">{item.brand}</div>
                <div className="cart-item-price">₹{item.price.toLocaleString('en-IN')}</div>
              </div>
              <div className="cart-item-actions">
                <div className="quantity-selector small">
                  <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, Math.min(item.stock, item.quantity + 1))}>+</button>
                </div>
                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3 style={{ marginBottom: '1.5rem' }}>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{cartTotal.toLocaleString('en-IN')}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span style={{ color: 'var(--success-color)' }}>Free</span>
          </div>
          <div className="summary-row">
            <span>Estimated GST</span>
            <span>Included</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>₹{cartTotal.toLocaleString('en-IN')}</span>
          </div>
          <button className="btn-primary" style={{ width: '100%' }} onClick={() => navigate('/checkout')}>
            Proceed to Checkout <ArrowRight size={18} />
          </button>
          <div className="secure-checkout-note">
            Secure checkout powered by Kinetic.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
