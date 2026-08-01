import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Filter, 
  X, 
  Grid3X3, 
  Grid2X2, 
  LayoutGrid,
  RotateCcw, 
  Check, 
  Search as SearchIcon,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from '../common/ProductCard';
import { ProductSkeleton } from '../common/ProductSkeleton';
import { CategoryId } from '../../types';

export const ShopPage: React.FC = () => {
  const { 
    filteredProducts, 
    filters, 
    updateFilter, 
    resetFilters, 
    formatPrice,
    products 
  } = useShop();

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [gridColumns, setGridColumns] = useState<2 | 3 | 4>(4);
  const [infiniteScroll, setInfiniteScroll] = useState(false);
  const [displayCount, setDisplayCount] = useState(8);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const observerTarget = useRef<HTMLDivElement>(null);

  // Available Filter Options
  const categories: { id: CategoryId; label: string }[] = [
    { id: 'all', label: 'All Collections' },
    { id: 'clothing', label: 'Clothing' },
    { id: 'sneakers', label: 'Sneakers' },
    { id: 'perfumes', label: 'Perfumes' },
    { id: 'accessories', label: 'Accessories' }
  ];

  const subcategoriesMap: Record<string, string[]> = {
    clothing: ['Coats & Jackets', 'Dresses & Trench', 'Knitwear', 'Trousers', 'Shirts & Blouses'],
    sneakers: ['Low-Top Sneakers', 'Court Sneakers', 'High-Top Sneakers', 'Vibram® Runners'],
    perfumes: ['Haute Perfumery', 'Woody & Warm', 'Fresh & Green', 'Extrait Flacons'],
    accessories: ['Bags & Totes', 'Fine Jewelry', 'Eyewear', 'Watches', 'Leather Goods']
  };

  const allColors = ['Oatmeal Beige', 'Charcoal Black', 'Ivory White', 'Raw Indigo', 'Warm Cognac Leather', '18K Yellow Gold'];
  const allSizes = ['36 (XS)', '38 (S)', '40 (M)', '42 (L)', 'EU 41', 'EU 42', '50ml', '100ml'];

  // Simulate loading skeleton on filter change for smooth polish
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [filters.category, filters.subcategory, filters.searchQuery, filters.sortBy, filters.maxPrice, filters.inStockOnly]);

  // Handle color toggle
  const handleColorToggle = (colorName: string) => {
    const exists = filters.selectedColors.includes(colorName);
    if (exists) {
      updateFilter('selectedColors', filters.selectedColors.filter((c) => c !== colorName));
    } else {
      updateFilter('selectedColors', [...filters.selectedColors, colorName]);
    }
  };

  // Handle size toggle
  const handleSizeToggle = (sizeName: string) => {
    const exists = filters.selectedSizes.includes(sizeName);
    if (exists) {
      updateFilter('selectedSizes', filters.selectedSizes.filter((s) => s !== sizeName));
    } else {
      updateFilter('selectedSizes', [...filters.selectedSizes, sizeName]);
    }
  };

  // IntersectionObserver for Auto Infinite Scroll
  const loadMore = useCallback(() => {
    if (displayCount < filteredProducts.length) {
      setIsLoading(true);
      setTimeout(() => {
        setDisplayCount((prev) => Math.min(prev + 4, filteredProducts.length));
        setIsLoading(false);
      }, 400);
    }
  }, [displayCount, filteredProducts.length]);

  useEffect(() => {
    if (!infiniteScroll) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && displayCount < filteredProducts.length && !isLoading) {
          loadMore();
        }
      },
      { threshold: 0.5 }
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [infiniteScroll, displayCount, filteredProducts.length, isLoading, loadMore]);

  // Pagination Math
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;
  const paginatedProducts = infiniteScroll 
    ? filteredProducts.slice(0, displayCount) 
    : filteredProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const activeFilterCount = 
    (filters.category !== 'all' ? 1 : 0) +
    (filters.subcategory ? 1 : 0) +
    filters.selectedColors.length +
    filters.selectedSizes.length +
    filters.selectedBrands.length +
    (filters.inStockOnly ? 1 : 0) +
    (filters.searchQuery ? 1 : 0);

  return (
    <div className="bg-[#FAF8F5] dark:bg-neutral-950 min-h-screen py-8 md:py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Breadcrumb & Title */}
        <div className="mb-8 border-b border-neutral-200/80 dark:border-neutral-800 pb-6">
          <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-2">
            <span>Home</span>
            <span>/</span>
            <span className="text-[#C5A059] font-bold">Flagship Catalogue</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-5xl font-serif font-bold text-neutral-900 dark:text-neutral-100 tracking-tight">
                {filters.category === 'all' ? 'The Complete ATELIER Archive' : `${filters.category.toUpperCase()} Collection`}
              </h1>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                Showing {filteredProducts.length} handcrafted haute creations
              </p>
            </div>

            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Mobile Filter Button */}
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden py-2.5 px-4 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 text-xs font-bold uppercase tracking-wider rounded-xl flex items-center gap-2 cursor-pointer shadow-sm"
              >
                <Filter className="w-4 h-4 text-[#C5A059]" /> Refine ({activeFilterCount})
              </button>

              {/* Grid Column Switcher (Desktop) */}
              <div className="hidden sm:flex items-center gap-1 p-1 bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-800 rounded-xl shadow-xs">
                <button
                  onClick={() => setGridColumns(2)}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${gridColumns === 2 ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950' : 'text-neutral-500 hover:text-black dark:hover:text-white'}`}
                  title="2 Columns"
                >
                  <Grid2X2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setGridColumns(3)}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${gridColumns === 3 ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950' : 'text-neutral-500 hover:text-black dark:hover:text-white'}`}
                  title="3 Columns"
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setGridColumns(4)}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${gridColumns === 4 ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950' : 'text-neutral-500 hover:text-black dark:hover:text-white'}`}
                  title="4 Columns"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
              </div>

              {/* Sorting Dropdown */}
              <div className="relative">
                <select
                  value={filters.sortBy}
                  onChange={(e) => updateFilter('sortBy', e.target.value as any)}
                  className="py-2.5 px-4 bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-800 rounded-xl text-xs font-semibold text-neutral-800 dark:text-neutral-200 outline-none focus:border-[#C5A059] cursor-pointer shadow-xs"
                >
                  <option value="featured">Sort by: Curated Featured</option>
                  <option value="newest">Sort by: Newest Drops</option>
                  <option value="price-asc">Sort by: Price (Low to High)</option>
                  <option value="price-desc">Sort by: Price (High to Low)</option>
                  <option value="rating">Sort by: Highest Rated</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Active Filter Chips Bar */}
        {activeFilterCount > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-8 p-3.5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs">
            <span className="text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mr-2">Active Filters:</span>
            
            {filters.searchQuery && (
              <span className="px-3 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 text-xs font-semibold rounded-full flex items-center gap-1.5 border border-neutral-300 dark:border-neutral-700">
                Search: "{filters.searchQuery}"
                <X className="w-3.5 h-3.5 cursor-pointer hover:text-red-500" onClick={() => updateFilter('searchQuery', '')} />
              </span>
            )}
            
            {filters.category !== 'all' && (
              <span className="px-3 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 text-xs font-semibold rounded-full flex items-center gap-1.5 border border-neutral-300 dark:border-neutral-700">
                Category: {filters.category}
                <X className="w-3.5 h-3.5 cursor-pointer hover:text-red-500" onClick={() => updateFilter('category', 'all')} />
              </span>
            )}
            
            {filters.subcategory && (
              <span className="px-3 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 text-xs font-semibold rounded-full flex items-center gap-1.5 border border-neutral-300 dark:border-neutral-700">
                Sub: {filters.subcategory}
                <X className="w-3.5 h-3.5 cursor-pointer hover:text-red-500" onClick={() => updateFilter('subcategory', '')} />
              </span>
            )}
            
            {filters.selectedColors.map((col) => (
              <span key={col} className="px-3 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 text-xs font-semibold rounded-full flex items-center gap-1.5 border border-neutral-300 dark:border-neutral-700">
                Color: {col}
                <X className="w-3.5 h-3.5 cursor-pointer hover:text-red-500" onClick={() => handleColorToggle(col)} />
              </span>
            ))}
            
            {filters.selectedSizes.map((sz) => (
              <span key={sz} className="px-3 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 text-xs font-semibold rounded-full flex items-center gap-1.5 border border-neutral-300 dark:border-neutral-700">
                Size: {sz}
                <X className="w-3.5 h-3.5 cursor-pointer hover:text-red-500" onClick={() => handleSizeToggle(sz)} />
              </span>
            ))}

            <button
              onClick={resetFilters}
              className="text-xs font-bold text-[#8B263E] dark:text-rose-400 hover:underline ml-auto flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Clear All Filters
            </button>
          </div>
        )}

        {/* Main Grid + Sidebar Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Desktop Left Filter Sidebar */}
          <div className="hidden lg:block lg:col-span-3 space-y-8 pr-4 border-r border-neutral-200/80 dark:border-neutral-800">
            
            {/* Search Input Filter */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200 mb-2">Search Catalog</label>
              <div className="relative">
                <input
                  type="text"
                  value={filters.searchQuery}
                  onChange={(e) => updateFilter('searchQuery', e.target.value)}
                  placeholder="Filter by keyword or SKU..."
                  className="w-full pl-9 pr-4 py-2.5 bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-800 focus:border-[#C5A059] dark:focus:border-[#D4AF37] rounded-xl text-xs text-neutral-900 dark:text-neutral-100 outline-none shadow-xs"
                />
                <SearchIcon className="w-4 h-4 text-neutral-400 dark:text-neutral-500 absolute left-3 top-3" />
                {filters.searchQuery && (
                  <button 
                    onClick={() => updateFilter('searchQuery', '')}
                    className="absolute right-3 top-3 text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Department Categories List */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#C5A059] mb-3">
                Categories
              </h3>
              <ul className="space-y-1.5">
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <button
                      onClick={() => {
                        updateFilter('category', cat.id);
                        updateFilter('subcategory', '');
                      }}
                      className={`w-full text-left py-2 px-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-between cursor-pointer ${
                        filters.category === cat.id 
                          ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950 shadow-sm' 
                          : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200/60 dark:hover:bg-neutral-800/60'
                      }`}
                    >
                      <span>{cat.label}</span>
                      {filters.category === cat.id && <Check className="w-3.5 h-3.5 text-[#C5A059]" />}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Subcategories */}
            {filters.category !== 'all' && subcategoriesMap[filters.category] && (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-800 dark:text-neutral-200 mb-3">
                  Sub-Departments
                </h3>
                <div className="space-y-1 pl-1">
                  {subcategoriesMap[filters.category].map((sub) => (
                    <button
                      key={sub}
                      onClick={() => updateFilter('subcategory', filters.subcategory === sub ? '' : sub)}
                      className={`w-full text-left py-1.5 px-3 text-xs rounded-lg transition-colors cursor-pointer ${
                        filters.subcategory === sub 
                          ? 'font-bold text-[#C5A059] dark:text-[#D4AF37] bg-neutral-200/60 dark:bg-neutral-800' 
                          : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                      }`}
                    >
                      • {sub}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Price Range Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-800 dark:text-neutral-200">
                  Price Limit
                </h3>
                <span className="text-xs font-bold font-mono text-[#C5A059]">
                  {formatPrice(filters.maxPrice)}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={3000}
                step={50}
                value={filters.maxPrice}
                onChange={(e) => updateFilter('maxPrice', Number(e.target.value))}
                className="w-full accent-[#C5A059] cursor-pointer"
              />
            </div>

            {/* Color Swatches Filters */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-800 dark:text-neutral-200 mb-3">
                Select Shade
              </h3>
              <div className="space-y-1.5">
                {allColors.map((col) => {
                  const isChecked = filters.selectedColors.includes(col);
                  return (
                    <button
                      key={col}
                      onClick={() => handleColorToggle(col)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between border transition-all cursor-pointer ${
                        isChecked 
                          ? 'border-neutral-900 dark:border-neutral-100 bg-neutral-100 dark:bg-neutral-800 font-bold text-neutral-900 dark:text-neutral-100' 
                          : 'border-transparent text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200/40 dark:hover:bg-neutral-800/40'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="w-3.5 h-3.5 rounded-full border border-neutral-300 dark:border-neutral-700 bg-neutral-400" />
                        {col}
                      </span>
                      {isChecked && <Check className="w-3.5 h-3.5 text-[#C5A059]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selector Filters */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-800 dark:text-neutral-200 mb-3">
                Size
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {allSizes.map((sz) => {
                  const isChecked = filters.selectedSizes.includes(sz);
                  return (
                    <button
                      key={sz}
                      onClick={() => handleSizeToggle(sz)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                        isChecked 
                          ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950 border-neutral-900 dark:border-neutral-100' 
                          : 'bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border-neutral-300 dark:border-neutral-800 hover:border-neutral-500'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* In Stock Toggle */}
            <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.inStockOnly}
                  onChange={(e) => updateFilter('inStockOnly', e.target.checked)}
                  className="rounded accent-[#C5A059] w-4 h-4 cursor-pointer"
                />
                <span className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">Immediate Dispatch Only</span>
              </label>
            </div>

          </div>

          {/* Right Product Grid Area */}
          <div className="lg:col-span-9">
            
            {/* Loading Skeleton Grid or Actual Products */}
            {isLoading ? (
              <div className={`grid gap-6 ${
                gridColumns === 2 
                  ? 'grid-cols-1 sm:grid-cols-2' 
                  : gridColumns === 3
                  ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3'
                  : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4'
              }`}>
                {Array.from({ length: 8 }).map((_, i) => (
                  <ProductSkeleton key={i} />
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="py-20 text-center bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-8 space-y-4 shadow-sm">
                <Sparkles className="w-12 h-12 text-[#C5A059] mx-auto animate-pulse" />
                <h3 className="text-2xl font-serif font-bold text-neutral-900 dark:text-neutral-100">
                  No Matching Creations Found
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 max-w-sm mx-auto leading-relaxed">
                  Try broadening your price parameters or clearing shade and size filters to explore our archive.
                </p>
                <button
                  onClick={resetFilters}
                  className="py-3.5 px-6 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-black dark:hover:bg-white transition-colors cursor-pointer inline-block"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div 
                className={`grid gap-6 ${
                  gridColumns === 2 
                    ? 'grid-cols-1 sm:grid-cols-2' 
                    : gridColumns === 3 
                    ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3' 
                    : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4'
                }`}
              >
                {paginatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}

            {/* Pagination & Infinite Scroll Controls */}
            {filteredProducts.length > 0 && (
              <div className="mt-12 pt-8 border-t border-neutral-200 dark:border-neutral-800 flex flex-col items-center justify-center gap-6">
                
                {/* Progress bar info */}
                <div className="text-center space-y-2 max-w-xs w-full">
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 font-medium">
                    Showing <span className="font-bold text-neutral-900 dark:text-neutral-100">{paginatedProducts.length}</span> of <span className="font-bold text-neutral-900 dark:text-neutral-100">{filteredProducts.length}</span> haute creations
                  </p>
                  <div className="w-full h-1 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[#C5A059] transition-all duration-300"
                      style={{ width: `${Math.min(100, (paginatedProducts.length / filteredProducts.length) * 100)}%` }}
                    />
                  </div>
                </div>

                {/* Mode switch: Page numbers vs Infinite Scroll */}
                <div className="flex flex-wrap items-center justify-center gap-4">
                  {/* Infinite Scroll Switcher Toggle */}
                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-700 dark:text-neutral-300 cursor-pointer bg-white dark:bg-neutral-900 px-3 py-2 rounded-xl border border-neutral-200 dark:border-neutral-800">
                    <input
                      type="checkbox"
                      checked={infiniteScroll}
                      onChange={(e) => {
                        setInfiniteScroll(e.target.checked);
                        setDisplayCount(8);
                        setCurrentPage(1);
                      }}
                      className="rounded accent-[#C5A059] cursor-pointer"
                    />
                    Auto Infinite Scroll Mode
                  </label>

                  {/* Standard Page Pagination controls */}
                  {!infiniteScroll && totalPages > 1 && (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                        className="p-2.5 rounded-xl border border-neutral-300 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-neutral-200/60 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                        aria-label="Previous Page"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>

                      {Array.from({ length: totalPages }).map((_, idx) => {
                        const pageNum = idx + 1;
                        return (
                          <button
                            key={pageNum}
                            onClick={() => setCurrentPage(pageNum)}
                            className={`w-9 h-9 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                              currentPage === pageNum 
                                ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950 shadow-xs' 
                                : 'bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 hover:border-black'
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      })}

                      <button
                        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                        className="p-2.5 rounded-xl border border-neutral-300 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-neutral-200/60 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                        aria-label="Next Page"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {/* Load More Button in Infinite Scroll Mode */}
                  {infiniteScroll && displayCount < filteredProducts.length && (
                    <button
                      onClick={loadMore}
                      disabled={isLoading}
                      className="py-3 px-8 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-black dark:hover:bg-white shadow-sm transition-all cursor-pointer flex items-center gap-2"
                    >
                      {isLoading ? 'Loading Creations...' : 'Load More Creations'}
                      <ArrowUpRight className="w-4 h-4 text-[#C5A059]" />
                    </button>
                  )}
                </div>

                {/* Target Sentinel for Infinite Scroll */}
                {infiniteScroll && <div ref={observerTarget} className="h-4 w-full" />}
              </div>
            )}

            {/* Recommended Archive Showcase */}
            <div className="mt-20 pt-12 border-t border-neutral-200 dark:border-neutral-800">
              <h3 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100 mb-6">
                Recommended From The Atelier Archive
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {products.slice(0, 4).map((rec) => (
                  <ProductCard key={rec.id} product={rec} compact />
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Floating Filter Drawer on Mobile */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <motion.div
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '100%' }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-white dark:bg-neutral-950 p-6 overflow-y-auto flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-neutral-200 dark:border-neutral-800 mb-6">
                <h3 className="text-lg font-serif font-bold text-neutral-900 dark:text-neutral-100">Refine Selection</h3>
                <button 
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-1 rounded-full text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Mobile Filter Sections */}
              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-[#C5A059] mb-2">Category</h4>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => updateFilter('category', c.id)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-lg border ${
                          filters.category === c.id 
                            ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950 border-black' 
                            : 'border-neutral-300 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300'
                        }`}
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-[#C5A059] mb-2">Max Price</h4>
                  <input
                    type="range"
                    min={0}
                    max={3000}
                    step={50}
                    value={filters.maxPrice}
                    onChange={(e) => updateFilter('maxPrice', Number(e.target.value))}
                    className="w-full accent-[#C5A059]"
                  />
                  <p className="text-xs font-bold text-right text-neutral-800 dark:text-neutral-200 font-mono">{formatPrice(filters.maxPrice)}</p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-neutral-200 dark:border-neutral-800">
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full py-4 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 font-bold text-xs uppercase tracking-widest rounded-xl text-center shadow-md cursor-pointer"
              >
                Apply Filters ({filteredProducts.length} Results)
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
