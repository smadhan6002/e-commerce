import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ShoppingCart, Heart, ChevronRight, Check, Package, RotateCcw, ShieldCheck } from 'lucide-react';
import { categories } from '../data/mockData';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, toggleWishlist, wishlist } = useStore();
  
  const product = products.find(p => p.id === id);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="container section-padding text-center">
        <h2>Product not found</h2>
        <Link to="/products" className="btn-primary" style={{ marginTop: '1rem' }}>Back to Shop</Link>
      </div>
    );
  }

  const isWishlisted = wishlist.some(item => item.id === product.id);
  const categoryName = categories.find(c => c.id === product.category)?.name;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/checkout');
  };

  return (
    <div className="product-details-page animate-fade-in container section-padding">
      <div className="breadcrumb">
        <Link to="/">Home</Link>
        <ChevronRight size={14} />
        <Link to="/products">Shop</Link>
        <ChevronRight size={14} />
        <Link to={`/category/${product.category}`}>{categoryName}</Link>
        <ChevronRight size={14} />
        <span>{product.name}</span>
      </div>

      <div className="product-details-grid">
        {/* Images */}
        <div className="product-images">
          <div className="main-image-container">
            <img src={product.image} alt={product.name} className="main-image" />
            {product.discount && <div className="product-badge discount">{product.discount}% OFF</div>}
          </div>
        </div>

        {/* Info */}
        <div className="product-info-detailed">
          <div className="product-brand">{product.brand} Series</div>
          <h1 className="product-title">{product.name}</h1>
          
          <div className="product-rating">
            <span className="stars">{'★'.repeat(Math.floor(product.rating))}</span>
            <span className="rating-value">{product.rating}</span>
            <span className="reviews-count">({product.reviews} reviews)</span>
          </div>

          <div className="product-price-section">
            <span className="current-price large">₹{product.price.toLocaleString('en-IN')}</span>
            {product.originalPrice && (
              <span className="original-price large">₹{product.originalPrice.toLocaleString('en-IN')}</span>
            )}
            <p className="taxes-info">Inclusive of all taxes</p>
          </div>

          <p className="product-description">{product.description}</p>

          <div className="product-features-list">
            {product.features.map((feature, idx) => (
              <div key={idx} className="feature-item">
                <Check size={16} className="feature-icon" />
                <span>{feature}</span>
              </div>
            ))}
          </div>

          <div className="product-stock-status">
            {product.stock > 0 ? (
              <span className="in-stock">In Stock ({product.stock} available)</span>
            ) : (
              <span className="out-of-stock">Out of Stock</span>
            )}
          </div>

          {product.stock > 0 && (
            <div className="add-to-cart-section">
              <div className="quantity-selector">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}>+</button>
              </div>
              <div className="action-buttons">
                <button className="btn-secondary" onClick={handleAddToCart}>
                  <ShoppingCart size={18} /> Add to Cart
                </button>
                <button className="btn-primary" onClick={handleBuyNow}>
                  Buy Now
                </button>
                <button 
                  className={`btn-secondary icon-only ${isWishlisted ? 'wishlisted' : ''}`}
                  onClick={() => toggleWishlist(product)}
                >
                  <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} />
                </button>
              </div>
            </div>
          )}

          <div className="trust-badges">
            <div className="trust-badge">
              <Package size={20} />
              <span>Free Express Delivery</span>
            </div>
            <div className="trust-badge">
              <RotateCcw size={20} />
              <span>10-Day Returns</span>
            </div>
            <div className="trust-badge">
              <ShieldCheck size={20} />
              <span>2 Year Warranty</span>
            </div>
          </div>
        </div>
      </div>

      {/* Specifications */}
      <div className="product-specifications section-padding">
        <h2 className="section-title">Technical Specifications</h2>
        <div className="specs-grid">
          {Object.entries(product.specs).map(([key, value]) => (
            <div key={key} className="spec-row">
              <div className="spec-key">{key.charAt(0).toUpperCase() + key.slice(1)}</div>
              <div className="spec-val">{value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
