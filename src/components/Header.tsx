import React, { useState } from 'react';
import { 
  Sparkles, Search, ShoppingBag, Heart, User, Sun, Moon, 
  Layers, SlidersHorizontal, ShieldCheck, Zap, X, Menu 
} from 'lucide-react';
import { Product, AuraProfile } from '../types';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenAuraDna: () => void;
  onOpenOutfitBuilder: () => void;
  onOpenStyleFinder?: () => void;
  onOpenAccount: () => void;
  onOpenAdmin: () => void;
  onOpenWishlist: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  activeAuraProfile: AuraProfile | null;
  products: Product[];
  onSelectProduct: (product: Product) => void;
  currentView: 'home' | 'shop' | 'blog' | 'universe';
  onChangeView: (view: 'home' | 'shop' | 'blog' | 'universe') => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  onOpenAuraDna,
  onOpenOutfitBuilder,
  onOpenStyleFinder,
  onOpenAccount,
  onOpenAdmin,
  onOpenWishlist,
  isDarkMode,
  onToggleDarkMode,
  activeAuraProfile,
  products,
  onSelectProduct,
  currentView,
  onChangeView
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Filter search results
  const searchResults = searchQuery.trim()
    ? products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.auraArchetypes.some(a => a.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 5)
    : [];

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-2xl bg-[#050505]/80 border-b border-white/10 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        
        {/* BRAND LOGO WITH CYAN DOT INDICATOR */}
        <div className="flex items-center gap-6">
          <button 
            onClick={() => onChangeView('home')} 
            className="flex items-center gap-2.5 group text-left"
          >
            <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse shadow-lg shadow-cyan-400/50"></div>
            <div>
              <span className="text-xl font-black tracking-tighter text-white uppercase font-sans">
                AURACLUB
              </span>
            </div>
          </button>

          {/* EDITORIAL FLOATING PILL NAV */}
          <nav className="hidden lg:flex items-center backdrop-blur-xl bg-white/5 border border-white/10 px-6 py-2.5 rounded-full text-[11px] font-bold tracking-[0.2em] uppercase gap-5">
            <button
              onClick={onOpenAuraDna}
              className="text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '8s' }} />
              AURA DNA
            </button>

            <button
              onClick={() => onChangeView('universe')}
              className={`transition-colors flex items-center gap-1 ${currentView === 'universe' ? 'text-cyan-300 font-black' : 'text-white/60 hover:text-white'}`}
            >
              Style Universe
            </button>

            <button
              onClick={() => onChangeView('home')}
              className={`transition-colors ${currentView === 'home' ? 'text-white' : 'text-white/50 hover:text-white'}`}
            >
              Home
            </button>
            <button
              onClick={() => onChangeView('shop')}
              className={`transition-colors ${currentView === 'shop' ? 'text-white' : 'text-white/50 hover:text-white'}`}
            >
              Catalog
            </button>
            <button
              onClick={onOpenOutfitBuilder}
              className="text-white/50 hover:text-white transition-colors"
            >
              Outfit Builder
            </button>
            <button
              onClick={() => onChangeView('blog')}
              className={`transition-colors ${currentView === 'blog' ? 'text-white' : 'text-white/50 hover:text-white'}`}
            >
              Editorial
            </button>
          </nav>
        </div>

        {/* SEARCH & ACTIONS */}
        <div className="flex items-center gap-3">
          
          {/* SEARCH BAR */}
          <div className="relative">
            <div className="relative flex items-center">
              <input
                type="text"
                placeholder="Search products, style DNA..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchOpen(true);
                }}
                onFocus={() => setIsSearchOpen(true)}
                className="w-36 sm:w-56 md:w-64 pl-9 pr-4 py-2 rounded-full bg-white/5 border border-white/15 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-cyan-400 focus:bg-black/80 transition-all"
              />
              <Search className="w-4 h-4 text-neutral-400 absolute left-3 pointer-events-none" />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 text-neutral-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* SEARCH AUTOCOMPLETE DROPDOWN */}
            {isSearchOpen && searchResults.length > 0 && (
              <div className="absolute top-full right-0 mt-2 w-80 rounded-2xl bg-neutral-900/95 border border-white/15 backdrop-blur-2xl shadow-2xl p-2 z-50">
                <div className="px-3 py-1.5 text-[10px] font-mono uppercase text-neutral-400">
                  Matching Products
                </div>
                {searchResults.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => {
                      onSelectProduct(product);
                      setIsSearchOpen(false);
                      setSearchQuery('');
                    }}
                    className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-white/10 transition-colors text-left"
                  >
                    <img 
                      src={product.images[0]} 
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-lg object-cover bg-neutral-800" 
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium text-white truncate">{product.name}</div>
                      <div className="text-[10px] text-cyan-400 font-mono">${product.price} • {product.category}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ACTIVE AURA DNA BADGE */}
          {activeAuraProfile && (
            <button
              onClick={onOpenAuraDna}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-blue-900/50 to-indigo-900/50 border border-blue-400/40 text-blue-300 text-xs font-mono"
            >
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
              <span>{activeAuraProfile.archetype}</span>
            </button>
          )}

          {/* DARK/LIGHT MODE TOGGLE */}
          <button
            onClick={onToggleDarkMode}
            className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-neutral-300 hover:text-white transition-all"
            title="Toggle Light/Dark Theme"
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-blue-400" />}
          </button>

          {/* WISHLIST BUTTON */}
          <button
            onClick={onOpenWishlist}
            className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-neutral-300 hover:text-white transition-all relative"
            title="Wishlist"
          >
            <Heart className="w-4 h-4 text-rose-400" />
          </button>

          {/* ACCOUNT BUTTON */}
          <button
            onClick={onOpenAccount}
            className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-neutral-300 hover:text-white transition-all"
            title="User Profile & Rewards"
          >
            <User className="w-4 h-4" />
          </button>

          {/* ADMIN DASHBOARD LINK */}
          <button
            onClick={onOpenAdmin}
            className="hidden sm:flex p-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-neutral-300 hover:text-white transition-all"
            title="Admin Management"
          >
            <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
          </button>

          {/* FLOATING CART BUTTON */}
          <button
            onClick={onOpenCart}
            className="relative px-4 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-cyan-500/20 hover:scale-105 transition-all"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Bag</span>
            <span className="px-1.5 py-0.5 rounded-full bg-black/40 text-white font-mono text-[10px] font-bold">
              {cartCount}
            </span>
          </button>

          {/* MOBILE MENU TOGGLE */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-full bg-white/5 border border-white/10 text-white"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* MOBILE NAV DRAWER */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-neutral-950/95 backdrop-blur-2xl px-6 py-6 space-y-4">
          <button
            onClick={() => { onChangeView('universe'); setIsMobileMenuOpen(false); }}
            className="flex items-center justify-between w-full py-2 text-cyan-300 font-bold text-base border-b border-white/10"
          >
            <span>AI Style Universe</span>
            <Sparkles className="w-4 h-4 text-cyan-400" />
          </button>
          <button
            onClick={() => { onChangeView('home'); setIsMobileMenuOpen(false); }}
            className="block w-full text-left py-2 text-white font-medium text-base border-b border-white/10"
          >
            Home
          </button>
          <button
            onClick={() => { onChangeView('shop'); setIsMobileMenuOpen(false); }}
            className="block w-full text-left py-2 text-white font-medium text-base border-b border-white/10"
          >
            Shop Catalog
          </button>
          <button
            onClick={() => { onOpenAuraDna(); setIsMobileMenuOpen(false); }}
            className="flex items-center justify-between w-full py-2 text-cyan-300 font-bold text-base border-b border-white/10"
          >
            <span>AURA DNA Analysis</span>
            <Sparkles className="w-4 h-4 text-cyan-400" />
          </button>
          <button
            onClick={() => { if (onOpenStyleFinder) onOpenStyleFinder(); setIsMobileMenuOpen(false); }}
            className="block w-full text-left py-2 text-purple-300 font-medium text-base border-b border-white/10"
          >
            AI Style Finder / Quiz
          </button>
          <button
            onClick={() => { onOpenOutfitBuilder(); setIsMobileMenuOpen(false); }}
            className="block w-full text-left py-2 text-purple-300 font-medium text-base border-b border-white/10"
          >
            AI Outfit Builder
          </button>
          <button
            onClick={() => { onChangeView('blog'); setIsMobileMenuOpen(false); }}
            className="block w-full text-left py-2 text-white font-medium text-base border-b border-white/10"
          >
            Editorial Magazine
          </button>
          <button
            onClick={() => { onOpenAdmin(); setIsMobileMenuOpen(false); }}
            className="block w-full text-left py-2 text-neutral-400 hover:text-white text-sm"
          >
            Admin Dashboard
          </button>
        </div>
      )}
    </header>
  );
};
