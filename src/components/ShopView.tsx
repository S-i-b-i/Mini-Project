import React, { useState } from 'react';
import { 
  Filter, SlidersHorizontal, Search, Sparkles, 
  Layers, ArrowUpDown, X, Check 
} from 'lucide-react';
import { Product, ProductCategory, StyleArchetype, AuraProfile } from '../types';
import { ProductCard } from './ProductCard';

interface ShopViewProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  wishlistIds: string[];
  activeAuraProfile: AuraProfile | null;
  onOpenAuraDna: () => void;
}

export const ShopView: React.FC<ShopViewProps> = ({
  products,
  onSelectProduct,
  onQuickAdd,
  onToggleWishlist,
  wishlistIds,
  activeAuraProfile,
  onOpenAuraDna
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all');
  const [selectedStyleFilter, setSelectedStyleFilter] = useState<StyleArchetype | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState<number>(600);
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');

  // Filter logic
  const filteredProducts = products.filter((product) => {
    // Category match
    if (selectedCategory !== 'all' && product.category !== selectedCategory) return false;

    // Style Archetype match
    if (selectedStyleFilter !== 'all' && !product.auraArchetypes.includes(selectedStyleFilter as StyleArchetype)) return false;

    // Price match
    if (product.price > maxPrice) return false;

    // Search query match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = product.name.toLowerCase().includes(q);
      const matchTag = product.tagline.toLowerCase().includes(q);
      const matchDesc = product.description.toLowerCase().includes(q);
      const matchArchetype = product.auraArchetypes.some(a => a.toLowerCase().includes(q));
      if (!matchName && !matchTag && !matchDesc && !matchArchetype) return false;
    }

    return true;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
  });

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      
      {/* SHOP HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 text-cyan-300 text-xs font-mono uppercase border border-cyan-400/30">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Curated Catalog</span>
          </div>
          <h1 className="text-4xl font-black text-white uppercase tracking-tight">
            AURACLUB Storefront
          </h1>
          <p className="text-sm text-neutral-400 max-w-xl">
            Browse our unlimited collection of 500GSM heavyweight apparel, 3D lattice footwear, and molecular perfumery.
          </p>
        </div>

        {/* DNA PERSONALIZATION BANNER LINK */}
        {activeAuraProfile ? (
          <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-900/40 to-indigo-900/40 border border-blue-400/30 flex items-center gap-4">
            <div className="space-y-0.5">
              <div className="text-xs font-bold text-white uppercase font-mono">
                Store Filtered by: <span className="text-cyan-300">{activeAuraProfile.archetype}</span>
              </div>
              <div className="text-[11px] text-neutral-300">Displaying items matching your synthesized DNA profile.</div>
            </div>
            <button
              onClick={onOpenAuraDna}
              className="px-3 py-1.5 rounded-xl bg-cyan-400 text-black text-xs font-bold uppercase shrink-0"
            >
              Re-Analyze
            </button>
          </div>
        ) : (
          <button
            onClick={onOpenAuraDna}
            className="px-5 py-3 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-cyan-500/20 hover:scale-105 transition-all flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-cyan-200" />
            <span>Personalize via AURA DNA</span>
          </button>
        )}
      </div>

      {/* FILTER & SORT CONTROLS BAR */}
      <div className="space-y-4">
        
        {/* CATEGORY TABS */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Products' },
              { id: 'clothing', label: 'Clothing' },
              { id: 'sneakers', label: 'Sneakers' },
              { id: 'perfumes', label: 'Perfumes' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as ProductCategory | 'all')}
                className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-white text-black shadow-lg shadow-white/20'
                    : 'bg-white/5 border border-white/10 text-neutral-400 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* SORT DROPDOWN */}
          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4 text-neutral-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-4 py-2 rounded-full bg-white/5 border border-white/15 text-xs text-white focus:outline-none focus:border-cyan-400"
            >
              <option value="featured" className="bg-neutral-900">Sort: Featured</option>
              <option value="price-low" className="bg-neutral-900">Price: Low to High</option>
              <option value="price-high" className="bg-neutral-900">Price: High to Low</option>
              <option value="rating" className="bg-neutral-900">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* AESTHETIC ARCHETYPE PILLS */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          <span className="text-[11px] font-mono text-neutral-500 uppercase shrink-0">Aesthetic Filter:</span>
          <button
            onClick={() => setSelectedStyleFilter('all')}
            className={`px-3 py-1 rounded-full text-[11px] font-mono transition-all shrink-0 ${
              selectedStyleFilter === 'all'
                ? 'bg-cyan-400/20 text-cyan-300 border border-cyan-400/40 font-bold'
                : 'bg-white/5 text-neutral-400 hover:text-white border border-white/10'
            }`}
          >
            All Vibes
          </button>
          {[
            'Quiet Luxury', 'Street Luxe', 'Cyber Minimal', 'Old Money',
            'Clean Girl', 'Sport Luxe', 'Dark Academia', 'Future Fashion'
          ].map((style) => (
            <button
              key={style}
              onClick={() => setSelectedStyleFilter(style as StyleArchetype)}
              className={`px-3 py-1 rounded-full text-[11px] font-mono transition-all shrink-0 ${
                selectedStyleFilter === style
                  ? 'bg-cyan-400/20 text-cyan-300 border border-cyan-400/40 font-bold'
                  : 'bg-white/5 text-neutral-400 hover:text-white border border-white/10'
              }`}
            >
              {style}
            </button>
          ))}
        </div>

        {/* PRICE SLIDER */}
        <div className="flex items-center gap-4 bg-black/40 p-3 rounded-2xl border border-white/10 max-w-md">
          <span className="text-xs font-mono text-neutral-400 uppercase">Max Price:</span>
          <input
            type="range"
            min={100}
            max={600}
            step={10}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="flex-1 accent-cyan-400"
          />
          <span className="text-xs font-mono text-cyan-300 font-bold">${maxPrice}</span>
        </div>

      </div>

      {/* PRODUCT GRID */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pt-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
              onQuickAdd={onQuickAdd}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={wishlistIds.includes(product.id)}
              activeAuraProfile={activeAuraProfile}
            />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center space-y-4 bg-white/5 rounded-3xl border border-white/10">
          <div className="text-lg font-mono text-neutral-400 uppercase">No Products Found</div>
          <p className="text-xs text-neutral-500 max-w-sm mx-auto">
            Try adjusting your category filters, price range, or search keywords.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSelectedStyleFilter('all');
              setMaxPrice(600);
            }}
            className="px-4 py-2 rounded-xl bg-white/10 text-white font-mono text-xs uppercase"
          >
            Reset All Filters
          </button>
        </div>
      )}

    </section>
  );
};
