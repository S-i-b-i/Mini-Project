import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Eye, ShoppingBag, Check } from 'lucide-react';
import { Product } from '../../types';
import { useShop } from '../../context/ShopContext';
import { RatingStars } from './RatingStars';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, compact = false }) => {
  const { 
    navigateTo, 
    toggleWishlist, 
    isInWishlist, 
    addToCart, 
    setQuickViewProduct,
    formatPrice 
  } = useShop();

  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const isWishlisted = isInWishlist(product.id);
  const selectedColor = product.colors[selectedColorIndex] || product.colors[0];

  const currentImage = isHovered && product.hoverImage 
    ? product.hoverImage 
    : (selectedColor?.image || product.images[0]);

  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative flex flex-col bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200/80 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-700 transition-all duration-300 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/40"
    >
      {/* Image Container */}
      <div 
        onClick={() => navigateTo('product-detail', product.id)}
        className="relative aspect-[3/4] w-full overflow-hidden rounded-t-xl bg-[#F4F1EA] dark:bg-neutral-800 cursor-pointer"
      >
        <img
          src={currentImage}
          alt={product.name}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isNew && (
            <span className="px-2.5 py-1 text-[10px] font-bold tracking-widest uppercase bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 rounded-full shadow-sm">
              New Drop
            </span>
          )}
          {discountPercent > 0 && (
            <span className="px-2.5 py-1 text-[10px] font-bold tracking-widest uppercase bg-[#8B263E] text-white rounded-full shadow-sm">
              -{discountPercent}%
            </span>
          )}
          {product.isBestSeller && !product.isNew && (
            <span className="px-2.5 py-1 text-[10px] font-bold tracking-widest uppercase bg-[#C5A059] text-white rounded-full shadow-sm">
              Iconic
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          aria-label="Wishlist"
          className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md transition-all duration-200 z-10 ${
            isWishlisted 
              ? 'bg-neutral-900 text-[#C5A059] dark:bg-neutral-100 dark:text-[#C5A059] shadow-md' 
              : 'bg-white/80 dark:bg-neutral-900/80 text-neutral-700 dark:text-neutral-200 hover:bg-white dark:hover:bg-neutral-900 hover:text-black dark:hover:text-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#C5A059]' : ''}`} />
        </button>

        {/* Quick View & Quick Add Floating Bar on Hover */}
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 transition-all duration-300 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setQuickViewProduct(product);
            }}
            className="flex-1 py-2.5 px-3 bg-white/95 dark:bg-neutral-900/95 hover:bg-white dark:hover:bg-neutral-900 text-neutral-900 dark:text-neutral-100 text-xs font-semibold tracking-wider uppercase rounded-lg shadow-md transition-colors flex items-center justify-center gap-1.5 border border-neutral-200 dark:border-neutral-700"
          >
            <Eye className="w-3.5 h-3.5 text-[#C5A059]" /> Quick View
          </button>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product, selectedColor, product.sizes[selectedSizeIndex] || product.sizes[0]);
            }}
            className="p-2.5 bg-neutral-900 hover:bg-black text-white dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white rounded-lg shadow-md transition-colors"
            title="Quick Add to Bag"
          >
            <ShoppingBag className="w-4 h-4 text-[#C5A059]" />
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-2.5">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#C5A059]">
              {product.brand}
            </span>
            <RatingStars rating={product.rating} count={product.reviewCount} showNumber={false} />
          </div>

          <h3 
            onClick={() => navigateTo('product-detail', product.id)}
            className="text-sm font-medium text-neutral-900 dark:text-neutral-100 group-hover:text-[#C5A059] dark:group-hover:text-[#D4AF37] transition-colors line-clamp-1 cursor-pointer"
          >
            {product.name}
          </h3>
        </div>

        {/* Color Swatches */}
        {product.colors.length > 0 && (
          <div className="flex items-center gap-1.5 pt-1">
            {product.colors.map((col, idx) => (
              <button
                key={col.name}
                onClick={() => setSelectedColorIndex(idx)}
                className={`w-3.5 h-3.5 rounded-full border transition-all ${
                  selectedColorIndex === idx 
                    ? 'ring-2 ring-offset-1 ring-neutral-900 dark:ring-neutral-100 border-transparent scale-110' 
                    : 'border-neutral-300 dark:border-neutral-700 hover:scale-105'
                }`}
                style={{ backgroundColor: col.hex }}
                title={col.name}
              />
            ))}
          </div>
        )}

        {/* Sizes Quick Select Pill */}
        {!compact && product.sizes.length > 0 && (
          <div className="flex items-center gap-1 overflow-x-auto py-0.5 no-scrollbar">
            {product.sizes.map((sz, idx) => (
              <button
                key={sz}
                onClick={() => setSelectedSizeIndex(idx)}
                className={`px-1.5 py-0.5 text-[10px] font-semibold rounded border transition-colors ${
                  selectedSizeIndex === idx 
                    ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 border-neutral-900 dark:border-neutral-100' 
                    : 'text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600'
                }`}
              >
                {sz}
              </button>
            ))}
          </div>
        )}

        {/* Price Row */}
        <div className="flex items-baseline gap-2 pt-1 border-t border-neutral-100 dark:border-neutral-800 mt-1">
          <span className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-neutral-400 dark:text-neutral-500 line-through font-normal">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};
