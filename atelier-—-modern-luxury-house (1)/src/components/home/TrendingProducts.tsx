import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from '../common/ProductCard';

type TabType = 'trending' | 'bestsellers' | 'new';

export const TrendingProducts: React.FC = () => {
  const { products, navigateTo, updateFilter } = useShop();
  const [activeTab, setActiveTab] = useState<TabType>('trending');

  const filtered = products.filter((p) => {
    if (activeTab === 'bestsellers') return p.isBestSeller;
    if (activeTab === 'new') return p.isNew;
    return p.isFeatured || p.rating >= 4.8;
  });

  return (
    <section className="py-20 bg-[#FAF8F5] dark:bg-neutral-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header & Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A059] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Curated Selections
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-neutral-900 dark:text-neutral-50 mt-1">
              Haute Flagship Pieces
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2 p-1.5 bg-[#EFECE6] dark:bg-neutral-900 rounded-xl border border-neutral-300/80 dark:border-neutral-800">
            {[
              { id: 'trending', label: 'Trending Today' },
              { id: 'bestsellers', label: 'Iconic Best Sellers' },
              { id: 'new', label: 'New Autumn Arrivals' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`py-2 px-4 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                  activeTab === tab.id 
                    ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 shadow-md' 
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {filtered.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <button
            onClick={() => {
              updateFilter('category', 'all');
              navigateTo('shop');
            }}
            className="inline-flex items-center gap-2 py-4 px-8 bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-800 hover:border-neutral-900 dark:hover:border-neutral-700 text-neutral-900 dark:text-neutral-100 font-bold text-xs uppercase tracking-[0.2em] rounded-xl shadow-xs hover:shadow-md transition-all cursor-pointer"
          >
            Explore Full Catalog ({products.length} Creations) <ArrowRight className="w-4 h-4 text-[#C5A059]" />
          </button>
        </div>

      </div>
    </section>
  );
};
