import React from 'react';
import { Sparkles, Heart, Eye, ShoppingBag, Star } from 'lucide-react';
import { Product, AuraProfile } from '../types';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  isWishlisted: boolean;
  activeAuraProfile: AuraProfile | null;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelect,
  onQuickAdd,
  onToggleWishlist,
  isWishlisted,
  activeAuraProfile
}) => {

  // Calculate DNA match percentage
  const isMatch = activeAuraProfile && product.auraArchetypes.includes(activeAuraProfile.archetype);
  const matchPercentage = isMatch ? 98 : 88;

  return (
    <div 
      className="group relative rounded-2xl bg-gradient-to-b from-neutral-900/60 to-black/80 border border-white/10 hover:border-cyan-400/50 backdrop-blur-xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/10 flex flex-col"
    >
      
      {/* IMAGE CONTAINER */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-950 cursor-pointer" onClick={() => onSelect(product)}>
        <img
          src={product.images[0]}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
          <div className="flex flex-col gap-1 pointer-events-auto">
            {product.isNewArrival && (
              <span className="px-2.5 py-1 rounded-full bg-cyan-400 text-black text-[10px] font-mono font-extrabold uppercase shadow-md">
                NEW DROP
              </span>
            )}
            {activeAuraProfile && (
              <span className="px-2.5 py-1 rounded-full bg-black/80 border border-cyan-400/40 text-cyan-300 text-[10px] font-mono font-bold backdrop-blur-md flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-cyan-400" />
                {matchPercentage}% DNA Match
              </span>
            )}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product.id);
            }}
            className={`p-2 rounded-full border backdrop-blur-md transition-all pointer-events-auto ${
              isWishlisted
                ? 'bg-rose-500 text-white border-rose-400 shadow-lg shadow-rose-500/30 scale-110'
                : 'bg-black/60 text-neutral-300 border-white/15 hover:text-white hover:bg-black/80'
            }`}
          >
            <Heart className="w-3.5 h-3.5 fill-current" />
          </button>
        </div>

        {/* Hover Quick View Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 gap-2 pointer-events-none">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelect(product);
            }}
            className="px-4 py-2.5 rounded-full bg-white text-black font-bold text-xs uppercase tracking-wider shadow-xl flex items-center gap-1.5 pointer-events-auto hover:scale-105 transition-transform"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>3D View & Details</span>
          </button>
        </div>
      </div>

      {/* CARD INFO */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400 uppercase tracking-widest">
            <span>{product.category}</span>
            <div className="flex items-center gap-1 text-amber-400">
              <Star className="w-3 h-3 fill-amber-400" />
              <span>{product.rating}</span>
            </div>
          </div>

          <h3 
            onClick={() => onSelect(product)}
            className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-1 cursor-pointer"
          >
            {product.name}
          </h3>

          <p className="text-xs text-neutral-400 line-clamp-1">{product.tagline}</p>
        </div>

        {/* COLOR SWATCHES & PRICE */}
        <div className="flex items-center justify-between pt-2 border-t border-white/10">
          <div className="flex items-center gap-1.5">
            {product.colorOptions.map((c, i) => (
              <span
                key={i}
                className="w-3.5 h-3.5 rounded-full border border-white/30"
                style={{ backgroundColor: c.hex }}
                title={c.name}
              />
            ))}
          </div>

          <div className="flex items-baseline gap-1.5">
            <span className="text-sm font-bold font-mono text-white">${product.price}</span>
            {product.originalPrice && (
              <span className="text-xs font-mono text-neutral-500 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
        </div>

        {/* QUICK ADD BUTTON */}
        <button
          onClick={() => onQuickAdd(product)}
          className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 hover:border-cyan-400/40 text-neutral-200 hover:text-white font-semibold text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2"
        >
          <ShoppingBag className="w-3.5 h-3.5 text-cyan-400" />
          <span>Quick Add</span>
        </button>
      </div>

    </div>
  );
};
