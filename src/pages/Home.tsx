import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import { categories } from '../data/mockData';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  const { products } = useStore();
  
  const trendingProducts = products.filter(p => p.isTrending).slice(0, 4);
  const newArrivals = products.filter(p => p.isNew).slice(0, 4);
  const heroProduct = products.find(p => p.id === 'zenith-book-pro-x') || products[0];

  return (
    <div className="home-page animate-fade-in">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-title">{heroProduct?.name}</h1>
            <p className="hero-subtitle">{heroProduct?.description}</p>
            <div className="hero-specs">
              <div className="spec-item">
                <span className="spec-value">{heroProduct?.specs.battery}</span>
                <span className="spec-label">Battery</span>
              </div>
              <div className="spec-item">
                <span className="spec-value">{heroProduct?.specs.weight}</span>
                <span className="spec-label">Weight</span>
              </div>
              <div className="spec-item">
                <span className="spec-value">{heroProduct?.specs.display.split(' ')[1]}</span>
                <span className="spec-label">Display</span>
              </div>
            </div>
            <div className="hero-actions">
              <Link to={`/product/${heroProduct?.id}`} className="btn-primary">
                Shop the {heroProduct?.brand} <ArrowRight size={18} />
              </Link>
              <Link to="/products" className="btn-secondary">
                Browse All
              </Link>
            </div>
          </div>
          <div className="hero-image-container animate-slide-up">
            <img src={heroProduct?.image} alt={heroProduct?.name} className="hero-image" />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories-section container section-padding">
        <h2 className="section-title">Shop by Category</h2>
        <p className="section-subtitle">Find the machine that fits your workflow.</p>
        <div className="category-grid">
          {categories.map((cat, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              key={cat.id}
            >
              <Link to={`/category/${cat.id}`} className="category-card card">
                <h3>{cat.name}</h3>
                <p>{cat.description}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trending Products */}
      <section className="products-section container section-padding">
        <div className="section-header">
          <h2 className="section-title">Spotlight offers, ending soon</h2>
          <Link to="/products" className="btn-ghost">All deals &rarr;</Link>
        </div>
        <div className="product-grid">
          {trendingProducts.map((product, index) => (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              key={product.id}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Feature Banner */}
      <section className="feature-banner section-padding">
        <div className="container feature-container text-center">
          <h2 className="feature-title">Curated for the modern professional.</h2>
          <Link to="/products" className="btn-primary" style={{ marginTop: '2rem' }}>
            Browse all products &rarr;
          </Link>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="products-section container section-padding">
        <div className="section-header">
          <h2 className="section-title">New arrivals</h2>
          <Link to="/products" className="btn-ghost">View all &rarr;</Link>
        </div>
        <div className="product-grid">
          {newArrivals.map((product, index) => (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              key={product.id}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
