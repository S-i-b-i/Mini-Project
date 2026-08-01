import React, { useState } from 'react';
import { 
  X, Star, ShoppingBag, Sparkles, Heart, Check, 
  RotateCw, Layers, ShieldCheck, Truck, RefreshCw, ThumbsUp 
} from 'lucide-react';
import { Product, Review, AuraProfile } from '../types';
import { ThreeDProductViewer } from './ThreeDProductViewer';

interface ProductQuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, color: string, size: string) => void;
  reviews: Review[];
  activeAuraProfile: AuraProfile | null;
  onOpenOutfitBuilderWithProduct: (product: Product) => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart,
  reviews,
  activeAuraProfile,
  onOpenOutfitBuilderWithProduct
}) => {
  if (!product) return null;

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colorOptions[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState(product.sizeOptions[0] || '');
  const [activeTab, setActiveTab] = useState<'3d' | 'photos'>('3d');
  const [addedSuccess, setAddedSuccess] = useState(false);

  const productReviews = reviews.filter(r => r.productId === product.id);

  const handleAdd = () => {
    onAddToCart(product, selectedColor, selectedSize);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-2xl overflow-y-auto">
      <div className="relative w-full max-w-5xl rounded-3xl bg-neutral-900 border border-white/15 shadow-2xl overflow-hidden my-8">
        
        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-black/60 border border-white/15 text-neutral-300 hover:text-white backdrop-blur-md"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 lg:p-8 max-h-[85vh] overflow-y-auto">
          
          {/* LEFT 3D / GALLERY VIEW (7 Cols) */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* VIEW MODE TABS */}
            <div className="flex items-center gap-2 bg-black/40 border border-white/10 p-1.5 rounded-2xl w-fit backdrop-blur-md">
              <button
                onClick={() => setActiveTab('3d')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === '3d'
                    ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Interactive 3D Render</span>
              </button>

              <button
                onClick={() => setActiveTab('photos')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'photos'
                    ? 'bg-white text-black shadow-lg shadow-white/20'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <span>Editorial Photos</span>
              </button>
            </div>

            {/* TAB DISPLAY */}
            {activeTab === '3d' ? (
              <ThreeDProductViewer
                modelType={product.model3DType}
                productName={product.name}
                height="h-[440px]"
              />
            ) : (
              <div className="space-y-3">
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-black border border-white/10">
                  <img
                    src={product.images[selectedImage]}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex gap-2 overflow-x-auto pb-1">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                        selectedImage === i ? 'border-cyan-400 scale-105' : 'border-white/10 opacity-60'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* AI COMPLETE THE LOOK PROMPT */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-900/40 to-indigo-900/40 border border-purple-500/30 flex items-center justify-between gap-4">
              <div className="space-y-0.5">
                <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-purple-400" />
                  <span>Build Complete AI Outfit</span>
                </div>
                <div className="text-[11px] text-neutral-300">Generate matching footwear, perfume & accessories for this item.</div>
              </div>

              <button
                onClick={() => {
                  onClose();
                  onOpenOutfitBuilderWithProduct(product);
                }}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs uppercase tracking-wider shrink-0 transition-all shadow-lg shadow-purple-500/20"
              >
                Build Look
              </button>
            </div>

          </div>

          {/* RIGHT DETAILS PANEL (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* CATEGORY & RATING */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-mono uppercase text-neutral-400">
                <span>{product.category} • SKU: {product.sku}</span>
                <div className="flex items-center gap-1 text-amber-400 font-bold">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span>{product.rating} ({product.reviewsCount})</span>
                </div>
              </div>

              <h2 className="text-2xl font-black text-white uppercase tracking-wide">
                {product.name}
              </h2>
              <p className="text-xs text-neutral-400">{product.tagline}</p>
            </div>

            {/* PRICE & STOCK */}
            <div className="flex items-center justify-between py-2 border-y border-white/10">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black font-mono text-white">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-sm font-mono text-neutral-500 line-through">
                    ${product.originalPrice}
                  </span>
                )}
              </div>

              <div className="text-xs font-mono text-emerald-400 flex items-center gap-1 bg-emerald-400/10 px-3 py-1 rounded-full border border-emerald-400/20">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>In Stock ({product.stockCount} left)</span>
              </div>
            </div>

            {/* DESCRIPTION */}
            <p className="text-xs text-neutral-300 leading-relaxed font-sans">
              {product.description}
            </p>

            {/* COLOR OPTIONS */}
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase text-neutral-300 tracking-wider">
                Color: <span className="text-white font-bold">{selectedColor}</span>
              </label>
              <div className="flex gap-2">
                {product.colorOptions.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c.name)}
                    className={`px-3 py-2 rounded-xl border text-xs font-medium flex items-center gap-2 transition-all ${
                      selectedColor === c.name
                        ? 'border-cyan-400 bg-white/10 text-white font-bold'
                        : 'border-white/15 bg-black/40 text-neutral-400 hover:text-white'
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full border border-white/30" style={{ backgroundColor: c.hex }} />
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* SIZE OPTIONS */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono uppercase text-neutral-300">
                <span>Select Size</span>
                {product.fitInfo && <span className="text-[10px] text-neutral-400">{product.fitInfo}</span>}
              </div>
              <div className="grid grid-cols-4 gap-2">
                {product.sizeOptions.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`py-2.5 rounded-xl border text-xs font-mono transition-all ${
                      selectedSize === sz
                        ? 'border-cyan-400 bg-cyan-400/20 text-cyan-300 font-bold shadow-md shadow-cyan-500/10'
                        : 'border-white/15 bg-black/40 text-neutral-300 hover:border-white/30'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* EXTRA PRODUCT SPECIFICATIONS */}
            {product.scentNotes && (
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1.5 text-xs">
                <div className="font-mono text-purple-400 font-bold uppercase">Olfactory Pyramid</div>
                <div className="text-neutral-300"><strong className="text-white">Top Notes:</strong> {product.scentNotes.top}</div>
                <div className="text-neutral-300"><strong className="text-white">Heart Notes:</strong> {product.scentNotes.heart}</div>
                <div className="text-neutral-300"><strong className="text-white">Base Notes:</strong> {product.scentNotes.base}</div>
              </div>
            )}

            {product.fabricDetails && (
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1 text-xs">
                <div className="font-mono text-cyan-400 font-bold uppercase">Textile Composition</div>
                <div className="text-neutral-300">{product.fabricDetails}</div>
              </div>
            )}

            {/* ADD TO BAG ACTION */}
            <button
              onClick={handleAdd}
              className={`w-full py-4 rounded-2xl font-bold text-xs uppercase tracking-wider shadow-xl transition-all flex items-center justify-center gap-2 ${
                addedSuccess
                  ? 'bg-emerald-500 text-black shadow-emerald-500/30'
                  : 'bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white shadow-cyan-500/25 hover:scale-[1.01]'
              }`}
            >
              {addedSuccess ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added to Your Bag!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag • ${product.price}</span>
                </>
              )}
            </button>

            {/* CUSTOMER REVIEWS LIST */}
            {productReviews.length > 0 && (
              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="text-xs font-mono uppercase text-neutral-400">Verified Customer Reviews</div>
                {productReviews.map((r) => (
                  <div key={r.id} className="p-3 rounded-xl bg-black/40 border border-white/10 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2 font-bold text-white">
                        <span>{r.userName}</span>
                        {r.verified && (
                          <span className="px-1.5 py-0.5 rounded bg-cyan-400/20 text-cyan-300 text-[9px] font-mono">
                            VERIFIED BUYER
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-0.5 text-amber-400">
                        {Array.from({ length: r.rating }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-amber-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-neutral-300">{r.comment}</p>
                  </div>
                ))}
              </div>
            )}

          </div>

        </div>
      </div>
    </div>
  );
};
