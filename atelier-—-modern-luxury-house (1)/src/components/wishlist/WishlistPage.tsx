import React from 'react';
import { Heart, ShoppingBag, Trash2, Share2, Sparkles, ArrowRight } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from '../common/ProductCard';

export const WishlistPage: React.FC = () => {
  const { wishlist, toggleWishlist, addToCart, navigateTo, showToast } = useShop();

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast('Wishlist Link Copied', 'Private wishlist URL copied to clipboard.', 'gold');
  };

  if (wishlist.length === 0) {
    return (
      <div className="bg-[#FAF8F5] min-h-screen py-20 flex items-center justify-center">
        <div className="max-w-md w-full bg-white p-10 rounded-2xl border border-neutral-200 text-center space-y-4 shadow-xl">
          <div className="w-20 h-20 rounded-full bg-[#FAF8F5] text-[#C5A059] flex items-center justify-center mx-auto border border-neutral-200">
            <Heart className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-serif font-bold text-neutral-900">Your Wishlist Is Empty</h2>
          <p className="text-xs text-neutral-500 leading-relaxed">
            You have not saved any creations to your private wishlist. Explore the archive to save your favorite haute pieces.
          </p>
          <button
            onClick={() => navigateTo('shop')}
            className="py-4 px-8 bg-[#171717] text-white text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-black transition-all inline-block shadow-md"
          >
            Explore All Collections
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF8F5] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-6 border-b border-neutral-200 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-neutral-500 uppercase tracking-widest mb-2">
              <button onClick={() => navigateTo('landing')} className="hover:text-black">Home</button>
              <span>/</span>
              <span className="text-[#C5A059] font-bold">Wishlist</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-neutral-900">
              Private Wishlist Archive ({wishlist.length} Saved)
            </h1>
          </div>

          <button
            onClick={handleShare}
            className="py-2.5 px-4 bg-white border border-neutral-300 hover:border-black text-neutral-800 text-xs font-bold uppercase tracking-wider rounded-xl shadow-xs flex items-center gap-2 transition-all"
          >
            <Share2 className="w-4 h-4 text-[#C5A059]" /> Share Private Wishlist
          </button>
        </div>

        {/* Wishlist Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlist.map((product) => (
            <div key={product.id} className="relative group">
              <ProductCard product={product} />
              
              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => addToCart(product)}
                  className="flex-1 py-3 bg-[#171717] hover:bg-black text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-sm transition-all flex items-center justify-center gap-1.5"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-[#C5A059]" /> Move To Bag
                </button>
                <button
                  onClick={() => toggleWishlist(product)}
                  className="p-3 bg-white border border-neutral-200 text-neutral-500 hover:text-red-600 rounded-xl transition-colors"
                  title="Remove from wishlist"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
