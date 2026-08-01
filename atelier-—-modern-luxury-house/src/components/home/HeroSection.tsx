import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Sparkles, ShieldCheck, Award, Star } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

const SLIDESHOW_IMAGES = [
  'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1488161628813-04466f872be2?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1600&auto=format&fit=crop'
];

export const HeroSection: React.FC = () => {
  const { navigateTo, updateFilter, setQuickViewProduct, products } = useShop();

  const featuredOvercoat = products.find((p) => p.id === 'clothing-01') || products[0];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDESHOW_IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative bg-[#FAF8F5] dark:bg-neutral-950 pt-6 pb-16 md:py-24 overflow-hidden border-b border-neutral-200/60 dark:border-neutral-900 transition-colors">
      {/* Elegant Editorial Background Slideshow with Radial & Linear Gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 0.22, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={SLIDESHOW_IMAGES[currentSlide]}
              alt="Atelier Campaign Lookbook"
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>

        {/* Linear Gradient to prioritize typography contrast on the left */}
        <div className="absolute inset-y-0 left-0 w-full md:w-[65%] bg-gradient-to-r from-[#FAF8F5] via-[#FAF8F5]/92 to-transparent dark:from-neutral-950 dark:via-neutral-950/92 dark:to-transparent z-[1] transition-colors duration-200" />
        
        {/* Soft warmth gradient bloom overlay */}
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#C5A059]/8 dark:bg-[#C5A059]/4 blur-[120px] z-[1]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-amber-500/5 dark:bg-amber-500/2 blur-[100px] z-[1]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800 shadow-xs text-neutral-800 dark:text-neutral-200 text-xs font-semibold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              Autumn / Winter 2026 Haute Drop
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif font-extrabold text-neutral-900 dark:text-neutral-50 leading-[1.06] tracking-tight">
              Quiet Luxury, <br />
              <span className="italic font-normal text-[#C5A059] dark:text-[#D4AF37]">
                Artisanal Craft.
              </span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-neutral-700 dark:text-neutral-300 font-normal leading-relaxed max-w-xl">
              Discover the new season collection of Inner Mongolian cashmere outerwear, handcrafted Vibram® sneakers, Grasse extrait perfumery, and Florentine leather accessories.
            </p>

            {/* Call to Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => {
                  updateFilter('category', 'all');
                  navigateTo('shop');
                }}
                className="py-4 px-8 bg-neutral-950 hover:bg-black dark:bg-neutral-100 dark:hover:bg-white text-white dark:text-neutral-950 font-bold text-xs uppercase tracking-[0.2em] rounded-xl shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all flex items-center gap-3 cursor-pointer"
              >
                Explore Collection <ArrowRight className="w-4 h-4 text-[#C5A059]" />
              </button>

              <button
                onClick={() => {
                  updateFilter('category', 'clothing');
                  navigateTo('shop');
                }}
                className="py-4 px-8 bg-white dark:bg-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-900 dark:text-neutral-100 border border-neutral-300 dark:border-neutral-800 font-bold text-xs uppercase tracking-[0.2em] rounded-xl shadow-xs transition-all cursor-pointer"
              >
                View Campaign
              </button>
            </div>

            {/* Trust Markers */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-neutral-200/80 dark:border-neutral-800 text-xs text-neutral-600 dark:text-neutral-400">
              <div>
                <p className="font-serif text-xl font-bold text-neutral-900 dark:text-neutral-100">100%</p>
                <p className="text-[11px] text-neutral-500 dark:text-neutral-400">Mongolian Cashmere</p>
              </div>
              <div>
                <p className="font-serif text-xl font-bold text-neutral-900 dark:text-neutral-100">Grasse</p>
                <p className="text-[11px] text-neutral-500 dark:text-neutral-400">Hand-Poured Oils</p>
              </div>
              <div>
                <p className="font-serif text-xl font-bold text-neutral-900 dark:text-neutral-100">2-Day</p>
                <p className="text-[11px] text-neutral-500 dark:text-neutral-400">Global DHL Courier</p>
              </div>
            </div>
          </motion.div>

          {/* Right Imagery Collage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden shadow-2xl bg-neutral-200 dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop"
                alt="ATELIER Autumn Campaign"
                className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-1000"
              />

              {/* Floating Hotspot Overlay */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md border border-white/60 dark:border-neutral-800 shadow-xl flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-neutral-200 dark:bg-neutral-800">
                    <img
                      src={featuredOvercoat?.images[0] || 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=200'}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059]">
                      Featured In Lookbook
                    </span>
                    <p className="text-xs font-serif font-bold text-neutral-900 dark:text-neutral-100 truncate">
                      {featuredOvercoat?.name || 'Double-Breasted Cashmere Overcoat'}
                    </p>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 font-semibold">
                      ${featuredOvercoat?.price || 1850}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setQuickViewProduct(featuredOvercoat)}
                  className="py-2.5 px-4 bg-neutral-900 hover:bg-black dark:bg-neutral-100 dark:hover:bg-white text-white dark:text-neutral-950 text-[11px] font-bold uppercase tracking-wider rounded-lg transition-colors shrink-0 cursor-pointer"
                >
                  Quick View
                </button>
              </div>
            </div>

            {/* Secondary Floating Accent Badge */}
            <div className="hidden sm:flex absolute -top-5 -right-5 p-4 bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl border border-neutral-200 dark:border-neutral-800 max-w-xs items-center gap-3 z-20">
              <div className="w-10 h-10 rounded-full bg-[#C5A059]/15 text-[#C5A059] flex items-center justify-center font-serif font-bold text-lg shrink-0">
                <Star className="w-5 h-5 fill-[#C5A059]" />
              </div>
              <div className="text-xs">
                <p className="font-bold text-neutral-900 dark:text-neutral-100">4.9/5 Provenance</p>
                <p className="text-neutral-500 dark:text-neutral-400">Over 1,200 Verified Reviews</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
