import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, ShoppingBag, ArrowRight, Check, ShieldCheck, Truck } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { RatingStars } from './RatingStars';

export const QuickViewModal: React.FC = () => {
  const { 
    quickViewProduct, 
    setQuickViewProduct, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    navigateTo, 
    formatPrice 
  } = useShop();

  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const isWishlisted = isInWishlist(product.id);
  const selectedColor = product.colors[selectedColorIndex] || product.colors[0];
  const selectedSize = product.sizes[selectedSizeIndex] || product.sizes[0];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickViewProduct(null)}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl bg-[#FAF8F5] rounded-2xl shadow-2xl overflow-hidden border border-neutral-200/80 z-10 grid grid-cols-1 md:grid-cols-2 max-h-[90vh]"
        >
          {/* Close Button */}
          <button
            onClick={() => setQuickViewProduct(null)}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-neutral-800 transition-colors shadow-md"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Gallery */}
          <div className="relative bg-[#F3EFE6] flex flex-col justify-between p-6 overflow-hidden">
            <div className="aspect-[3/4] w-full overflow-hidden rounded-xl bg-white shadow-sm relative">
              <img
                src={product.images[selectedImageIndex] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`relative w-16 h-20 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                      selectedImageIndex === idx ? 'border-neutral-900 scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Details */}
          <div className="p-6 md:p-8 overflow-y-auto flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold tracking-widest uppercase text-[#C5A059]">
                  {product.brand}
                </span>
                <RatingStars rating={product.rating} count={product.reviewCount} />
              </div>

              <h2 className="text-2xl font-serif font-bold text-neutral-900 mb-2">
                {product.name}
              </h2>

              <div className="flex items-baseline gap-3 mb-4">
                <span className="text-2xl font-bold text-neutral-900">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-neutral-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>

              <p className="text-sm text-neutral-600 line-clamp-3 mb-6 leading-relaxed">
                {product.description}
              </p>

              {/* Color Selector */}
              {product.colors.length > 0 && (
                <div className="mb-5">
                  <label className="block text-xs font-semibold tracking-wider text-neutral-700 uppercase mb-2">
                    Shade / Color: <span className="font-normal text-neutral-500">{selectedColor.name}</span>
                  </label>
                  <div className="flex items-center gap-2">
                    {product.colors.map((c, idx) => (
                      <button
                        key={c.name}
                        onClick={() => setSelectedColorIndex(idx)}
                        className={`w-7 h-7 rounded-full border-2 transition-all flex items-center justify-center ${
                          selectedColorIndex === idx ? 'border-neutral-900 scale-110 shadow-sm' : 'border-neutral-300'
                        }`}
                        style={{ backgroundColor: c.hex }}
                        title={c.name}
                      >
                        {selectedColorIndex === idx && (
                          <Check className={`w-3.5 h-3.5 ${['#FFFFFF', '#FAF5EE', '#F5F2EB', '#EBEAE6'].includes(c.hex) ? 'text-black' : 'text-white'}`} />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selector */}
              {product.sizes.length > 0 && (
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-semibold tracking-wider text-neutral-700 uppercase">
                      Select Size: <span className="font-normal text-neutral-500">{selectedSize}</span>
                    </label>
                    <button 
                      onClick={() => {
                        setQuickViewProduct(null);
                        navigateTo('product-detail', product.id);
                      }}
                      className="text-xs text-[#C5A059] underline hover:text-black"
                    >
                      Fit Guide
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((sz, idx) => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSizeIndex(idx)}
                        className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-all ${
                          selectedSizeIndex === idx 
                            ? 'bg-neutral-900 text-white border-neutral-900 shadow-sm' 
                            : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-400'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-3 pt-4 border-t border-neutral-200">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    addToCart(product, selectedColor, selectedSize);
                    setQuickViewProduct(null);
                  }}
                  className="flex-1 py-3.5 px-6 bg-[#171717] hover:bg-black text-white font-semibold text-xs tracking-widest uppercase rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4 text-[#C5A059]" /> Add to Bag
                </button>

                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p-3.5 rounded-xl border transition-all ${
                    isWishlisted 
                      ? 'bg-[#171717] text-[#C5A059] border-neutral-900' 
                      : 'bg-white text-neutral-800 border-neutral-200 hover:bg-neutral-100'
                  }`}
                  title="Wishlist"
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-[#C5A059]' : ''}`} />
                </button>
              </div>

              <button
                onClick={() => {
                  setQuickViewProduct(null);
                  navigateTo('product-detail', product.id);
                }}
                className="w-full text-center py-2 text-xs font-semibold text-neutral-600 hover:text-black flex items-center justify-center gap-1.5 transition-colors"
              >
                View Full Product Specs & Editorial Notes <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
