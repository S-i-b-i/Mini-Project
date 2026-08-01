import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, ArrowRight, Sparkles, TrendingUp, Compass, ShoppingBag } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { Product } from '../../types';

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, setSearchOpen, products, formatPrice, navigateTo } = useShop();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when search overlay is opened
  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isSearchOpen]);

  // Handle keyboard shortcuts (Escape to close)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, setSearchOpen]);

  // Handle searching products matching name, brand, subcategory, and tags
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const lowerQuery = query.toLowerCase().trim();
    const filtered = products.filter((product) => {
      const nameMatch = product.name?.toLowerCase().includes(lowerQuery);
      const brandMatch = product.brand?.toLowerCase().includes(lowerQuery);
      const subcatMatch = product.subcategory?.toLowerCase().includes(lowerQuery);
      const tagMatch = product.tags?.some((tag) => tag.toLowerCase().includes(lowerQuery));
      return nameMatch || brandMatch || subcatMatch || tagMatch;
    });

    setResults(filtered.slice(0, 6)); // Display top 6 matches for refined aesthetic spacing
  }, [query, products]);

  if (!isSearchOpen) return null;

  const trendingSearches = [
    'Cashmere Overcoat',
    'Extrait de Parfum',
    'Vibram Runners',
    'Leather Bag',
    'Silk Trench'
  ];

  const quickCategories = [
    { id: 'clothing', label: 'Clothing', count: products.filter(p => p.category === 'clothing').length },
    { id: 'sneakers', label: 'Sneakers', count: products.filter(p => p.category === 'sneakers').length },
    { id: 'perfumes', label: 'Perfumes', count: products.filter(p => p.category === 'perfumes').length },
    { id: 'accessories', label: 'Accessories', count: products.filter(p => p.category === 'accessories').length }
  ];

  const handleProductClick = (productId: string) => {
    navigateTo('product-detail', productId);
    setSearchOpen(false);
    setQuery('');
  };

  const handleSuggestionClick = (keyword: string) => {
    setQuery(keyword);
  };

  const handleCategoryClick = (catId: string) => {
    // Set appropriate filter in store and navigate
    navigateTo('shop');
    setSearchOpen(false);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex flex-col justify-start bg-[#FAF8F5]/98 dark:bg-neutral-950/98 backdrop-blur-xl">
        
        {/* Search Header Container */}
        <div className="border-b border-neutral-200/60 dark:border-neutral-800/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 flex items-center justify-between gap-4">
            
            {/* Logo indicator */}
            <div className="hidden md:flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.3em] text-[#C5A059]">
              <Sparkles className="w-3.5 h-3.5" /> ATELIER SEARCH
            </div>

            {/* Main Search Input Form */}
            <div className="flex-1 max-w-2xl relative">
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search the Maison catalog..."
                className="w-full bg-transparent border-b border-neutral-400 dark:border-neutral-600 focus:border-[#C5A059] dark:focus:border-[#D4AF37] text-xl md:text-2xl font-serif text-neutral-900 dark:text-neutral-100 outline-none pb-2 pr-10 transition-colors"
              />
              <Search className="absolute right-0 top-1 w-6 h-6 text-neutral-400 dark:text-neutral-500" />
            </div>

            {/* Close Trigger */}
            <button
              onClick={() => {
                setSearchOpen(false);
                setQuery('');
              }}
              className="h-10 w-10 flex items-center justify-center rounded-full hover:bg-neutral-200/60 dark:hover:bg-neutral-800/60 text-neutral-500 hover:text-neutral-950 dark:hover:text-neutral-100 cursor-pointer transition-all"
              title="Close Search"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Content Panel */}
        <div className="flex-1 overflow-y-auto py-8 md:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16">
            
            {/* Left Column: Quick Navigation & Suggestions (Cols 4) */}
            <div className="lg:col-span-4 space-y-8">
              
              {/* 1. Popular Categories */}
              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#C5A059] mb-4 flex items-center gap-2">
                  <Compass className="w-3.5 h-3.5" /> Browse Collections
                </h3>
                <div className="space-y-2">
                  {quickCategories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleCategoryClick(cat.id)}
                      className="w-full flex items-center justify-between p-3 rounded-xl bg-neutral-100/60 dark:bg-neutral-900/60 border border-neutral-200/30 dark:border-neutral-800/30 hover:bg-[#C5A059]/10 hover:border-[#C5A059]/30 transition-all text-left group cursor-pointer"
                    >
                      <span className="text-xs font-semibold uppercase tracking-wider text-neutral-800 dark:text-neutral-200 group-hover:text-[#C5A059]">
                        {cat.label}
                      </span>
                      <span className="text-[10px] text-neutral-500 dark:text-neutral-400">
                        {cat.count} items
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Trending Queries */}
              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#C5A059] mb-4 flex items-center gap-2">
                  <TrendingUp className="w-3.5 h-3.5" /> Trending Searches
                </h3>
                <div className="flex flex-wrap gap-2">
                  {trendingSearches.map((keyword) => (
                    <button
                      key={keyword}
                      onClick={() => handleSuggestionClick(keyword)}
                      className="px-3.5 py-1.5 text-xs rounded-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:border-[#C5A059] dark:hover:border-[#D4AF37] hover:text-[#C5A059] dark:hover:text-[#D4AF37] transition-all cursor-pointer"
                    >
                      {keyword}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Live Results Display (Cols 8) */}
            <div className="lg:col-span-8">
              <div className="min-h-[250px]">
                
                {query.trim() === '' ? (
                  /* Idle Welcome State */
                  <div className="h-full flex flex-col justify-center items-center text-center py-10 opacity-70">
                    <ShoppingBag className="w-12 h-12 text-neutral-300 dark:text-neutral-700 mb-4 stroke-[1.2]" />
                    <h4 className="text-base font-serif font-medium text-neutral-800 dark:text-neutral-200">
                      Looking for something exquisite?
                    </h4>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-md mt-1.5 leading-relaxed">
                      Begin typing above to search the ATELIER digital salon for cashmere garments, high-performance sneakers, master perfumes, and leather accessories.
                    </p>
                  </div>
                ) : results.length > 0 ? (
                  /* Search Results Found */
                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#C5A059]">
                        Matching Creations ({results.length})
                      </h3>
                      <span className="text-[10px] text-neutral-400">
                        Press Enter to see all
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {results.map((product) => (
                        <div
                          key={product.id}
                          onClick={() => handleProductClick(product.id)}
                          className="flex gap-4 p-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl hover:border-[#C5A059] dark:hover:border-[#D4AF37] cursor-pointer transition-all hover:shadow-xs group"
                        >
                          <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-neutral-100 dark:bg-neutral-950 relative">
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>

                          <div className="flex flex-col justify-center flex-1 min-w-0">
                            <span className="text-[9px] font-extrabold uppercase tracking-wider text-[#C5A059]">
                              {product.brand}
                            </span>
                            <h4 className="text-xs font-serif font-bold text-neutral-900 dark:text-neutral-100 truncate group-hover:text-[#C5A059] transition-colors mt-0.5">
                              {product.name}
                            </h4>
                            <p className="text-[10px] text-neutral-500 dark:text-neutral-400 capitalize mt-0.5">
                              {product.subcategory}
                            </p>
                            <span className="text-xs font-bold text-neutral-900 dark:text-neutral-100 mt-1.5">
                              {formatPrice(product.price)}
                            </span>
                          </div>

                          <div className="flex items-center justify-center text-neutral-400 group-hover:text-[#C5A059] transition-colors px-2">
                            <ArrowRight className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* No Matching Results Found */
                  <div className="h-full flex flex-col justify-center items-center text-center py-10">
                    <div className="w-12 h-12 rounded-full bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center text-neutral-400 dark:text-neutral-600 mb-4">
                      <Search className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-serif font-medium text-neutral-800 dark:text-neutral-200">
                      No matches in the salon
                    </h4>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-xs mt-1 leading-relaxed">
                      We couldn't find any creations matching &ldquo;{query}&rdquo;. Check spelling, try a category, or scan via our Concierge Support.
                    </p>
                  </div>
                )}

              </div>
            </div>

          </div>
        </div>

      </div>
    </AnimatePresence>
  );
};
