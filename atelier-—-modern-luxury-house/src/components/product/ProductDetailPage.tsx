import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  ShoppingBag, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Sparkles, 
  Check, 
  Share2, 
  ThumbsUp, 
  MessageSquare,
  Plus,
  Minus,
  Maximize2,
  X,
  Star,
  Ruler,
  ChevronLeft,
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { RatingStars } from '../common/RatingStars';
import { ProductCard } from '../common/ProductCard';
import { MOCK_REVIEWS, MOCK_QUESTIONS } from '../../data/mockProducts';
import { Review, Product } from '../../types';

export const ProductDetailPage: React.FC = () => {
  const { 
    selectedProduct, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    formatPrice, 
    navigateTo,
    products,
    showToast
  } = useShop();

  const product = selectedProduct;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'reviews' | 'qa'>('details');
  
  // Image Hover Zoom State
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({});
  const [isHoverZoomed, setIsHoverZoomed] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Modal States
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isWriteReviewOpen, setIsWriteReviewOpen] = useState(false);
  
  // Review form state
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewTitle, setNewReviewTitle] = useState('');
  const [newReviewContent, setNewReviewContent] = useState('');
  const [reviewsList, setReviewsList] = useState<Review[]>(MOCK_REVIEWS);

  // Sticky Bar Visibility state
  const [showStickyBar, setShowStickyBar] = useState(false);
  const mainCtaRef = useRef<HTMLDivElement>(null);

  // Frequently bought together selections
  const bundleProducts = products.filter((p) => product.frequentlyBoughtWith?.includes(p.id));
  const [selectedBundleIds, setSelectedBundleIds] = useState<string[]>(
    bundleProducts.map((p) => p.id)
  );

  const isWishlisted = isInWishlist(product.id);
  const selectedColor = product.colors[selectedColorIndex] || product.colors[0] || { name: 'Standard', hex: '#000000' };
  const selectedSize = product.sizes[selectedSizeIndex] || product.sizes[0] || 'Standard';

  // Calculate bundle pricing dynamically
  const activeBundleItems = bundleProducts.filter((b) => selectedBundleIds.includes(b.id));
  const bundleTotalPrice = product.price + activeBundleItems.reduce((acc, b) => acc + b.price, 0);

  // Intersection Observer for Sticky Bar
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Show sticky bar when main CTA is NOT intersecting (scrolled past)
        setShowStickyBar(!entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    const currentRef = mainCtaRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  // Hover Zoom Movement Handler
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: 'scale(2.2)'
    });
  };

  const handleBuyNow = () => {
    addToCart(product, selectedColor, selectedSize, quantity);
    navigateTo('checkout');
  };

  const handleToggleBundleItem = (id: string) => {
    if (selectedBundleIds.includes(id)) {
      setSelectedBundleIds(selectedBundleIds.filter((item) => item !== id));
    } else {
      setSelectedBundleIds([...selectedBundleIds, id]);
    }
  };

  const handleAddBundleToBag = () => {
    addToCart(product, selectedColor, selectedSize, quantity);
    activeBundleItems.forEach((item) => {
      addToCart(item, item.colors[0], item.sizes[0] || 'Standard', 1);
    });
    showToast('Bundle Added', 'All selected bundle creations added to your bag.', 'success');
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewTitle.trim() || !newReviewContent.trim()) {
      showToast('Form Incomplete', 'Please fill in both title and review content.', 'info');
      return;
    }

    const created: Review = {
      id: `rev-${Date.now()}`,
      author: 'You (Verified Patron)',
      rating: newReviewRating,
      title: newReviewTitle,
      content: newReviewContent,
      date: 'Just Now',
      helpfulCount: 0,
      verified: true
    };

    setReviewsList([created, ...reviewsList]);
    setIsWriteReviewOpen(false);
    setNewReviewTitle('');
    setNewReviewContent('');
    showToast('Review Submitted', 'Thank you for sharing your patron review.', 'success');
  };

  // Related products (same category or brand, excluding current)
  const relatedProducts = products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.brand === product.brand))
    .slice(0, 4);

  return (
    <div className="bg-[#FAF8F5] dark:bg-neutral-950 min-h-screen py-8 md:py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-8">
          <button onClick={() => navigateTo('landing')} className="hover:text-black dark:hover:text-white transition-colors cursor-pointer">
            Home
          </button>
          <span>/</span>
          <button onClick={() => navigateTo('shop')} className="hover:text-black dark:hover:text-white transition-colors cursor-pointer capitalize">
            {product.category}
          </button>
          <span>/</span>
          <span className="text-[#C5A059] font-bold truncate">{product.name}</span>
        </div>

        {/* Hero Product View: Left Gallery, Right Options */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-14 mb-16">
          
          {/* Gallery Column */}
          <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
            
            {/* Vertical Thumbnail Rail */}
            {product.images.length > 1 && (
              <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto max-h-[620px] pb-2 md:pb-0 no-scrollbar">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-24 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 bg-white dark:bg-neutral-900 cursor-pointer ${
                      activeImageIndex === idx 
                        ? 'border-neutral-900 dark:border-neutral-100 shadow-md scale-105' 
                        : 'border-neutral-200 dark:border-neutral-800 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Main Stage with Hover Lens & Lightbox Zoom */}
            <div 
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsHoverZoomed(true)}
              onMouseLeave={() => {
                setIsHoverZoomed(false);
                setZoomStyle({});
              }}
              onClick={() => setIsLightboxOpen(true)}
              className="relative flex-1 aspect-[3/4] rounded-2xl overflow-hidden bg-[#F3EFE6] dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 cursor-zoom-in shadow-xl group"
            >
              <img
                src={product.images[activeImageIndex] || product.images[0]}
                alt={product.name}
                style={isHoverZoomed ? zoomStyle : {}}
                className="w-full h-full object-cover object-center transition-transform duration-200 ease-out"
              />

              {/* Top Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2 z-10 pointer-events-none">
                {product.isNew && (
                  <span className="px-3 py-1 text-[10px] font-bold tracking-widest uppercase bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950 rounded-full shadow-sm">
                    Haute Drop
                  </span>
                )}
                {product.stockCount <= 5 && (
                  <span className="px-3 py-1 text-[10px] font-bold tracking-widest uppercase bg-[#8B263E] text-white rounded-full shadow-sm animate-pulse">
                    Only {product.stockCount} Pieces Available
                  </span>
                )}
              </div>

              {/* Fullscreen Expand Button Overlay */}
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setIsLightboxOpen(true);
                }}
                className="absolute bottom-4 right-4 p-3 bg-white/90 dark:bg-neutral-900/90 text-neutral-900 dark:text-neutral-100 rounded-full shadow-md hover:scale-110 transition-transform flex items-center gap-1.5 text-xs font-semibold backdrop-blur-md cursor-pointer"
              >
                <Maximize2 className="w-4 h-4 text-[#C5A059]" />
                <span className="hidden sm:inline">Inspect High-Res</span>
              </button>
            </div>

          </div>

          {/* Product Purchasing Options Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              
              {/* Brand & Ratings */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A059]">
                  {product.brand}
                </span>
                <div className="flex items-center gap-3">
                  <RatingStars rating={product.rating} count={product.reviewCount} />
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.href);
                      showToast('Link Copied', 'Product link copied to clipboard.', 'info');
                    }}
                    className="p-2 text-neutral-400 hover:text-black dark:hover:text-white transition-colors cursor-pointer" 
                    title="Share Creation"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl font-serif font-bold text-neutral-900 dark:text-neutral-100 leading-tight mb-3">
                {product.name}
              </h1>

              {/* SKU & Stock indicator */}
              <div className="flex items-center gap-3 text-xs text-neutral-500 dark:text-neutral-400 mb-4 font-mono">
                <span>SKU: {product.sku}</span>
                <span>•</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> In Stock & Ready to Dispatch
                </span>
              </div>

              {/* Price & DDP Badge */}
              <div className="flex flex-wrap items-baseline gap-4 mb-6">
                <span className="text-3xl font-bold font-serif text-neutral-900 dark:text-neutral-100">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-lg text-neutral-400 dark:text-neutral-500 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
                  Duties & Taxes Included (DDP)
                </span>
              </div>

              {/* Description */}
              <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal mb-6">
                {product.description}
              </p>

              {/* Color Swatch Selector */}
              {product.colors.length > 0 && (
                <div className="mb-6">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200 mb-2.5">
                    <span>Shade / Colorway:</span>
                    <span className="text-[#C5A059] font-serif font-bold">{selectedColor.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    {product.colors.map((c, idx) => (
                      <button
                        key={c.name}
                        onClick={() => setSelectedColorIndex(idx)}
                        className={`w-10 h-10 rounded-full border-2 transition-all flex items-center justify-center cursor-pointer ${
                          selectedColorIndex === idx 
                            ? 'border-neutral-900 dark:border-neutral-100 ring-2 ring-[#C5A059] scale-110 shadow-md' 
                            : 'border-neutral-300 dark:border-neutral-700 hover:scale-105'
                        }`}
                        style={{ backgroundColor: c.hex }}
                        title={c.name}
                      >
                        {selectedColorIndex === idx && (
                          <Check className={`w-4 h-4 ${['#FFFFFF', '#FAF5EE', '#F5F2EB', '#EBEAE6'].includes(c.hex) ? 'text-black' : 'text-white'}`} />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selector with Size Guide Trigger */}
              {product.sizes.length > 0 && (
                <div className="mb-6">
                  <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200 mb-2.5">
                    <span>Select Size:</span>
                    <button 
                      onClick={() => setIsSizeGuideOpen(true)}
                      className="text-[#C5A059] underline font-medium hover:text-black dark:hover:text-white flex items-center gap-1 cursor-pointer"
                    >
                      <Ruler className="w-3.5 h-3.5" /> Bespoke Fit Guide
                    </button>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {product.sizes.map((sz, idx) => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSizeIndex(idx)}
                        className={`py-3 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                          selectedSizeIndex === idx 
                            ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950 border-neutral-900 dark:border-neutral-100 shadow-md font-bold' 
                            : 'bg-white dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 border-neutral-300 dark:border-neutral-800 hover:border-neutral-500'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="mb-8">
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200 mb-2">
                  Quantity:
                </label>
                <div className="inline-flex items-center bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-800 rounded-xl p-1 shadow-xs">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center text-sm font-bold text-neutral-900 dark:text-neutral-100 font-mono">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Main Action Buttons (Referenced by sticky bar scroll observer) */}
              <div ref={mainCtaRef} className="space-y-3">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => addToCart(product, selectedColor, selectedSize, quantity)}
                    className="flex-1 py-4 px-8 bg-neutral-900 hover:bg-black text-white dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-white font-bold text-xs uppercase tracking-[0.2em] rounded-xl shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4 text-[#C5A059]" /> Add To Shopping Bag
                  </button>

                  <button
                    onClick={() => toggleWishlist(product)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer ${
                      isWishlisted 
                        ? 'bg-neutral-900 text-[#C5A059] border-neutral-900 dark:bg-neutral-100 dark:border-neutral-100' 
                        : 'bg-white dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 border-neutral-300 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                    }`}
                    title="Save to Private Wishlist"
                  >
                    <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-[#C5A059]' : ''}`} />
                  </button>
                </div>

                <button
                  onClick={handleBuyNow}
                  className="w-full py-4 bg-[#C5A059] hover:bg-[#d6b068] text-black font-bold text-xs uppercase tracking-[0.2em] rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  Buy Now — Express Checkout <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

            {/* Guarantees Box */}
            <div className="p-4 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200/90 dark:border-neutral-800 space-y-3 text-xs text-neutral-600 dark:text-neutral-400 shadow-xs">
              <div className="flex items-center gap-2.5">
                <Truck className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                <span><strong>Complimentary Express Shipping:</strong> Dispatched via DHL Premier (2-4 Days)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                <span><strong>Authenticity Guarantee:</strong> Includes signed certificate & serial stamp</span>
              </div>
              <div className="flex items-center gap-2.5">
                <RotateCcw className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                <span><strong>30-Day White-Glove Returns:</strong> Complimentary home courier pickup</span>
              </div>
            </div>

          </div>

        </div>

        {/* Frequently Bought Together Bundle Module */}
        {bundleProducts.length > 0 && (
          <div className="mb-16 p-6 sm:p-8 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200/90 dark:border-neutral-800 shadow-md">
            <h3 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100 mb-1">
              Frequently Curated Together
            </h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-6">
              Complete the iconic ATELIER silhouette with these complementary creations.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 flex flex-wrap items-center gap-4">
                
                {/* Main Product Card */}
                <div className="flex items-center gap-3 p-3 bg-[#FAF8F5] dark:bg-neutral-800/80 rounded-xl border border-neutral-200 dark:border-neutral-700 w-full sm:w-64">
                  <input type="checkbox" checked disabled className="accent-[#C5A059] w-4 h-4" />
                  <img src={product.images[0]} alt="" className="w-12 h-14 object-cover rounded-lg" />
                  <div className="overflow-hidden">
                    <p className="text-xs font-bold text-neutral-900 dark:text-neutral-100 truncate">{product.name}</p>
                    <p className="text-xs text-[#C5A059] font-bold font-mono">{formatPrice(product.price)}</p>
                  </div>
                </div>

                <Plus className="w-5 h-5 text-neutral-400 hidden sm:block" />

                {/* Bundle Items with Checkboxes */}
                {bundleProducts.map((item) => {
                  const isChecked = selectedBundleIds.includes(item.id);
                  return (
                    <div 
                      key={item.id} 
                      onClick={() => handleToggleBundleItem(item.id)}
                      className={`flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer w-full sm:w-64 ${
                        isChecked 
                          ? 'bg-[#FAF8F5] dark:bg-neutral-800 border-neutral-400 dark:border-neutral-600' 
                          : 'bg-neutral-100/50 dark:bg-neutral-900/50 border-neutral-200 dark:border-neutral-800 opacity-60'
                      }`}
                    >
                      <input 
                        type="checkbox" 
                        checked={isChecked} 
                        onChange={() => {}} 
                        className="accent-[#C5A059] w-4 h-4 cursor-pointer" 
                      />
                      <img src={item.images[0]} alt="" className="w-12 h-14 object-cover rounded-lg" />
                      <div className="overflow-hidden">
                        <p className="text-xs font-bold text-neutral-900 dark:text-neutral-100 truncate">{item.name}</p>
                        <p className="text-xs text-[#C5A059] font-bold font-mono">{formatPrice(item.price)}</p>
                      </div>
                    </div>
                  );
                })}

              </div>

              {/* Total Price & Bundle Add CTA */}
              <div className="lg:col-span-4 p-5 bg-[#FAF8F5] dark:bg-neutral-800/60 rounded-xl border border-neutral-200 dark:border-neutral-700 text-center space-y-3">
                <p className="text-xs text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">Bundle Total Price:</p>
                <p className="text-2xl font-serif font-bold text-neutral-900 dark:text-neutral-100">{formatPrice(bundleTotalPrice)}</p>
                <button
                  onClick={handleAddBundleToBag}
                  className="w-full py-3.5 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 hover:bg-black dark:hover:bg-white text-xs font-bold uppercase tracking-widest rounded-xl transition-colors cursor-pointer shadow-sm"
                >
                  Add Entire Bundle To Bag
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Detailed Information Tabs (Materials, Reviews, Concierge Q&A) */}
        <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200/90 dark:border-neutral-800 p-6 md:p-10 shadow-md mb-16">
          
          {/* Tabs Bar */}
          <div className="flex border-b border-neutral-200 dark:border-neutral-800 mb-8 gap-8 overflow-x-auto">
            {[
              { id: 'details', label: 'Materials & Tailoring Specs' },
              { id: 'reviews', label: `Patron Reviews (${reviewsList.length})` },
              { id: 'qa', label: 'Questions & Concierge Q&A' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-4 text-xs font-bold uppercase tracking-widest transition-colors relative whitespace-nowrap cursor-pointer ${
                  activeTab === tab.id ? 'text-[#C5A059]' : 'text-neutral-500 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.span 
                    layoutId="activeTabBorder"
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-[#C5A059]" 
                  />
                )}
              </button>
            ))}
          </div>

          {/* Tab 1: Materials & Specs */}
          {activeTab === 'details' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
              <div className="space-y-4">
                <h4 className="font-serif font-bold text-lg text-neutral-900 dark:text-neutral-100">Composition & Craft Notes</h4>
                <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed font-light">{product.materials}</p>
                <ul className="space-y-2 list-disc list-inside text-neutral-600 dark:text-neutral-300 text-xs">
                  {product.details.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="font-serif font-bold text-lg text-neutral-900 dark:text-neutral-100">Courier & Protection Protocol</h4>
                <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">{product.shippingInfo}</p>
                <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">{product.returnPolicy}</p>
              </div>
            </div>
          )}

          {/* Tab 2: Reviews */}
          {activeTab === 'reviews' && (
            <div className="space-y-8">
              
              {/* Rating Summary Bar */}
              <div className="flex flex-col md:flex-row items-center justify-between p-6 bg-[#FAF8F5] dark:bg-neutral-800/60 rounded-xl border border-neutral-200 dark:border-neutral-800 gap-6">
                <div className="text-center md:text-left">
                  <p className="text-4xl font-serif font-bold text-neutral-900 dark:text-neutral-100">{product.rating.toFixed(1)}</p>
                  <RatingStars rating={product.rating} count={reviewsList.length} size="lg" />
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">Based on verified patron transactions</p>
                </div>

                <button 
                  onClick={() => setIsWriteReviewOpen(true)}
                  className="py-3 px-6 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-black dark:hover:bg-white transition-colors cursor-pointer shadow-sm"
                >
                  Write Patron Review
                </button>
              </div>

              {/* Patron Reviews List */}
              <div className="space-y-6">
                {reviewsList.map((rev) => (
                  <div key={rev.id} className="p-6 bg-[#FAF8F5] dark:bg-neutral-800/40 rounded-xl border border-neutral-200/80 dark:border-neutral-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {rev.avatar ? (
                          <img src={rev.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-bold flex items-center justify-center">
                            {rev.author[0]}
                          </div>
                        )}
                        <div>
                          <p className="text-xs font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-1.5">
                            {rev.author}
                            {rev.verified && (
                              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-normal">Verified Patron</span>
                            )}
                          </p>
                          <RatingStars rating={rev.rating} showNumber={false} size="sm" />
                        </div>
                      </div>
                      <span className="text-[11px] text-neutral-400 font-mono">{rev.date}</span>
                    </div>

                    <h5 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">{rev.title}</h5>
                    <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">{rev.content}</p>

                    <div className="flex items-center gap-4 pt-2 text-[11px] text-neutral-400">
                      <button className="flex items-center gap-1 hover:text-black dark:hover:text-white transition-colors cursor-pointer">
                        <ThumbsUp className="w-3.5 h-3.5" /> Helpful ({rev.helpfulCount})
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Concierge Q&A */}
          {activeTab === 'qa' && (
            <div className="space-y-6">
              {MOCK_QUESTIONS.map((qa) => (
                <div key={qa.id} className="p-6 bg-[#FAF8F5] dark:bg-neutral-800/40 rounded-xl border border-neutral-200 dark:border-neutral-800 space-y-3">
                  <div className="flex items-start gap-3">
                    <MessageSquare className="w-4 h-4 text-[#C5A059] mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-neutral-900 dark:text-neutral-100">Q: {qa.question}</p>
                      <p className="text-[10px] text-neutral-400">Asked by {qa.author} on {qa.date}</p>
                    </div>
                  </div>

                  <div className="p-4 bg-white dark:bg-neutral-900 rounded-lg border border-neutral-200 dark:border-neutral-800 ml-7 space-y-1">
                    <p className="text-xs font-semibold text-[#C5A059]">{qa.answerAuthor}:</p>
                    <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">{qa.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Related Atelier Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h3 className="text-2xl font-serif font-bold text-neutral-900 dark:text-neutral-100 mb-6">
              Complementary Atelier Creations
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        )}

      </div>

      {/* STICKY ADD TO CART BAR (Appears on scroll) */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md border-t border-neutral-200 dark:border-neutral-800 py-3 px-4 shadow-2xl"
          >
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
              
              <div className="flex items-center gap-3 overflow-hidden">
                <img 
                  src={product.images[0]} 
                  alt="" 
                  className="w-10 h-12 object-cover rounded-lg border border-neutral-200 dark:border-neutral-700" 
                />
                <div className="hidden sm:block overflow-hidden">
                  <p className="text-xs font-bold text-neutral-900 dark:text-neutral-100 truncate">{product.name}</p>
                  <p className="text-xs text-[#C5A059] font-serif font-bold">{formatPrice(product.price)}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="hidden md:inline-block text-xs text-neutral-500 font-semibold">
                  Size: <strong className="text-neutral-900 dark:text-neutral-100">{selectedSize}</strong>
                </span>

                <button
                  onClick={() => addToCart(product, selectedColor, selectedSize, quantity)}
                  className="py-3 px-6 bg-neutral-900 hover:bg-black text-white dark:bg-neutral-100 dark:text-neutral-950 text-xs font-bold uppercase tracking-widest rounded-xl transition-colors shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#C5A059]" /> Add To Bag ({formatPrice(product.price)})
                </button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LIGHTBOX ZOOM MODAL */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-6 right-6 p-3 text-white hover:text-[#C5A059] transition-colors cursor-pointer"
            >
              <X className="w-8 h-8" />
            </button>

            <div className="relative max-w-4xl max-h-[85vh] w-full h-full flex items-center justify-center">
              <img
                src={product.images[activeImageIndex] || product.images[0]}
                alt={product.name}
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              />

              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImageIndex((prev) => (prev === 0 ? product.images.length - 1 : prev - 1))}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/20 hover:bg-white/40 text-white rounded-full backdrop-blur-md transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={() => setActiveImageIndex((prev) => (prev === product.images.length - 1 ? 0 : prev + 1))}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/20 hover:bg-white/40 text-white rounded-full backdrop-blur-md transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SIZE GUIDE MODAL */}
      <AnimatePresence>
        {isSizeGuideOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-neutral-900 rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-neutral-200 dark:border-neutral-800 space-y-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-neutral-200 dark:border-neutral-800">
                <h3 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                  <Ruler className="w-5 h-5 text-[#C5A059]" /> Bespoke Size & Fit Protocol
                </h3>
                <button 
                  onClick={() => setIsSizeGuideOpen(false)}
                  className="p-1 text-neutral-400 hover:text-black dark:hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                All ATELIER pieces are cut to precise European standards. For oversized outerwear, order your standard size.
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-neutral-700 dark:text-neutral-300">
                  <thead className="bg-[#FAF8F5] dark:bg-neutral-800 font-bold uppercase text-[10px] tracking-wider text-neutral-500 dark:text-neutral-400">
                    <tr>
                      <th className="p-3">Size Tag</th>
                      <th className="p-3">Chest (in)</th>
                      <th className="p-3">Waist (in)</th>
                      <th className="p-3">Hip (in)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                    <tr>
                      <td className="p-3 font-bold">36 (XS)</td>
                      <td className="p-3">34 - 36</td>
                      <td className="p-3">28 - 30</td>
                      <td className="p-3">35 - 37</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">38 (S)</td>
                      <td className="p-3">36 - 38</td>
                      <td className="p-3">30 - 32</td>
                      <td className="p-3">37 - 39</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">40 (M)</td>
                      <td className="p-3">38 - 40</td>
                      <td className="p-3">32 - 34</td>
                      <td className="p-3">39 - 41</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">42 (L)</td>
                      <td className="p-3">40 - 42</td>
                      <td className="p-3">34 - 36</td>
                      <td className="p-3">41 - 43</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <button
                onClick={() => setIsSizeGuideOpen(false)}
                className="w-full py-3 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 font-bold text-xs uppercase tracking-widest rounded-xl cursor-pointer"
              >
                Close Size Protocol
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WRITE REVIEW MODAL */}
      <AnimatePresence>
        {isWriteReviewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-neutral-900 rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-neutral-200 dark:border-neutral-800 space-y-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-neutral-200 dark:border-neutral-800">
                <h3 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100">
                  Submit Patron Review
                </h3>
                <button 
                  onClick={() => setIsWriteReviewOpen(false)}
                  className="p-1 text-neutral-400 hover:text-black dark:hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmitReview} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300 mb-2">
                    Patron Rating:
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setNewReviewRating(star)}
                        className="p-1 cursor-pointer transition-transform hover:scale-110"
                      >
                        <Star className={`w-6 h-6 ${star <= newReviewRating ? 'fill-[#C5A059] text-[#C5A059]' : 'text-neutral-300 dark:text-neutral-700'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300 mb-1">
                    Review Headline
                  </label>
                  <input
                    type="text"
                    required
                    value={newReviewTitle}
                    onChange={(e) => setNewReviewTitle(e.target.value)}
                    placeholder="e.g. Exceptional Tailoring & Drape"
                    className="w-full px-4 py-2.5 bg-[#FAF8F5] dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl text-xs text-neutral-900 dark:text-neutral-100 outline-none focus:border-[#C5A059]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300 mb-1">
                    Your Review Feedback
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={newReviewContent}
                    onChange={(e) => setNewReviewContent(e.target.value)}
                    placeholder="Share your feedback on fit, fabric texture, and craftsmanship..."
                    className="w-full px-4 py-2.5 bg-[#FAF8F5] dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl text-xs text-neutral-900 dark:text-neutral-100 outline-none focus:border-[#C5A059]"
                  />
                </div>

                <div className="pt-2 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setIsWriteReviewOpen(false)}
                    className="flex-1 py-3 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-bold text-xs uppercase tracking-widest rounded-xl cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 font-bold text-xs uppercase tracking-widest rounded-xl cursor-pointer shadow-sm"
                  >
                    Submit Review
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
