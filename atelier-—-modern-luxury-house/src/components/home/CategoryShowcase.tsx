import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { CategoryId } from '../../types';

export const CategoryShowcase: React.FC = () => {
  const { navigateTo, updateFilter } = useShop();

  const categories: { id: CategoryId; title: string; subtitle: string; image: string; count: string }[] = [
    {
      id: 'clothing',
      title: 'Haute Clothing',
      subtitle: 'Cashmere outerwear, silk trench coats & Japanese selvedge trousers.',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000',
      count: '42 Creations'
    },
    {
      id: 'sneakers',
      title: 'Artisan Sneakers',
      subtitle: 'Tuscan calfskin, Vibram® soles & Court low-top staples.',
      image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=1000',
      count: '28 Styles'
    },
    {
      id: 'perfumes',
      title: 'Haute Perfumery',
      subtitle: 'Extrait de parfum hand-poured in Grasse with 30% oil concentration.',
      image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1000',
      count: '16 Flacons'
    },
    {
      id: 'accessories',
      title: 'Bespoke Accessories',
      subtitle: 'Florentine leather totes, 18K signet jewelry & Swiss chronographs.',
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1000',
      count: '34 Objects'
    }
  ];

  const handleSelect = (cat: CategoryId) => {
    updateFilter('category', cat);
    navigateTo('shop');
  };

  return (
    <section className="py-20 bg-[#F3EFE6] dark:bg-neutral-900/60 border-y border-neutral-300/60 dark:border-neutral-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A059]">
              Department Categories
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-neutral-900 dark:text-neutral-50 mt-1">
              Curated Masterpieces
            </h2>
          </div>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-md mt-2 md:mt-0 leading-relaxed font-normal">
            Every category represents months of material sourcing, hand-craftsmanship, and rigorous prototyping.
          </p>
        </div>

        {/* 4-Card Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => handleSelect(cat.id)}
              className="group relative h-[420px] rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500 border border-neutral-200/50 dark:border-neutral-800"
            >
              {/* Background Image */}
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10 group-hover:from-black/90 transition-all" />

              {/* Top Tag */}
              <div className="absolute top-4 left-4 right-4 flex justify-between items-center text-white">
                <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-widest border border-white/30">
                  {cat.count}
                </span>
                <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center group-hover:bg-[#C5A059] group-hover:text-black transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              {/* Bottom Content */}
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                <h3 className="text-2xl font-serif font-bold group-hover:text-[#C5A059] transition-colors">
                  {cat.title}
                </h3>
                <p className="text-xs text-neutral-300 font-normal line-clamp-2 leading-relaxed">
                  {cat.subtitle}
                </p>
                <div className="pt-2 text-[11px] font-bold uppercase tracking-widest text-[#C5A059] flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  Explore Department →
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
