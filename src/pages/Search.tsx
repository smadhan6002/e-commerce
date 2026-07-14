import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import { Search as SearchIcon } from 'lucide-react';
import { motion } from 'framer-motion';

const Search = () => {
  const { products } = useStore();
  const [query, setQuery] = useState('');

  const searchResults = query.trim() === '' 
    ? [] 
    : products.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) || 
        p.brand.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase())
      );

  return (
    <div className="search-page container section-padding animate-fade-in">
      <div style={{ maxWidth: '600px', margin: '0 auto 4rem' }}>
        <h1 className="section-title text-center" style={{ marginBottom: '1.5rem' }}>Search Products</h1>
        <div style={{ position: 'relative' }}>
          <SearchIcon size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
          <input 
            type="text" 
            className="input-field" 
            style={{ paddingLeft: '3rem', fontSize: '1.1rem' }}
            placeholder="Search for laptops, brands, specs..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
        </div>
      </div>

      {query && (
        <div>
          <h3 style={{ marginBottom: '2rem' }}>
            {searchResults.length} results found for "{query}"
          </h3>
          
          {searchResults.length > 0 ? (
            <div className="product-grid">
              {searchResults.map((product, index) => (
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
          ) : (
            <div className="empty-state">
              <h3>No products found</h3>
              <p>We couldn't find any products matching your search.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Search;
