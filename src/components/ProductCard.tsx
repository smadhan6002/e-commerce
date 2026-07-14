import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../data/mockData';
import { useStore } from '../context/StoreContext';
import { ShoppingCart, Heart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  
  const isWishlisted = wishlist.some(item => item.id === product.id);

  return (
    <div className="card product-card">
      <Link to={`/product/${product.id}`} className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
        {product.discount && (
          <div className="product-badge discount">{product.discount}% OFF</div>
        )}
        {product.isNew && (
          <div className="product-badge new" style={{ top: product.discount ? '2.5rem' : '1rem' }}>NEW</div>
        )}
      </Link>
      <div className="product-info">
        <div className="product-brand">{product.brand} Series</div>
        <Link to={`/product/${product.id}`}>
          <h3 className="product-name">{product.name}</h3>
        </Link>
        <p className="product-specs-summary">
          {product.specs.processor} &bull; {product.specs.ram} &bull; {product.specs.storage}
        </p>
        <div className="product-price-row">
          <div className="product-price">
            <span className="current-price">₹{product.price.toLocaleString('en-IN')}</span>
            {product.originalPrice && (
              <span className="original-price">₹{product.originalPrice.toLocaleString('en-IN')}</span>
            )}
          </div>
        </div>
        <div className="product-actions">
          <button 
            className="btn-primary flex-1" 
            onClick={() => addToCart(product)}
            disabled={product.stock === 0}
          >
            <ShoppingCart size={18} />
            {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
          </button>
          <button 
            className={`btn-secondary icon-only ${isWishlisted ? 'wishlisted' : ''}`}
            onClick={() => toggleWishlist(product)}
            aria-label="Wishlist"
          >
            <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
