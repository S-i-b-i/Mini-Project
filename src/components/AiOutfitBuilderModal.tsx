import React, { useState } from 'react';
import { 
  Sparkles, Layers, ShoppingBag, X, CheckCircle2, 
  Share2, ArrowRight, Zap, RefreshCw, Bookmark 
} from 'lucide-react';
import { Product, OutfitCombination, StyleArchetype } from '../types';

interface AiOutfitBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onAddOutfitToCart: (items: Product[]) => void;
  initialAnchorProduct?: Product | null;
}

export const AiOutfitBuilderModal: React.FC<AiOutfitBuilderModalProps> = ({
  isOpen,
  onClose,
  products,
  onAddOutfitToCart,
  initialAnchorProduct
}) => {
  const [selectedAnchor, setSelectedAnchor] = useState<Product>(
    initialAnchorProduct || products[0]
  );
  const [occasion, setOccasion] = useState('Night Out / VIP Event');
  const [budgetTier, setBudgetTier] = useState<'Minimal' | 'Standard' | 'Luxury'>('Standard');
  const [vibe, setVibe] = useState<StyleArchetype>('Street Luxe');
  const [isBuilding, setIsBuilding] = useState(false);
  const [generatedOutfit, setGeneratedOutfit] = useState<OutfitCombination | null>(null);
  const [savedOutfitsCount, setSavedOutfitsCount] = useState(0);

  if (!isOpen) return null;

  const handleBuildOutfit = async () => {
    setIsBuilding(true);
    try {
      const response = await fetch('/api/gemini/outfit-builder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          anchorProductName: selectedAnchor.name,
          anchorCategory: selectedAnchor.category,
          occasion,
          budgetTier,
          vibe
        })
      });

      const data = await response.json();
      if (data.success && data.outfit) {
        // Find matching products from catalog
        const sneakerItem = products.find(p => p.category === 'sneakers') || products[4];
        const perfumeItem = products.find(p => p.category === 'perfumes') || products[7];
        const clothingItem = products.find(p => p.category === 'clothing' && p.id !== selectedAnchor.id) || products[1];

        const matchedProducts = [selectedAnchor, sneakerItem, perfumeItem];
        if (selectedAnchor.category !== 'clothing') {
          matchedProducts.push(clothingItem);
        }

        const total = matchedProducts.reduce((sum, item) => sum + item.price, 0);

        setGeneratedOutfit({
          id: 'outfit-' + Date.now(),
          title: data.outfit.title || 'Cyber Matrix Curated Outfit',
          occasion,
          vibe,
          budgetTier,
          anchorProduct: selectedAnchor,
          matchingProducts: matchedProducts,
          totalPrice: total,
          aiStylistAdvice: data.outfit.aiStylistAdvice
        });
      }
    } catch (err) {
      console.error('Failed to build outfit:', err);
    } finally {
      setIsBuilding(false);
    }
  };

  const handleBuyOutfit = () => {
    if (generatedOutfit) {
      onAddOutfitToCart(generatedOutfit.matchingProducts);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-2xl overflow-y-auto">
      <div className="relative w-full max-w-4xl rounded-3xl bg-neutral-900 border border-white/15 shadow-2xl overflow-hidden my-8">
        
        {/* HEADER */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 p-[1.5px]">
              <div className="w-full h-full bg-black rounded-[14px] flex items-center justify-center">
                <Layers className="w-5 h-5 text-purple-400" />
              </div>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white uppercase tracking-wider flex items-center gap-2">
                AI Outfit Builder
                <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-mono border border-purple-400/30">
                  SMART LOOKBOOK
                </span>
              </h2>
              <p className="text-xs text-neutral-400">Select an anchor piece to generate a complete luxury outfit with matching perfume & footwear.</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 rounded-full bg-white/5 text-neutral-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* BODY */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {/* CONTROLS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-black/30 p-4 rounded-2xl border border-white/10">
            
            {/* ANCHOR PRODUCT SELECTOR */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-mono uppercase text-neutral-400">Anchor Product</label>
              <select
                value={selectedAnchor.id}
                onChange={(e) => {
                  const found = products.find(p => p.id === e.target.value);
                  if (found) setSelectedAnchor(found);
                }}
                className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white focus:outline-none focus:border-purple-400"
              >
                {products.map(p => (
                  <option key={p.id} value={p.id} className="bg-neutral-900 text-white">
                    {p.name} (${p.price})
                  </option>
                ))}
              </select>
            </div>

            {/* OCCASION */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-mono uppercase text-neutral-400">Occasion</label>
              <select
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white focus:outline-none focus:border-purple-400"
              >
                <option value="Night Out / VIP Event" className="bg-neutral-900">Night Out / VIP Event</option>
                <option value="Casual Streetwear" className="bg-neutral-900">Casual Streetwear</option>
                <option value="Office / Executive" className="bg-neutral-900">Office / Executive</option>
                <option value="Travel / Airport Luxe" className="bg-neutral-900">Travel / Airport Luxe</option>
                <option value="Art Gallery / Gala" className="bg-neutral-900">Art Gallery / Gala</option>
              </select>
            </div>

            {/* VIBE ARCHETYPE */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-mono uppercase text-neutral-400">Aesthetic Vibe</label>
              <select
                value={vibe}
                onChange={(e) => setVibe(e.target.value as StyleArchetype)}
                className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white focus:outline-none focus:border-purple-400"
              >
                <option value="Street Luxe" className="bg-neutral-900">Street Luxe</option>
                <option value="Quiet Luxury" className="bg-neutral-900">Quiet Luxury</option>
                <option value="Cyber Minimal" className="bg-neutral-900">Cyber Minimal</option>
                <option value="Old Money" className="bg-neutral-900">Old Money</option>
                <option value="Future Fashion" className="bg-neutral-900">Future Fashion</option>
              </select>
            </div>

          </div>

          <button
            onClick={handleBuildOutfit}
            disabled={isBuilding}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-purple-500/20 hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
          >
            {isBuilding ? (
              <RefreshCw className="w-4 h-4 animate-spin text-purple-200" />
            ) : (
              <Sparkles className="w-4 h-4 text-purple-200" />
            )}
            <span>{isBuilding ? 'Styling Outfit...' : 'Generate AI Outfit Board'}</span>
          </button>

          {/* GENERATED OUTFIT BOARD */}
          {generatedOutfit && !isBuilding && (
            <div className="space-y-6 pt-2">
              
              {/* OUTFIT HEADER & ADVICE */}
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-black text-white uppercase tracking-wider">{generatedOutfit.title}</h3>
                  <div className="text-xs font-mono text-cyan-400 font-bold bg-cyan-400/10 px-3 py-1 rounded-full border border-cyan-400/30">
                    Total Outfit: ${generatedOutfit.totalPrice}
                  </div>
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed font-sans">{generatedOutfit.aiStylistAdvice}</p>
              </div>

              {/* PRODUCT CARDS GRID */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {generatedOutfit.matchingProducts.map((p) => (
                  <div key={p.id} className="p-3 rounded-2xl bg-black/40 border border-white/10 space-y-2 group">
                    <img 
                      src={p.images[0]} 
                      alt={p.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-40 object-cover rounded-xl bg-neutral-800" 
                    />
                    <div className="text-xs font-bold text-white truncate">{p.name}</div>
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-neutral-400 uppercase">{p.category}</span>
                      <span className="text-cyan-400 font-bold">${p.price}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={handleBuyOutfit}
                  className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white font-bold text-xs uppercase tracking-wider shadow-xl shadow-cyan-500/25 hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add Entire Outfit to Bag (${generatedOutfit.totalPrice})</span>
                </button>

                <button
                  onClick={() => setSavedOutfitsCount(savedOutfitsCount + 1)}
                  className="px-5 py-4 rounded-2xl bg-white/5 border border-white/10 text-neutral-300 hover:text-white text-xs font-medium flex items-center gap-2"
                >
                  <Bookmark className="w-4 h-4 text-purple-400" />
                  <span>Save Board</span>
                </button>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
