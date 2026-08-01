import React from 'react';
import { motion } from 'motion/react';
import { Compass, Feather, Shield, Award } from 'lucide-react';

export const BrandStory: React.FC = () => {
  return (
    <section className="py-24 bg-[#FAF8F5] dark:bg-neutral-950 border-t border-neutral-300/60 dark:border-neutral-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Image Grid */}
          <div className="lg:col-span-6 relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-neutral-200 dark:border-neutral-800">
              <img
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1200"
                alt="Atelier Tailoring Craftsmanship"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-6 hidden sm:block w-56 aspect-square rounded-xl overflow-hidden border-4 border-white dark:border-neutral-900 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=600"
                alt="Japanese Selvedge Loom"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Text */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A059]">
              The ATELIER Manifesto
            </span>

            <h2 className="text-3xl md:text-4xl font-serif font-bold text-neutral-900 dark:text-neutral-50 leading-tight">
              An Obsession With Material Purity & Timeless Form
            </h2>

            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal">
              Founded on the belief that true luxury requires no loud branding, ATELIER creates objects of permanent value. We partner exclusively with family-owned mills in Biella, Civitanova Marche, Grasse, and Okayama who have honed their heritage trade over generations.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-2">
              <div className="space-y-1">
                <div className="w-8 h-8 rounded-lg bg-[#C5A059]/15 text-[#C5A059] flex items-center justify-center mb-2">
                  <Feather className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-neutral-100">Traceable Fibers</h4>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">100% certified organic cashmere and vegetable-tanned French calfskins.</p>
              </div>

              <div className="space-y-1">
                <div className="w-8 h-8 rounded-lg bg-[#C5A059]/15 text-[#C5A059] flex items-center justify-center mb-2">
                  <Compass className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-neutral-100">Zero-Waste Cut</h4>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">WholeGarment® Japanese 3D knitting technology eliminates material waste.</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
