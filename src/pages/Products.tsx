import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';
import { Filter, SlidersHorizontal, ChevronRight } from 'lucide-react';
import { categories, brands } from '../data/mockData';

const Products = () => {
  const { category } = useParams<{ category?: string }>();
  const { products } = useStore();
  
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [sortOption, setSortOption] = useState<string>('featured');
  const [showFilters, setShowFilters] = useState(false);

  // Reset filters when category changes
  useEffect(() => {
    setSelectedBrands([]);
  }, [category]);

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const filteredProducts = useMemo(() => {
    let result = products;
    
    // Filter by category
    if (category) {
      result = result.filter(p => p.category === category);
    }
    
    // Filter by brand
    if (selectedBrands.length > 0) {
      result = result.filter(p => selectedBrands.includes(p.brand));
    }
    
    // Sort
    switch (sortOption) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => (b.isNew === a.isNew) ? 0 : b.isNew ? 1 : -1);
        break;
      default: // featured
        result.sort((a, b) => (b.isTrending === a.isTrending) ? 0 : b.isTrending ? 1 : -1);
    }
    
    return result;
  }, [products, category, selectedBrands, sortOption]);

  const currentCategoryName = category ? categories.find(c => c.id === category)?.name : 'All Laptops';

  return (
    <div className="products-page animate-fade-in container section-padding">
      <div className="breadcrumb">
        <Link to="/">Home</Link>
        <ChevronRight size={14} />
        <span>{currentCategoryName}</span>
      </div>

      <div className="products-header">
        <h1 className="section-title">{currentCategoryName}</h1>
        
        <div className="products-controls">
          <button 
            className="btn-secondary filter-toggle-btn"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter size={18} />
            Filters
          </button>
          
          <div className="sort-control">
            <SlidersHorizontal size={18} />
            <select 
              value={sortOption} 
              onChange={(e) => setSortOption(e.target.value)}
              className="input-field sort-select"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      <div className="products-layout">
        {/* Sidebar Filters */}
        <aside className={`products-sidebar ${showFilters ? 'active' : ''}`}>
          <div className="filter-group">
            <h3 className="filter-title">Brands</h3>
            <div className="filter-options">
              {brands.map(brand => (
                <label key={brand} className="checkbox-label">
                  <input 
                    type="checkbox" 
                    checked={selectedBrands.includes(brand)}
                    onChange={() => toggleBrand(brand)}
                  />
                  <span>{brand}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="products-main">
          {filteredProducts.length === 0 ? (
            <div className="empty-state">
              <h3>No products found</h3>
              <p>Try adjusting your filters or browse another category.</p>
              <button className="btn-primary" onClick={() => setSelectedBrands([])}>
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product, index) => (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  key={product.id}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Products;
