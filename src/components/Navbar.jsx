import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { ShoppingBag, Menu, Search, Zap } from 'lucide-react';
import { toggleCart } from '../store/cartSlice';

const Navbar = ({ onCategoryChange, onSearch, selectedCategory }) => {
  const { itemCount } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    if (e.key === 'Enter' && e.target.value.trim()) {
      onSearch(e.target.value.trim());
      navigate('/');
    }
  };

  const handleCategoryClick = (category) => {
    onCategoryChange(category);
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left side - Nike Logo */}
          <div className="flex items-center">
            <Link 
              to="/" 
              className="flex items-center space-x-2 text-2xl font-bold text-black transition-colors hover:text-gray-700"
              onClick={() => onCategoryChange(null)}
            >
              <span>NIKE</span>
            </Link>
          </div>

          {/* Center - Navigation */}
          <div className="items-center hidden space-x-8 md:flex">
            <button
              onClick={() => handleCategoryClick(1)}
              className={`font-medium transition-colors ${
                selectedCategory === 1 ? 'text-black border-b-2 border-black pb-1' : 'text-gray-700 hover:text-black'
              }`}
            >
              Men
            </button>
            <button
              onClick={() => handleCategoryClick(2)}
              className={`font-medium transition-colors ${
                selectedCategory === 2 ? 'text-black border-b-2 border-black pb-1' : 'text-gray-700 hover:text-black'
              }`}
            >
              Women
            </button>
            <button
              onClick={() => handleCategoryClick(3)}
              className={`font-medium transition-colors ${
                selectedCategory === 3 ? 'text-black border-b-2 border-black pb-1' : 'text-gray-700 hover:text-black'
              }`}
            >
              Kids
            </button>
            <button
              onClick={() => handleCategoryClick(null)}
              className={`font-medium transition-colors ${
                selectedCategory === null ? 'text-black border-b-2 border-black pb-1' : 'text-gray-700 hover:text-black'
              }`}
            >
              All
            </button>
          </div>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            <div className="items-center hidden w-64 px-4 py-2 bg-gray-100 rounded-full md:flex">
              <Search className="w-4 h-4 mr-2 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                className="flex-1 text-sm bg-transparent outline-none"
                onKeyPress={handleSearch}
              />
            </div>
            
            <button
              onClick={() => dispatch(toggleCart())}
              className="relative p-2 transition-colors rounded-full hover:bg-gray-100"
            >
              <ShoppingBag className="w-6 h-6 text-black" />
              {itemCount > 0 && (
                <span className="absolute flex items-center justify-center w-5 h-5 text-xs font-medium text-white bg-red-600 rounded-full -top-1 -right-1">
                  {itemCount}
                </span>
              )}
            </button>

            <button className="p-2 transition-colors rounded-full md:hidden hover:bg-gray-100">
              <Menu className="w-6 h-6 text-black" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="py-3 border-t border-gray-100 md:hidden">
          <div className="flex items-center px-4 py-2 mb-3 bg-gray-100 rounded-full">
            <Search className="w-4 h-4 mr-2 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              className="flex-1 text-sm bg-transparent outline-none"
              onKeyPress={handleSearch}
            />
          </div>
          <div className="flex justify-around">
            <button
              onClick={() => handleCategoryClick(1)}
              className={`font-medium transition-colors ${
                selectedCategory === 1 ? 'text-black' : 'text-gray-700'
              }`}
            >
              Men
            </button>
            <button
              onClick={() => handleCategoryClick(2)}
              className={`font-medium transition-colors ${
                selectedCategory === 2 ? 'text-black' : 'text-gray-700'
              }`}
            >
              Women
            </button>
            <button
              onClick={() => handleCategoryClick(3)}
              className={`font-medium transition-colors ${
                selectedCategory === 3 ? 'text-black' : 'text-gray-700'
              }`}
            >
              Kids
            </button>
            <button
              onClick={() => handleCategoryClick(null)}
              className={`font-medium transition-colors ${
                selectedCategory === null ? 'text-black' : 'text-gray-700'
              }`}
            >
              All
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;