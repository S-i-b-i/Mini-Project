import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Heart, 
  ShoppingBag, 
  User, 
  Bell, 
  Menu, 
  X, 
  ChevronDown, 
  ArrowRight,
  LogOut,
  LayoutDashboard,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { CategoryId } from '../../types';

export const Navbar: React.FC = () => {
  const { 
    navigateTo, 
    activeView, 
    cartItemCount, 
    wishlist, 
    unreadNotificationCount, 
    setSearchOpen, 
    setCartOpen, 
    openAuthModal, 
    user, 
    isLoggedIn, 
    logout,
    updateFilter,
    filters
  } = useShop();

  const [scrolled, setScrolled] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<CategoryId | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Handle sticky navbar background scroll state
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle clicking outside user dropdown or pressing Escape key
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setUserDropdown(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setUserDropdown(false);
        setActiveMegaMenu(null);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleCategoryClick = (cat: CategoryId, subcat: string = '') => {
    updateFilter('category', cat);
    if (subcat) {
      updateFilter('subcategory', subcat);
    } else {
      updateFilter('subcategory', '');
    }
    navigateTo('shop');
    setActiveMegaMenu(null);
    setMobileMenuOpen(false);
  };

  const navLinks: { id: CategoryId; label: string; subcategories: string[]; image: string; tag: string }[] = [
    {
      id: 'clothing',
      label: 'Clothing',
      subcategories: ['Coats & Jackets', 'Dresses & Trench', 'Knitwear', 'Trousers', 'Shirts & Blouses'],
      image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=800',
      tag: 'Couture Cashmere'
    },
    {
      id: 'sneakers',
      label: 'Sneakers',
      subcategories: ['Low-Top Sneakers', 'Court Sneakers', 'High-Top Sneakers', 'Vibram® Runners'],
      image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=800',
      tag: 'Artisan Footwear'
    },
    {
      id: 'perfumes',
      label: 'Perfumes',
      subcategories: ['Haute Perfumery', 'Woody & Warm', 'Fresh & Green', 'Extrait Flacons'],
      image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800',
      tag: 'Grasse Rose & Oud'
    },
    {
      id: 'accessories',
      label: 'Accessories',
      subcategories: ['Bags & Totes', 'Fine Jewelry', 'Eyewear', 'Watches', 'Leather Goods'],
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800',
      tag: 'Florentine Leather'
    }
  ];

  const isAllCreationsActive = activeView === 'shop' && (filters.category === 'all' || !filters.category);
  const isConciergeActive = activeView === 'support';
  const isWishlistActive = activeView === 'wishlist';
  const isNotificationsActive = activeView === 'notifications';

  return (
    <header 
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#FAF8F5]/95 dark:bg-neutral-950/95 backdrop-blur-md shadow-sm py-2.5 border-b border-neutral-200/80 dark:border-neutral-800/80' 
          : 'bg-[#FAF8F5] dark:bg-neutral-950 py-3.5 border-b border-neutral-200/50 dark:border-neutral-900'
      }`}
      onMouseLeave={() => setActiveMegaMenu(null)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 md:h-14 flex items-center justify-between">
        
        {/* Left Section: Mobile Menu Toggle & Luxury Brand Logo */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0 lg:flex-1">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden h-10 w-10 flex items-center justify-center text-neutral-900 dark:text-neutral-100 hover:text-[#C5A059] dark:hover:text-[#D4AF37] rounded-full hover:bg-neutral-200/60 dark:hover:bg-neutral-800/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Luxury House Logo (Dior/Louis Vuitton baseline inspired) */}
          <button 
            onClick={() => navigateTo('landing')}
            className="text-left group flex flex-col justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm py-1 cursor-pointer"
            aria-label="ATELIER Maison Home Page"
          >
            <span className="inline-flex text-xl sm:text-2xl md:text-3xl font-serif font-extrabold tracking-[0.25em] leading-none select-none">
              {['A', 'T', 'E', 'L', 'I', 'E', 'R'].map((char, index) => (
                <motion.span
                  key={index}
                  animate={{
                    color: [
                      '#C5A059',
                      '#D4AF37',
                      '#F7E7B4',
                      '#D4AF37',
                      '#C5A059',
                    ],
                    textShadow: [
                      '0 0 0px rgba(197, 160, 89, 0)',
                      '0 0 6px rgba(212, 175, 55, 0.5)',
                      '0 0 12px rgba(247, 231, 180, 0.8)',
                      '0 0 6px rgba(212, 175, 55, 0.5)',
                      '0 0 0px rgba(197, 160, 89, 0)',
                    ],
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 2.6,
                    repeat: Infinity,
                    repeatType: 'loop',
                    delay: index * 0.2,
                    ease: 'easeInOut',
                  }}
                  className="inline-block origin-bottom"
                >
                  {char}
                </motion.span>
              ))}
            </span>
            <span className="block text-[7px] sm:text-[8px] font-semibold tracking-[0.35em] text-neutral-500 dark:text-neutral-400 uppercase mt-0.5 group-hover:text-neutral-900 dark:group-hover:text-neutral-200 transition-colors leading-none">
              MAISON DE HAUTE MODE
            </span>
          </button>
        </div>

        {/* Center Section: Desktop Navigation Links */}
        <nav 
          aria-label="Primary navigation"
          className="hidden lg:flex items-center justify-center gap-3 xl:gap-5 h-full flex-none"
        >
          {/* ALL CREATIONS - Guaranteed Single Line */}
          <button
            onClick={() => {
              updateFilter('category', 'all');
              navigateTo('shop');
            }}
            className={`whitespace-nowrap inline-flex items-center h-10 px-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm cursor-pointer ${
              isAllCreationsActive
                ? 'text-[#C5A059] dark:text-[#D4AF37] font-bold border-b-2 border-[#C5A059] dark:border-[#D4AF37]' 
                : 'text-neutral-900 dark:text-neutral-100 hover:text-[#C5A059] dark:hover:text-[#D4AF37]'
            }`}
          >
            All Creations
          </button>

          {/* Department Categories */}
          {navLinks.map((item) => {
            const isCategoryActive = (activeView === 'shop' && filters.category === item.id) || activeMegaMenu === item.id;
            return (
              <div 
                key={item.id}
                onMouseEnter={() => setActiveMegaMenu(item.id)}
                className="relative flex items-center h-full"
              >
                <button
                  onClick={() => handleCategoryClick(item.id)}
                  aria-expanded={activeMegaMenu === item.id}
                  className={`whitespace-nowrap inline-flex items-center gap-1 h-10 px-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm cursor-pointer ${
                    isCategoryActive 
                      ? 'text-[#C5A059] dark:text-[#D4AF37] font-bold border-b-2 border-[#C5A059] dark:border-[#D4AF37]' 
                      : 'text-neutral-900 dark:text-neutral-100 hover:text-[#C5A059] dark:hover:text-[#D4AF37]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${isCategoryActive ? 'rotate-180 text-[#C5A059] dark:text-[#D4AF37]' : 'text-neutral-500 dark:text-neutral-400'}`} />
                </button>
              </div>
            );
          })}

          {/* Concierge Support Link */}
          <button
            onClick={() => navigateTo('support')}
            className={`whitespace-nowrap inline-flex items-center h-10 px-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm cursor-pointer ${
              isConciergeActive 
                ? 'text-[#C5A059] dark:text-[#D4AF37] font-bold border-b-2 border-[#C5A059] dark:border-[#D4AF37]' 
                : 'text-neutral-900 dark:text-neutral-100 hover:text-[#C5A059] dark:hover:text-[#D4AF37]'
            }`}
          >
            Concierge
          </button>

          {/* AI Scan Link */}
          <button
            onClick={() => navigateTo('ai-scan')}
            className={`whitespace-nowrap inline-flex items-center gap-1 h-10 px-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm cursor-pointer ${
              activeView === 'ai-scan' 
                ? 'text-[#C5A059] dark:text-[#D4AF37] font-bold border-b-2 border-[#C5A059] dark:border-[#D4AF37]' 
                : 'text-neutral-900 dark:text-neutral-100 hover:text-[#C5A059] dark:hover:text-[#D4AF37]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059] dark:text-[#D4AF37]" />
            <span>AI Scan</span>
          </button>

          {/* Admin Dashboard Link */}
          {user?.role === 'admin' && (
            <button
              onClick={() => navigateTo('admin')}
              className={`whitespace-nowrap inline-flex items-center gap-1 h-10 px-1.5 text-xs font-bold uppercase tracking-[0.12em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm cursor-pointer ${
                activeView === 'admin' 
                  ? 'text-[#C5A059] dark:text-[#D4AF37] border-b-2 border-[#C5A059] dark:border-[#D4AF37]' 
                  : 'text-amber-600 dark:text-amber-400 hover:text-[#C5A059] dark:hover:text-[#D4AF37]'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Admin</span>
            </button>
          )}
        </nav>

        {/* Right Section: Standardized Controls (Search, Notification, Wishlist, Cart, Profile) */}
        <div className="flex items-center justify-end gap-2.5 sm:gap-3.5 shrink-0 lg:flex-1">
          
          {/* 1. Search Trigger */}
          <button
            onClick={() => setSearchOpen(true)}
            className="h-10 w-10 flex items-center justify-center text-neutral-900 dark:text-neutral-100 hover:text-[#C5A059] dark:hover:text-[#D4AF37] rounded-full hover:bg-neutral-200/60 dark:hover:bg-neutral-800/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] cursor-pointer"
            aria-label="Search Catalog"
            title="Search Creations"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* 2. Notification Button */}
          <button
            onClick={() => navigateTo('notifications')}
            className={`relative h-10 w-10 flex items-center justify-center rounded-full hover:bg-neutral-200/60 dark:hover:bg-neutral-800/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] cursor-pointer ${
              isNotificationsActive 
                ? 'text-[#C5A059] dark:text-[#D4AF37]' 
                : 'text-neutral-900 dark:text-neutral-100 hover:text-[#C5A059] dark:hover:text-[#D4AF37]'
            }`}
            aria-label={`View Notifications (${unreadNotificationCount} unread)`}
            title="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadNotificationCount > 0 && (
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-600 rounded-full ring-2 ring-[#FAF8F5] dark:ring-neutral-950 animate-pulse" />
            )}
          </button>

          {/* 3. Wishlist Button */}
          <button
            onClick={() => navigateTo('wishlist')}
            className={`relative h-10 w-10 flex items-center justify-center rounded-full hover:bg-neutral-200/60 dark:hover:bg-neutral-800/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] cursor-pointer ${
              isWishlistActive 
                ? 'text-[#C5A059] dark:text-[#D4AF37]' 
                : 'text-neutral-900 dark:text-neutral-100 hover:text-[#C5A059] dark:hover:text-[#D4AF37]'
            }`}
            aria-label={`View Wishlist (${wishlist.length} saved items)`}
            title="Private Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-4 px-1 flex items-center justify-center text-[10px] font-bold bg-[#C5A059] text-neutral-950 rounded-full leading-none shadow-xs">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* 4. Cart / Shopping Bag Button */}
          <button
            onClick={() => setCartOpen(true)}
            className="h-10 px-3.5 bg-neutral-900 hover:bg-black text-white dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white transition-all rounded-full shadow-xs flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] cursor-pointer shrink-0"
            aria-label={`Shopping Bag (${cartItemCount} items)`}
            title="Shopping Bag"
          >
            <ShoppingBag className="w-4 h-4 text-[#C5A059] dark:text-[#B38F46]" />
            <span className="text-xs font-bold font-mono tracking-tight">{cartItemCount}</span>
          </button>

          {/* 5. Profile / Account Toggle */}
          <div className="relative shrink-0" ref={dropdownRef}>
            {isLoggedIn ? (
              <button
                onClick={() => setUserDropdown(!userDropdown)}
                aria-expanded={userDropdown}
                aria-haspopup="true"
                className="h-10 pl-1.5 pr-3.5 flex items-center gap-2 rounded-full border border-neutral-300/80 dark:border-neutral-700 hover:bg-neutral-200/60 dark:hover:bg-neutral-800/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] cursor-pointer"
                aria-label="User Account Menu"
              >
                <img 
                  src={user?.avatar} 
                  alt={user?.name || 'User Avatar'} 
                  className="w-7 h-7 rounded-full object-cover ring-1 ring-[#C5A059]" 
                />
                <span className="hidden sm:inline text-xs font-semibold text-neutral-900 dark:text-neutral-100">
                  {user?.name.split(' ')[0]}
                </span>
                <ChevronDown className={`w-3.5 h-3.5 text-neutral-500 transition-transform ${userDropdown ? 'rotate-180 text-[#C5A059]' : ''}`} />
              </button>
            ) : (
              <button
                onClick={() => openAuthModal('login')}
                className="h-10 px-3.5 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-900 dark:text-neutral-100 hover:text-[#C5A059] dark:hover:text-[#D4AF37] border border-neutral-300/80 dark:border-neutral-700 rounded-full hover:bg-neutral-200/60 dark:hover:bg-neutral-800/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] cursor-pointer"
                aria-label="Sign In to Account"
              >
                <User className="w-4 h-4 text-[#C5A059]" />
                <span className="hidden sm:inline">Sign In</span>
              </button>
            )}

            {/* User Dropdown Overlay */}
            <AnimatePresence>
              {userDropdown && isLoggedIn && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-2 w-60 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-2xl p-2 z-50 overflow-hidden"
                >
                  <div className="p-3 border-b border-neutral-100 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50 rounded-xl mb-1">
                    <p className="text-xs font-bold text-neutral-900 dark:text-neutral-100 truncate">{user?.name}</p>
                    <p className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate">{user?.email}</p>
                    <span className="inline-block mt-2 px-2 py-0.5 text-[9px] font-bold tracking-wider uppercase bg-neutral-900 text-[#C5A059] dark:bg-neutral-100 dark:text-neutral-900 rounded">
                      {user?.tier} Patron
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      navigateTo('dashboard');
                      setUserDropdown(false);
                    }}
                    className="w-full text-left px-3 py-2.5 text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg flex items-center gap-2.5 transition-colors cursor-pointer"
                  >
                    <LayoutDashboard className="w-4 h-4 text-[#C5A059]" /> Dashboard & Orders
                  </button>

                  {user?.role === 'admin' && (
                    <button
                      onClick={() => {
                        navigateTo('admin');
                        setUserDropdown(false);
                      }}
                      className="w-full text-left px-3 py-2.5 text-xs font-semibold text-amber-700 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/40 rounded-lg flex items-center gap-2.5 transition-colors cursor-pointer"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#C5A059]" /> Admin Console
                    </button>
                  )}

                  <button
                    onClick={() => {
                      navigateTo('wishlist');
                      setUserDropdown(false);
                    }}
                    className="w-full text-left px-3 py-2.5 text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg flex items-center gap-2.5 transition-colors cursor-pointer"
                  >
                    <Heart className="w-4 h-4 text-[#C5A059]" /> Saved Wishlist ({wishlist.length})
                  </button>

                  <button
                    onClick={() => {
                      logout();
                      setUserDropdown(false);
                    }}
                    className="w-full text-left px-3 py-2.5 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg flex items-center gap-2.5 transition-colors mt-1 border-t border-neutral-100 dark:border-neutral-800 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>

      {/* Mega Menu Dropdown Overlay (Desktop) */}
      <AnimatePresence>
        {activeMegaMenu && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 w-full bg-[#FAF8F5]/98 dark:bg-neutral-950/98 backdrop-blur-xl border-b border-neutral-300 dark:border-neutral-800 shadow-2xl py-8 z-30"
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-12 gap-8">
              {navLinks.filter((n) => n.id === activeMegaMenu).map((item) => (
                <React.Fragment key={item.id}>
                  {/* Category Column */}
                  <div className="col-span-4 space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-[#C5A059]">
                      Explore {item.label}
                    </h4>
                    <ul className="space-y-2.5">
                      <li>
                        <button
                          onClick={() => handleCategoryClick(item.id)}
                          className="text-sm font-bold text-neutral-900 dark:text-neutral-100 hover:text-[#C5A059] dark:hover:text-[#D4AF37] transition-colors cursor-pointer"
                        >
                          View All {item.label} →
                        </button>
                      </li>
                      {item.subcategories.map((sub) => (
                        <li key={sub}>
                          <button
                            onClick={() => handleCategoryClick(item.id, sub)}
                            className="text-sm text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white transition-colors cursor-pointer"
                          >
                            {sub}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Editorial Spotlight Card */}
                  <div className="col-span-4 bg-white dark:bg-neutral-900 p-5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-sm flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059]">
                        Editorial Spotlight
                      </span>
                      <h5 className="text-lg font-serif font-bold text-neutral-900 dark:text-neutral-100 mt-1">
                        The {item.tag} Edition
                      </h5>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1.5 leading-relaxed">
                        Handcrafted in limited runs using sustainable, traceable materials from heritage artisan mills.
                      </p>
                    </div>
                    <button
                      onClick={() => handleCategoryClick(item.id)}
                      className="mt-4 text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-neutral-100 hover:text-[#C5A059] dark:hover:text-[#D4AF37] flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      Shop Spotlight <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Editorial Image Showcase */}
                  <div 
                    className="col-span-4 relative rounded-2xl overflow-hidden aspect-[16/9] group cursor-pointer shadow-md" 
                    onClick={() => handleCategoryClick(item.id)}
                  >
                    <img
                      src={item.image}
                      alt={item.label}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent p-4 flex flex-col justify-end text-white">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-[#C5A059]">
                        Featured Campaign
                      </span>
                      <p className="text-sm font-bold font-serif">{item.tag}</p>
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '-100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-100%' }}
            transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-y-0 left-0 w-80 bg-[#FAF8F5] dark:bg-neutral-950 shadow-2xl z-50 p-6 flex flex-col justify-between overflow-y-auto border-r border-neutral-200 dark:border-neutral-800"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-neutral-200 dark:border-neutral-800">
                <span className="inline-flex text-xl font-serif font-bold tracking-widest select-none">
                  {['A', 'T', 'E', 'L', 'I', 'E', 'R'].map((char, index) => (
                    <motion.span
                      key={index}
                      animate={{
                        color: [
                          '#C5A059',
                          '#D4AF37',
                          '#F7E7B4',
                          '#D4AF37',
                          '#C5A059',
                        ],
                        textShadow: [
                          '0 0 0px rgba(197, 160, 89, 0)',
                          '0 0 6px rgba(212, 175, 55, 0.5)',
                          '0 0 12px rgba(247, 231, 180, 0.8)',
                          '0 0 6px rgba(212, 175, 55, 0.5)',
                          '0 0 0px rgba(197, 160, 89, 0)',
                        ],
                        scale: [1, 1.05, 1],
                      }}
                      transition={{
                        duration: 2.6,
                        repeat: Infinity,
                        repeatType: 'loop',
                        delay: index * 0.2,
                        ease: 'easeInOut',
                      }}
                      className="inline-block origin-bottom"
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 rounded-full text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="mt-6 space-y-4">
                <button
                  onClick={() => {
                    updateFilter('category', 'all');
                    navigateTo('shop');
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left py-2.5 text-sm font-bold uppercase tracking-wider border-b border-neutral-100 dark:border-neutral-900 flex items-center justify-between cursor-pointer ${
                    isAllCreationsActive
                      ? 'text-[#C5A059] dark:text-[#D4AF37]'
                      : 'text-neutral-900 dark:text-neutral-100 hover:text-[#C5A059]'
                  }`}
                >
                  All Creations
                  <ArrowRight className="w-4 h-4 text-[#C5A059]" />
                </button>

                {navLinks.map((item) => {
                  const isCatActive = activeView === 'shop' && filters.category === item.id;
                  return (
                    <div key={item.id} className="border-b border-neutral-100 dark:border-neutral-900 pb-3">
                      <button
                        onClick={() => handleCategoryClick(item.id)}
                        className={`w-full text-left text-sm font-bold uppercase tracking-wider mb-2 flex items-center justify-between cursor-pointer ${
                          isCatActive
                            ? 'text-[#C5A059] dark:text-[#D4AF37]'
                            : 'text-neutral-900 dark:text-neutral-100 hover:text-[#C5A059]'
                        }`}
                      >
                        {item.label}
                        <ArrowRight className="w-4 h-4 text-[#C5A059]" />
                      </button>
                      <div className="pl-3 space-y-1.5">
                        {item.subcategories.map((sub) => (
                          <button
                            key={sub}
                            onClick={() => handleCategoryClick(item.id, sub)}
                            className="block text-xs text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white py-1 cursor-pointer"
                          >
                            {sub}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}

                <button
                  onClick={() => {
                    navigateTo('support');
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left py-2.5 text-sm font-bold uppercase tracking-wider cursor-pointer ${
                    isConciergeActive
                      ? 'text-[#C5A059] dark:text-[#D4AF37]'
                      : 'text-neutral-900 dark:text-neutral-100 hover:text-[#C5A059]'
                  }`}
                >
                  Concierge Support
                </button>

                <button
                  onClick={() => {
                    navigateTo('ai-scan');
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left py-2.5 text-sm font-bold uppercase tracking-wider cursor-pointer flex items-center gap-2 ${
                    activeView === 'ai-scan'
                      ? 'text-[#C5A059] dark:text-[#D4AF37]'
                      : 'text-neutral-900 dark:text-neutral-100 hover:text-[#C5A059]'
                  }`}
                >
                  <Sparkles className="w-4 h-4 text-[#C5A059] dark:text-[#D4AF37]" />
                  <span>AI Style Scan</span>
                </button>
              </div>
            </div>

            {/* Mobile Bottom Actions */}
            <div className="pt-6 border-t border-neutral-200 dark:border-neutral-800 space-y-3">
              {!isLoggedIn ? (
                <button
                  onClick={() => {
                    openAuthModal('login');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-3 bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950 text-xs font-bold uppercase tracking-widest rounded-xl text-center cursor-pointer shadow-sm"
                >
                  Sign In / Register
                </button>
              ) : (
                <button
                  onClick={() => {
                    navigateTo('dashboard');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-3 bg-neutral-200 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 text-xs font-bold uppercase tracking-widest rounded-xl text-center cursor-pointer"
                >
                  Account Dashboard
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
