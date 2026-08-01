import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const EditorialCampaign: React.FC = () => {
  const { navigateTo, setQuickViewProduct, products } = useShop();

  const coat = products.find((p) => p.id === 'clothing-01') || products[0];
  const perfume = products.find((p) => p.id === 'perfumes-01') || products[3];

  return (
    <section className="py-24 bg-[#141414] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Magazine Column */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#C5A059] flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> Editorial Volume IV
            </span>

            <h2 className="text-4xl md:text-5xl font-serif font-bold leading-[1.1]">
              The Tokyo Autumn <br />
              <span className="italic font-normal text-[#C5A059]">Atelier Lookbook</span>
            </h2>

            <p className="text-neutral-400 text-sm leading-relaxed font-light">
              Captured along the peaceful bamboo groves of Arashiyama and the modern architectural lines of Omotesando, Volume IV explores the quiet tension between raw organic textures and precise urban tailoring.
            </p>

            {/* Shoppable Hotspots Breakdown */}
            <div className="space-y-4 pt-4">
              <div 
                onClick={() => setQuickViewProduct(coat)}
                className="p-4 bg-neutral-900/90 border border-neutral-800 hover:border-[#C5A059] rounded-xl flex items-center justify-between cursor-pointer transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-neutral-800 flex-shrink-0">
                    <img src={coat.images[0]} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059]">Look 01</span>
                    <p className="text-xs font-serif font-bold text-white group-hover:text-[#C5A059] transition-colors">{coat.name}</p>
                    <p className="text-xs text-neutral-400">${coat.price}</p>
                  </div>
                </div>
                <span className="p-2 bg-neutral-800 text-neutral-300 group-hover:bg-[#C5A059] group-hover:text-black rounded-lg transition-colors">
                  <ShoppingBag className="w-4 h-4" />
                </span>
              </div>

              <div 
                onClick={() => setQuickViewProduct(perfume)}
                className="p-4 bg-neutral-900/90 border border-neutral-800 hover:border-[#C5A059] rounded-xl flex items-center justify-between cursor-pointer transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-neutral-800 flex-shrink-0">
                    <img src={perfume.images[0]} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059]">Look 02</span>
                    <p className="text-xs font-serif font-bold text-white group-hover:text-[#C5A059] transition-colors">{perfume.name}</p>
                    <p className="text-xs text-neutral-400">${perfume.price}</p>
                  </div>
                </div>
                <span className="p-2 bg-neutral-800 text-neutral-300 group-hover:bg-[#C5A059] group-hover:text-black rounded-lg transition-colors">
                  <ShoppingBag className="w-4 h-4" />
                </span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => navigateTo('shop')}
                className="py-4 px-8 bg-[#C5A059] hover:bg-[#d6b068] text-black font-bold text-xs uppercase tracking-[0.2em] rounded-xl transition-all flex items-center gap-2"
              >
                Shop Full Lookbook <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Image Spreads */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4 relative">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=1000"
                alt="Tokyo Look 1"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl mt-8">
              <img
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000"
                alt="Tokyo Look 2"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
