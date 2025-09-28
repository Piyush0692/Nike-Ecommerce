import React, { useState, useEffect } from 'react';
import { fetchProducts, searchProducts } from '../services/api';
import ProductCard from './ProductCard';

const ProductGrid = ({ selectedCategory, searchQuery }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      let productData;
      
      if (searchQuery) {
        productData = await searchProducts(searchQuery);
      } else {
        productData = await fetchProducts(selectedCategory);
      }
      
      setProducts(productData);
      setLoading(false);
    };

    loadProducts();
  }, [selectedCategory, searchQuery]);

  const getCategoryTitle = () => {
    if (searchQuery) {
      return `Search Results for "${searchQuery}"`;
    }
    
    switch (selectedCategory) {
      case 1:
        return "Men's Collection";
      case 2:
        return "Women's Collection";
      case 3:
        return "Kids' Collection";
      default:
        return "Just Do It";
    }
  };

  const getCategorySubtitle = () => {
    if (searchQuery) {
      return `Found ${products.length} products matching your search`;
    }
    
    switch (selectedCategory) {
      case 1:
        return "Discover the latest in men's athletic wear and lifestyle products.";
      case 2:
        return "Explore women's performance and style collections.";
      case 3:
        return "Fun and functional gear designed for kids.";
      default:
        return "Discover the latest in athletic wear and lifestyle products. Performance meets style in every piece.";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">
          {getCategoryTitle()}
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          {getCategorySubtitle()}
        </p>
      </div>

      {products.length === 0 && !loading && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <div className="w-24 h-24 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
          <p className="text-gray-600 text-lg mb-2">No products found</p>
          <p className="text-gray-500 text-sm">Try adjusting your search or browse different categories</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;