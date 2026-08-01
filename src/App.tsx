import React, { useState } from 'react';
import { 
  Sparkles, Layers, ArrowRight, ShieldCheck, Zap, 
  Award, Eye, ShoppingBag, Star, RefreshCw, Compass 
} from 'lucide-react';
import { LiquidGlassBackground } from './components/LiquidGlassBackground';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { AuraDnaModal } from './components/AuraDnaModal';
import { AiOutfitBuilderModal } from './components/AiOutfitBuilderModal';
import { ShopView } from './components/ShopView';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { UserAccountModal } from './components/UserAccountModal';
import { EditorialBlogModal } from './components/EditorialBlogModal';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { StyleAssistantChat } from './components/StyleAssistantChat';
import { StyleUniverseExplorer } from './components/StyleUniverseExplorer';
import { StyleFinderModal } from './components/StyleFinderModal';
import { Footer } from './components/Footer';

import { INITIAL_PRODUCTS, INITIAL_LOYALTY, INITIAL_REVIEWS, INITIAL_BLOG_ARTICLES } from './data/mockData';
import { INITIAL_AESTHETICS } from './data/aestheticsData';
import { Product, CartItem, Order, AuraProfile, LoyaltyStatus, StyleAesthetic } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'shop' | 'journal' | 'universe'>('home');
  const [isAuraDnaOpen, setIsAuraDnaOpen] = useState(false);
  const [isOutfitBuilderOpen, setIsOutfitBuilderOpen] = useState(false);
  const [isStyleFinderOpen, setIsStyleFinderOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // AESTHETICS STATE
  const [aesthetics, setAesthetics] = useState<StyleAesthetic[]>(INITIAL_AESTHETICS);
  const [activeAesthetic, setActiveAesthetic] = useState<StyleAesthetic | null>(INITIAL_AESTHETICS[0]);

  // DATA STATES
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [selectedProductForModal, setSelectedProductForModal] = useState<Product | null>(null);
  const [anchorForOutfit, setAnchorForOutfit] = useState<Product | null>(null);
  const [activeAuraProfile, setActiveAuraProfile] = useState<AuraProfile | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 'cart-1',
      product: INITIAL_PRODUCTS[0], // Phantom Matrix 01 Sneaker
      quantity: 1,
      selectedColor: 'Obsidian Cyan',
      selectedSize: 'EU 42'
    }
  ]);
  const [wishlistIds, setWishlistIds] = useState<string[]>(['p1', 's1']);
  const [couponDiscount, setCouponDiscount] = useState<number>(0);
  const [loyalty, setLoyalty] = useState<LoyaltyStatus>(INITIAL_LOYALTY);
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'ORD-982143',
      createdAt: '2026-07-28',
      items: [],
      totalAmount: 420,
      shippingAddress: {
        fullName: 'Alex Vance',
        email: 'alex.vance@auraclub.fashion',
        street: '742 Fifth Ave',
        city: 'New York',
        postalCode: '10019',
        country: 'United States'
      },
      status: 'Shipped',
      trackingNumber: 'TRK-90182374'
    }
  ]);

  // CART HANDLERS
  const handleAddToCart = (product: Product, color: string, size: string) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id && item.selectedSize === size && item.selectedColor === color);
      if (existing) {
        return prev.map(item => item.id === existing.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, {
        id: 'cart-' + Date.now() + Math.random(),
        product,
        quantity: 1,
        selectedColor: color,
        selectedSize: size
      }];
    });
    setIsCartOpen(true);
  };

  const handleQuickAdd = (product: Product) => {
    handleAddToCart(product, product.colorOptions[0]?.name || 'Standard', product.sizeOptions[0] || 'Standard');
  };

  const handleAddOutfitToCart = (outfitProducts: Product[]) => {
    outfitProducts.forEach(p => handleQuickAdd(p));
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds(prev => 
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  const handleApplyCoupon = (code: string) => {
    if (code.trim().toUpperCase() === 'AURACLUB20') {
      setCouponDiscount(20);
      return true;
    }
    return false;
  };

  const handleOrderComplete = (newOrder: Order) => {
    setOrders(prev => [newOrder, ...prev]);
    setCartItems([]);
    setLoyalty(prev => ({
      ...prev,
      points: prev.points + Math.round(newOrder.totalAmount)
    }));
  };

  const handleAddProduct = (newProd: Product) => {
    setProducts(prev => [newProd, ...prev]);
  };

  // CALCULATED SUBTOTAL
  const cartSubtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const grandTotal = cartSubtotal - (cartSubtotal * couponDiscount) / 100;

  return (
    <div className="relative min-h-screen bg-black text-white font-sans selection:bg-cyan-400 selection:text-black overflow-x-hidden">
      
      {/* REAL-TIME LIQUID GLASS ANIMATED CANVAS */}
      <LiquidGlassBackground activeAuraProfile={activeAuraProfile} />

      {/* HEADER NAVIGATION */}
      <Header
        currentView={activeTab === 'journal' ? 'blog' : activeTab}
        onChangeView={(view) => setActiveTab(view === 'blog' ? 'journal' : view)}
        cartCount={cartItems.reduce((s, i) => s + i.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAuraDna={() => setIsAuraDnaOpen(true)}
        onOpenOutfitBuilder={() => setIsOutfitBuilderOpen(true)}
        onOpenStyleFinder={() => setIsStyleFinderOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenWishlist={() => setIsAccountOpen(true)}
        isDarkMode={true}
        onToggleDarkMode={() => {}}
        activeAuraProfile={activeAuraProfile}
        products={products}
        onSelectProduct={setSelectedProductForModal}
      />

      {/* MAIN VIEW SWITCHER */}
      <main className="relative z-10 pt-20">
        
        {/* HOMEPAGE VIEW */}
        {activeTab === 'home' && (
          <div className="space-y-16 lg:space-y-24">
            
            {/* HERO SECTION */}
            <Hero
              onOpenAuraDna={() => setIsAuraDnaOpen(true)}
              onOpenShop={() => setActiveTab('shop')}
              onOpenStyleUniverse={() => setActiveTab('universe')}
              featuredProducts={products}
              onSelectProduct={setSelectedProductForModal}
              activeAesthetic={activeAesthetic}
            />

            {/* AESTHETIC STYLE UNIVERSE CAROUSEL SECTION */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-6">
                <div className="space-y-1">
                  <div className="text-xs font-mono uppercase text-cyan-400 flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Aesthetic Style Discovery</span>
                  </div>
                  <h2 className="text-3xl font-black text-white uppercase tracking-tight font-display">
                    Explore Style Universes.
                  </h2>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsStyleFinderOpen(true)}
                    className="px-5 py-2.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 font-bold text-xs uppercase tracking-wider hover:bg-cyan-400/20 transition-all flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Take Style Quiz</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('universe')}
                    className="text-xs font-mono text-cyan-300 hover:text-white flex items-center gap-1 font-bold"
                  >
                    View All ({aesthetics.length} Styles) <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Aesthetic Cards Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {aesthetics.slice(0, 4).map((a) => (
                  <div
                    key={a.id}
                    onClick={() => {
                      setActiveAesthetic(a);
                    }}
                    className={`relative rounded-3xl overflow-hidden border p-6 h-64 flex flex-col justify-between cursor-pointer group transition-all duration-500 ${
                      activeAesthetic?.id === a.id
                        ? 'border-cyan-400 ring-1 ring-cyan-400 shadow-xl shadow-cyan-400/20'
                        : 'border-white/10 hover:border-white/30 bg-white/[0.02]'
                    }`}
                  >
                    <img
                      src={a.coverImage}
                      alt={a.name}
                      className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-50 group-hover:opacity-75"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                    <div className="relative z-10 flex justify-between items-start">
                      <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-black/60 border border-white/15 text-cyan-300">
                        {a.family}
                      </span>
                      {activeAesthetic?.id === a.id && (
                        <span className="text-[9px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-cyan-400 text-black">
                          ACTIVE
                        </span>
                      )}
                    </div>

                    <div className="relative z-10 space-y-1">
                      <h3 className="text-xl font-black text-white uppercase font-display group-hover:text-cyan-300 transition-colors">
                        {a.name}
                      </h3>
                      <p className="text-xs text-neutral-300 line-clamp-1 italic font-light">
                        "{a.tagline}"
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* AURA DNA AI PERSONALIZATION BANNER */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-blue-950/80 via-indigo-950/60 to-purple-950/80 border border-cyan-400/30 shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
                
                <div className="space-y-4 max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/20 text-cyan-300 text-xs font-mono uppercase border border-cyan-400/40">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    <span>SYNTHETIC STOREFRONT ENGINE</span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
                    Transform The Entire Storefront to Match Your Mood.
                  </h2>

                  <p className="text-sm text-neutral-300 leading-relaxed font-sans">
                    Upload your selfie, street style photo, or select aesthetic archetypes. Our server-side Gemini AI model restructures the color spectrum, product weights, scent pairings, and hero recommendations instantly.
                  </p>
                </div>

                <div className="shrink-0 flex flex-col gap-3 w-full sm:w-auto">
                  <button
                    onClick={() => setIsAuraDnaOpen(true)}
                    className="px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 text-black font-extrabold text-xs uppercase tracking-wider shadow-xl shadow-cyan-400/20 hover:scale-105 transition-all flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Launch AURA DNA Synthesis</span>
                  </button>
                  <div className="text-[11px] font-mono text-cyan-300/80 text-center">
                    {activeAuraProfile ? `Active: ${activeAuraProfile.archetype}` : 'No profile active'}
                  </div>
                </div>

              </div>
            </section>

            {/* TRENDING DROP CATALOG GRID */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <div className="text-xs font-mono uppercase text-cyan-400">Limited Edition 2026 Collection</div>
                  <h2 className="text-3xl font-black text-white uppercase tracking-tight">Featured Drop Items</h2>
                </div>
                <button
                  onClick={() => setActiveTab('shop')}
                  className="text-xs font-mono text-cyan-300 hover:text-white flex items-center gap-1 font-bold"
                >
                  View Full Storefront ({products.length} Items) <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.slice(0, 4).map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onSelect={setSelectedProductForModal}
                    onQuickAdd={handleQuickAdd}
                    onToggleWishlist={handleToggleWishlist}
                    isWishlisted={wishlistIds.includes(p.id)}
                    activeAuraProfile={activeAuraProfile}
                  />
                ))}
              </div>
            </section>

            {/* AI OUTFIT BUILDER CTA SECTION */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="p-8 sm:p-12 rounded-[32px] bg-white/[0.03] border border-white/10 backdrop-blur-2xl relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-2xl">
                
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/20 text-purple-300 text-xs font-mono uppercase tracking-widest border border-purple-400/30">
                    <Layers className="w-3.5 h-3.5 text-purple-400" />
                    <span>SMART LOOKBOOK GENERATOR</span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight font-display">
                    Generate Entire Outfits in One Click.
                  </h2>

                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-sans max-w-xl">
                    Pick a centerpiece item—like our 500GSM Cyber Liquid Hoodie or 3D Pneumatic Sneaker—and AI will construct an entire outfit board, complete with matching molecular fragrance notes and accessories.
                  </p>

                  <button
                    onClick={() => setIsOutfitBuilderOpen(true)}
                    className="px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs uppercase tracking-widest shadow-xl shadow-purple-500/25 hover:scale-105 transition-all flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-purple-200" />
                    <span>Open AI Outfit Builder</span>
                  </button>
                </div>

                <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=800&auto=format&fit=crop"
                    alt="Look 1"
                    referrerPolicy="no-referrer"
                    className="w-full h-48 object-cover rounded-2xl border border-white/10"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop"
                    alt="Look 2"
                    referrerPolicy="no-referrer"
                    className="w-full h-48 object-cover rounded-2xl border border-white/10"
                  />
                </div>

              </div>
            </section>

          </div>
        )}

        {/* STYLE UNIVERSE VIEW */}
        {activeTab === 'universe' && (
          <StyleUniverseExplorer
            aesthetics={aesthetics}
            activeAesthetic={activeAesthetic}
            onSelectAesthetic={(aes) => {
              setActiveAesthetic(aes);
              setActiveTab('home');
            }}
            products={products}
            onOpenQuickView={setSelectedProductForModal}
            onAddNewAesthetic={(newAes) => setAesthetics(prev => [newAes, ...prev])}
          />
        )}

        {/* SHOP CATALOG VIEW */}
        {activeTab === 'shop' && (
          <ShopView
            products={products}
            onSelectProduct={setSelectedProductForModal}
            onQuickAdd={handleQuickAdd}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlistIds}
            activeAuraProfile={activeAuraProfile}
            onOpenAuraDna={() => setIsAuraDnaOpen(true)}
          />
        )}

        {/* EDITORIAL JOURNAL VIEW */}
        {activeTab === 'journal' && (
          <EditorialBlogModal
            articles={INITIAL_BLOG_ARTICLES}
            onClose={() => setActiveTab('home')}
          />
        )}

      </main>

      {/* FOOTER */}
      <Footer
        onOpenAuraDna={() => setIsAuraDnaOpen(true)}
        onOpenShop={() => setActiveTab('shop')}
      />

      {/* MODAL DIALOGS & OVERLAYS */}
      <ProductQuickViewModal
        product={selectedProductForModal}
        onClose={() => setSelectedProductForModal(null)}
        onAddToCart={handleAddToCart}
        reviews={INITIAL_REVIEWS}
        activeAuraProfile={activeAuraProfile}
        onOpenOutfitBuilderWithProduct={(p) => {
          setAnchorForOutfit(p);
          setIsOutfitBuilderOpen(true);
        }}
      />

      <AuraDnaModal
        isOpen={isAuraDnaOpen}
        onClose={() => setIsAuraDnaOpen(false)}
        onApplyAuraProfile={(profile) => setActiveAuraProfile(profile)}
        currentProfile={activeAuraProfile}
      />

      <AiOutfitBuilderModal
        isOpen={isOutfitBuilderOpen}
        onClose={() => setIsOutfitBuilderOpen(false)}
        products={products}
        onAddOutfitToCart={handleAddOutfitToCart}
        initialAnchorProduct={anchorForOutfit}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
        couponDiscount={couponDiscount}
        onApplyCoupon={handleApplyCoupon}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onOrderComplete={handleOrderComplete}
        totalAmount={grandTotal}
      />

      <UserAccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        loyalty={loyalty}
        orders={orders}
        activeAuraProfile={activeAuraProfile}
        onOpenAuraDna={() => setIsAuraDnaOpen(true)}
      />

      <AdminDashboardModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        products={products}
        orders={orders}
        reviews={INITIAL_REVIEWS}
        onAddProduct={handleAddProduct}
      />

      <StyleFinderModal
        isOpen={isStyleFinderOpen}
        onClose={() => setIsStyleFinderOpen(false)}
        aesthetics={aesthetics}
        onApplyAesthetic={(aes) => {
          setActiveAesthetic(aes);
          setActiveTab('home');
        }}
        products={products}
        onOpenQuickView={setSelectedProductForModal}
      />

      {/* FLOATING REAL-TIME GEMINI STYLIST CHAT */}
      <StyleAssistantChat />

    </div>
  );
}
