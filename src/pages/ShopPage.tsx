import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { Search, SlidersHorizontal, Sparkles } from 'lucide-react';

export const ShopPage: React.FC = () => {
  const {
    products,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery
  } = useShop();

  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('All');

  const categories = ['All', 'Skincare', 'Haircare', 'Body Wellness'];

  // Get sub-categories based on selected category
  const getSubCategories = () => {
    if (selectedCategory === 'Skincare') {
      return ['All', 'Shea butter', 'Body lotions', 'Body scrubs', 'Aloe vera gels'];
    }
    if (selectedCategory === 'Haircare') {
      return ['All', 'Hair growth oil', 'Herbal shampoo', 'Hair masks'];
    }
    if (selectedCategory === 'Body Wellness') {
      return ['All', 'Body oils', 'Bath and body care'];
    }
    return ['All'];
  };

  const subCategories = getSubCategories();

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSubCategory = selectedSubCategory === 'All' || product.subCategory.toLowerCase() === selectedSubCategory.toLowerCase();
    const matchesSearch = searchQuery === '' || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.subCategory.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSubCategory && matchesSearch;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // featured
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Header banner */}
      <div className="bg-[#fefae0] text-[#344e41] border border-[#dad7cd] rounded-3xl p-8 mb-10 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#b8860b] font-semibold">Varuune Collection</span>
          <h1 className="text-3xl font-serif font-bold mt-1 text-[#344e41]">
            {selectedCategory === 'All' ? 'Shop All Products' : `${selectedCategory} Collection`}
          </h1>
          <p className="text-xs text-neutral-600 mt-1">
            Pure Ugandan skincare, haircare and body wellness crafted for luminous beauty.
          </p>
        </div>
        <div className="w-full md:w-auto">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white border border-[#dad7cd] rounded-xl pl-10 pr-4 py-2.5 text-xs text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#344e41] w-full md:w-64 shadow-sm"
            />
          </div>
        </div>
      </div>

      {/* Main Categories Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-[#dad7cd]">
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setSelectedSubCategory('All');
              }}
              className={`px-5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-[#344e41] text-[#fefae0] shadow-md'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sorting */}
        <div className="flex items-center space-x-2">
          <SlidersHorizontal className="w-4 h-4 text-neutral-500" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-neutral-100 border border-neutral-300 rounded-xl px-3 py-2 text-xs font-medium text-neutral-700 focus:outline-none"
          >
            <option value="featured">Sort by: Featured</option>
            <option value="price-low">Price: Low to High (UGX)</option>
            <option value="price-high">Price: High to Low (UGX)</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {/* Sub-categories filter chips */}
      {subCategories.length > 1 && (
        <div className="flex flex-wrap gap-2 mb-8">
          {subCategories.map(sub => (
            <button
              key={sub}
              onClick={() => setSelectedSubCategory(sub)}
              className={`px-4 py-1.5 rounded-full text-xs transition-all ${
                selectedSubCategory === sub
                  ? 'bg-[#d4af37] text-white font-semibold shadow-sm'
                  : 'bg-white border border-[#dad7cd] text-neutral-600 hover:border-[#344e41]'
              }`}
            >
              {sub}
            </button>
          ))}
        </div>
      )}

      {/* Product Grid */}
      {sortedProducts.length === 0 ? (
        <div className="text-center py-20 bg-neutral-50 rounded-3xl border border-dashed border-neutral-300 space-y-3">
          <Sparkles className="w-12 h-12 text-neutral-300 mx-auto" />
          <h3 className="text-lg font-serif font-bold text-neutral-700">No products found</h3>
          <p className="text-xs text-neutral-500">Try adjusting your search or category filters.</p>
          <button
            onClick={() => { setSelectedCategory('All'); setSelectedSubCategory('All'); setSearchQuery(''); }}
            className="bg-[#344e41] text-[#fefae0] px-5 py-2 rounded-xl text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

    </div>
  );
};
