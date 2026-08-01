import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Product, 
  CartItem, 
  FilterState, 
  UserProfile, 
  UserAddress,
  ActiveView, 
  AuthMode, 
  ProductColor, 
  CategoryId,
  Order,
  NotificationItem,
  CurrencyCode
} from '../types';
import { MOCK_PRODUCTS, INITIAL_USER } from '../data/mockProducts';

export interface ToastNotice {
  id: string;
  title: string;
  subtitle?: string;
  type?: 'success' | 'info' | 'gold';
}

interface ShopContextType {
  // Navigation & Views
  activeView: ActiveView;
  selectedProductId: string | null;
  selectedProduct: Product | null;
  navigateTo: (view: ActiveView, productId?: string) => void;
  
  // Modals & Triggers
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  isAuthModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  authMode: AuthMode;
  setAuthMode: (mode: AuthMode) => void;
  openAuthModal: (mode?: AuthMode) => void;
  
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;

  // Products & Filtering
  products: Product[];
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  updateFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  resetFilters: () => void;
  filteredProducts: Product[];

  // Cart
  cart: CartItem[];
  addToCart: (product: Product, color?: ProductColor, size?: string, quantity?: number) => void;
  removeFromCart: (cartItemId: string) => void;
  updateCartQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  cartSubtotal: number;
  cartItemCount: number;
  appliedCoupon: string | null;
  discountAmount: number;
  applyCoupon: (code: string) => { success: boolean; message: string };

  // Wishlist
  wishlist: Product[];
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;

  // Currency
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  formatPrice: (amountInUSD: number) => string;

  // User & Account
  user: UserProfile | null;
  setUser: React.Dispatch<React.SetStateAction<UserProfile | null>>;
  isLoggedIn: boolean;
  login: (email: string, role?: 'customer' | 'admin') => void;
  logout: () => void;
  addOrderToUserHistory: (order: Order) => void;
  updateUserProfile: (data: Partial<UserProfile>) => void;
  addUserAddress: (address: Omit<UserAddress, 'id'>) => void;
  deleteUserAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  redeemPoints: (points: number, voucherCode: string) => boolean;

  // Notifications
  notifications: NotificationItem[];
  unreadNotificationCount: number;
  markAllNotificationsRead: () => void;
  markNotificationRead: (id: string) => void;
  deleteNotification: (id: string) => void;

  // Toast
  toastNotice: ToastNotice | null;
  showToast: (title: string, subtitle?: string, type?: 'success' | 'info' | 'gold') => void;

  // Admin & Analytics Management
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  allOrders: Order[];
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  allUsers: UserProfile[];
  updateUserTier: (userId: string, tier: UserProfile['tier']) => void;
}

const DEFAULT_FILTERS: FilterState = {
  category: 'all',
  subcategory: '',
  minPrice: 0,
  maxPrice: 3000,
  selectedColors: [],
  selectedSizes: [],
  selectedBrands: [],
  sortBy: 'featured',
  inStockOnly: false,
  searchQuery: ''
};

export const CURRENCIES: Record<CurrencyCode, {
  code: CurrencyCode;
  symbol: string;
  name: string;
  rate: number;
  country: string;
  flag: string;
}> = {
  USD: { code: 'USD', symbol: '$', name: 'US Dollar', rate: 1.0, country: 'United States', flag: '🇺🇸' },
  EUR: { code: 'EUR', symbol: '€', name: 'Euro', rate: 0.92, country: 'Eurozone', flag: '🇪🇺' },
  GBP: { code: 'GBP', symbol: '£', name: 'British Pound', rate: 0.78, country: 'United Kingdom', flag: '🇬🇧' },
  JPY: { code: 'JPY', symbol: '¥', name: 'Japanese Yen', rate: 155.0, country: 'Japan', flag: '🇯🇵' },
  INR: { code: 'INR', symbol: '₹', name: 'Indian Rupee', rate: 83.5, country: 'India', flag: '🇮🇳' },
  CAD: { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', rate: 1.37, country: 'Canada', flag: '🇨🇦' },
  AUD: { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', rate: 1.51, country: 'Australia', flag: '🇦🇺' },
  SGD: { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', rate: 1.34, country: 'Singapore', flag: '🇸🇬' },
  CHF: { code: 'CHF', symbol: 'CHF ', name: 'Swiss Franc', rate: 0.90, country: 'Switzerland', flag: '🇨🇭' },
  AED: { code: 'AED', symbol: 'AED ', name: 'UAE Dirham', rate: 3.67, country: 'United Arab Emirates', flag: '🇦🇪' },
  CNY: { code: 'CNY', symbol: '¥', name: 'Chinese Yuan', rate: 7.25, country: 'China', flag: '🇨🇳' },
  KRW: { code: 'KRW', symbol: '₩', name: 'South Korean Won', rate: 1375.0, country: 'South Korea', flag: '🇰🇷' }
};

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeView, setActiveView] = useState<ActiveView>('landing');
  const [selectedProductId, setSelectedProductId] = useState<string | null>('clothing-01');
  
  const [isCartOpen, setCartOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isAuthModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [allOrders, setAllOrders] = useState<Order[]>(INITIAL_USER.orders);
  const [allUsers, setAllUsers] = useState<UserProfile[]>([
    INITIAL_USER,
    {
      id: 'usr-002',
      name: 'Victoria Rothschild',
      email: 'victoria.r@couture.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
      phone: '+44 20 7946 0912',
      tier: 'Black Haute Couture',
      points: 8420,
      joinedDate: 'Oct 2023',
      orders: [],
      addresses: [],
      paymentMethods: [],
      notifications: []
    },
    {
      id: 'usr-003',
      name: 'Lord Arthur Wellesley',
      email: 'arthur.w@mayfair.co.uk',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
      phone: '+44 20 7946 0184',
      tier: 'Privilege Gold',
      points: 2950,
      joinedDate: 'Jan 2024',
      orders: [],
      addresses: [],
      paymentMethods: [],
      notifications: []
    }
  ]);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  
  // Initial cart with a luxury item for showcase
  const [cart, setCart] = useState<CartItem[]>([
    {
      id: 'cart-init-1',
      product: MOCK_PRODUCTS[0],
      selectedColor: MOCK_PRODUCTS[0].colors[0],
      selectedSize: MOCK_PRODUCTS[0].sizes[1],
      quantity: 1
    }
  ]);

  // Wishlist
  const [wishlist, setWishlist] = useState<Product[]>([MOCK_PRODUCTS[4], MOCK_PRODUCTS[6]]);

  // Currency State and custom setCurrency that syncs with localStorage
  const [currency, setCurrencyState] = useState<CurrencyCode>('USD');

  const setCurrency = (c: CurrencyCode) => {
    setCurrencyState(c);
    localStorage.setItem('atelier_currency', c);
  };

  // Automated standard country pricing and currency detection
  useEffect(() => {
    const detectLocaleAndCurrency = async () => {
      // 1. Check if user already has a saved currency preference
      const savedCurrency = localStorage.getItem('atelier_currency') as CurrencyCode | null;
      if (savedCurrency && CURRENCIES[savedCurrency]) {
        setCurrencyState(savedCurrency);
        return;
      }

      let detectedCurrency: CurrencyCode = 'USD';
      let detectedCountry = 'Global';
      let source = 'fallback';

      // 2. Try fetching from a reliable free IP geolocation API
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2000); // 2 seconds timeout

        const response = await fetch('https://ipapi.co/json/', { signal: controller.signal });
        clearTimeout(timeoutId);

        if (response.ok) {
          const data = await response.json();
          if (data && data.currency && CURRENCIES[data.currency as CurrencyCode]) {
            detectedCurrency = data.currency as CurrencyCode;
            detectedCountry = data.country_name || data.country || 'Detected Location';
            source = 'api';
          }
        }
      } catch (err) {
        // Quietly fail and proceed to browser fallbacks
      }

      // 3. Fallback to Timezone Heuristics & Browser Language if API failed or returned unsupported currency
      if (source === 'fallback') {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
        const lang = navigator.language || '';

        if (tz.includes('Kolkata') || tz.includes('Calcutta') || lang.startsWith('en-IN') || lang.startsWith('hi-')) {
          detectedCurrency = 'INR';
          detectedCountry = 'India';
        } else if (tz.includes('Tokyo') || lang.startsWith('ja')) {
          detectedCurrency = 'JPY';
          detectedCountry = 'Japan';
        } else if (tz.includes('London') || tz.includes('Belfast') || lang.startsWith('en-GB')) {
          detectedCurrency = 'GBP';
          detectedCountry = 'United Kingdom';
        } else if (tz.includes('Toronto') || tz.includes('Vancouver') || lang.startsWith('en-CA') || lang.startsWith('fr-CA')) {
          detectedCurrency = 'CAD';
          detectedCountry = 'Canada';
        } else if (tz.includes('Australia') || lang.startsWith('en-AU')) {
          detectedCurrency = 'AUD';
          detectedCountry = 'Australia';
        } else if (tz.includes('Singapore') || lang.startsWith('en-SG')) {
          detectedCurrency = 'SGD';
          detectedCountry = 'Singapore';
        } else if (tz.includes('Zurich')) {
          detectedCurrency = 'CHF';
          detectedCountry = 'Switzerland';
        } else if (tz.includes('Dubai') || tz.includes('Abu_Dhabi')) {
          detectedCurrency = 'AED';
          detectedCountry = 'United Arab Emirates';
        } else if (tz.includes('Seoul') || lang.startsWith('ko')) {
          detectedCurrency = 'KRW';
          detectedCountry = 'South Korea';
        } else if (tz.includes('Shanghai') || tz.includes('Urumqi') || lang.startsWith('zh')) {
          detectedCurrency = 'CNY';
          detectedCountry = 'China';
        } else if (tz.includes('Europe') || lang.startsWith('fr') || lang.startsWith('de') || lang.startsWith('it') || lang.startsWith('es') || lang.startsWith('nl')) {
          detectedCurrency = 'EUR';
          detectedCountry = 'Europe';
        } else {
          detectedCurrency = 'USD';
          detectedCountry = 'United States';
        }
      }

      // Apply detected currency and trigger an elegant boutique welcome toast
      setCurrencyState(detectedCurrency);
      localStorage.setItem('atelier_currency', detectedCurrency);

      const details = CURRENCIES[detectedCurrency];
      showToast(
        `Curated for ${detectedCountry}`,
        `Maison prices presented in local standard: ${details.name} (${details.symbol})`,
        'gold'
      );
    };

    // Delay slightly to allow the initial view to mount smoothly
    const timer = setTimeout(() => {
      detectLocaleAndCurrency();
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  // User
  const [user, setUser] = useState<UserProfile | null>(INITIAL_USER);

  // Coupons
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>('ATELIERVIP');
  
  // Notifications
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_USER.notifications);

  // Toast
  const [toastNotice, setToastNotice] = useState<ToastNotice | null>(null);

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeView, selectedProductId]);

  const showToast = (title: string, subtitle?: string, type: 'success' | 'info' | 'gold' = 'gold') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToastNotice({ id, title, subtitle, type });
    setTimeout(() => {
      setToastNotice((prev) => (prev?.id === id ? null : prev));
    }, 4000);
  };

  const navigateTo = (view: ActiveView, productId?: string) => {
    if (productId) {
      setSelectedProductId(productId);
    }
    setActiveView(view);
  };

  const openAuthModal = (mode: AuthMode = 'login') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const updateFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  // Filter products logic
  const filteredProducts = products.filter((p) => {
    // Category
    if (filters.category !== 'all' && p.category !== filters.category) return false;
    
    // Subcategory
    if (filters.subcategory && p.subcategory !== filters.subcategory) return false;

    // Price
    if (p.price < filters.minPrice || p.price > filters.maxPrice) return false;

    // Colors
    if (filters.selectedColors.length > 0) {
      const hasColor = p.colors.some((c) => filters.selectedColors.includes(c.name));
      if (!hasColor) return false;
    }

    // Sizes
    if (filters.selectedSizes.length > 0) {
      const hasSize = p.sizes.some((s) => filters.selectedSizes.includes(s));
      if (!hasSize) return false;
    }

    // Brands
    if (filters.selectedBrands.length > 0 && !filters.selectedBrands.includes(p.brand)) return false;

    // In Stock
    if (filters.inStockOnly && !p.inStock) return false;

    // Search query
    if (filters.searchQuery.trim() !== '') {
      const q = filters.searchQuery.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchBrand = p.brand.toLowerCase().includes(q);
      const matchCat = p.category.toLowerCase().includes(q);
      const matchTags = p.tags.some((t) => t.toLowerCase().includes(q));
      if (!matchName && !matchBrand && !matchCat && !matchTags) return false;
    }

    return true;
  }).sort((a, b) => {
    if (filters.sortBy === 'price-asc') return a.price - b.price;
    if (filters.sortBy === 'price-desc') return b.price - a.price;
    if (filters.sortBy === 'rating') return b.rating - a.rating;
    if (filters.sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
    return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
  });

  // Cart operations
  const addToCart = (
    product: Product, 
    color?: ProductColor, 
    size?: string, 
    quantity: number = 1
  ) => {
    const selectedColor = color || product.colors[0];
    const selectedSize = size || product.sizes[0] || 'Standard';

    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => 
          item.product.id === product.id && 
          item.selectedColor.name === selectedColor.name && 
          item.selectedSize === selectedSize
      );

      if (existingIndex > -1) {
        const copy = [...prev];
        copy[existingIndex].quantity += quantity;
        return copy;
      }

      return [
        ...prev, 
        {
          id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
          product,
          selectedColor,
          selectedSize,
          quantity
        }
      ];
    });

    showToast(
      'Added to Shopping Bag', 
      `${product.name} (${selectedColor.name}, ${selectedSize})`, 
      'gold'
    );
    setCartOpen(true);
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
    showToast('Item Removed', 'Your bag has been updated.', 'info');
  };

  const updateCartQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartSubtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const discountAmount = appliedCoupon === 'ATELIERVIP' ? 200 : appliedCoupon === 'WELCOME10' ? cartSubtotal * 0.1 : 0;

  const applyCoupon = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'ATELIERVIP' || clean === 'WELCOME10' || clean === 'PRIVATE20') {
      setAppliedCoupon(clean);
      showToast('Privilege Voucher Applied', `Discount of $${clean === 'ATELIERVIP' ? 200 : '10%'} credited to bag.`, 'gold');
      return { success: true, message: 'Voucher code successfully redeemed.' };
    }
    return { success: false, message: 'Invalid or expired luxury invitation code.' };
  };

  // Wishlist operations
  const toggleWishlist = (product: Product) => {
    const exists = wishlist.some((p) => p.id === product.id);
    if (exists) {
      setWishlist((prev) => prev.filter((p) => p.id !== product.id));
      showToast('Removed from Wishlist', product.name, 'info');
    } else {
      setWishlist((prev) => [...prev, product]);
      showToast('Saved to Private Wishlist', product.name, 'gold');
    }
  };

  const isInWishlist = (productId: string) => wishlist.some((p) => p.id === productId);

  // Currency formatting based on CURRENCIES configuration
  const formatPrice = (amountInUSD: number) => {
    const details = CURRENCIES[currency] || CURRENCIES.USD;
    const converted = amountInUSD * details.rate;
    
    if (currency === 'JPY' || currency === 'KRW') {
      return `${details.symbol}${Math.round(converted).toLocaleString()}`;
    }
    return `${details.symbol}${converted.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
  };

  // User
  const login = (email: string, role: 'customer' | 'admin' = 'customer') => {
    setUser({
      ...INITIAL_USER,
      email,
      role,
      name: email.split('@')[0].replace('.', ' '),
      tier: role === 'admin' ? 'Black Haute Couture' : 'ATELIER Club'
    });
    setAuthModalOpen(false);
    if (role === 'admin') {
      showToast('Welcome, Administrator', 'Maison Admin Console access has been authorized.', 'gold');
    } else {
      showToast('Welcome Back', 'You are now signed into your ATELIER account.', 'gold');
    }
  };

  const logout = () => {
    setUser(null);
    showToast('Signed Out', 'You have been safely logged out.', 'info');
  };

  const addOrderToUserHistory = (order: Order) => {
    if (user) {
      setUser((prev) => prev ? { ...prev, orders: [order, ...prev.orders] } : null);
    }
  };

  const updateUserProfile = (data: Partial<UserProfile>) => {
    setUser((prev) => (prev ? { ...prev, ...data } : null));
    showToast('Profile Updated', 'Your patron information has been saved.', 'gold');
  };

  const addUserAddress = (address: Omit<UserAddress, 'id'>) => {
    const newAddr: UserAddress = {
      ...address,
      id: `addr-${Date.now()}`
    };
    setUser((prev) => {
      if (!prev) return null;
      const updatedAddresses = address.isDefault 
        ? prev.addresses.map(a => ({ ...a, isDefault: false })).concat(newAddr)
        : [...prev.addresses, newAddr];
      return { ...prev, addresses: updatedAddresses };
    });
    showToast('Address Added', `${newAddr.label} delivery location created.`, 'gold');
  };

  const deleteUserAddress = (id: string) => {
    setUser((prev) => {
      if (!prev) return null;
      return { ...prev, addresses: prev.addresses.filter((a) => a.id !== id) };
    });
    showToast('Address Removed', 'Location removed from your account.', 'info');
  };

  const setDefaultAddress = (id: string) => {
    setUser((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        addresses: prev.addresses.map((a) => ({ ...a, isDefault: a.id === id }))
      };
    });
    showToast('Default Address Set', 'Primary delivery address updated.', 'gold');
  };

  const redeemPoints = (points: number, voucherCode: string): boolean => {
    if (!user || user.points < points) {
      showToast('Insufficient Balance', 'You do not have enough privilege points for this reward.', 'info');
      return false;
    }
    setUser((prev) => prev ? { ...prev, points: prev.points - points } : null);
    showToast('Reward Redeemed!', `Voucher ${voucherCode} claimed successfully.`, 'gold');
    return true;
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)));
  };

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  // Admin Methods
  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...productData,
      id: `prod-${Date.now()}`
    };
    setProducts((prev) => [newProduct, ...prev]);
    showToast('Product Created', `${newProduct.name} added to catalog.`, 'gold');
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
    showToast('Product Updated', `Catalog changes saved successfully.`, 'gold');
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast('Product Removed', `Product removed from store catalog.`, 'info');
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setAllOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
    if (user) {
      setUser((prev) => {
        if (!prev) return null;
        return {
          ...prev,
          orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status } : o))
        };
      });
    }
    showToast('Order Status Updated', `Order ${orderId} marked as ${status}.`, 'gold');
  };

  const updateUserTier = (userId: string, tier: UserProfile['tier']) => {
    setAllUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, tier } : u)));
    if (user && user.id === userId) {
      setUser((prev) => (prev ? { ...prev, tier } : null));
    }
    showToast('Patron Tier Adjusted', `User privilege tier updated to ${tier}.`, 'gold');
  };

  const unreadNotificationCount = notifications.filter((n) => n.unread).length;

  const selectedProduct = products.find((p) => p.id === selectedProductId) || products[0];

  return (
    <ShopContext.Provider
      value={{
        activeView,
        selectedProductId,
        selectedProduct,
        navigateTo,
        
        isCartOpen,
        setCartOpen,
        isSearchOpen,
        setSearchOpen,
        isAuthModalOpen,
        setAuthModalOpen,
        authMode,
        setAuthMode,
        openAuthModal,
        
        quickViewProduct,
        setQuickViewProduct,

        products,
        filters,
        setFilters,
        updateFilter,
        resetFilters,
        filteredProducts,

        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartSubtotal,
        cartItemCount,
        appliedCoupon,
        discountAmount,
        applyCoupon,

        wishlist,
        toggleWishlist,
        isInWishlist,

        currency,
        setCurrency,
        formatPrice,

        user,
        setUser,
        isLoggedIn: !!user,
        login,
        logout,
        addOrderToUserHistory,
        updateUserProfile,
        addUserAddress,
        deleteUserAddress,
        setDefaultAddress,
        redeemPoints,

        notifications,
        unreadNotificationCount,
        markAllNotificationsRead,
        markNotificationRead,
        deleteNotification,

        toastNotice,
        showToast,

        addProduct,
        updateProduct,
        deleteProduct,
        allOrders,
        updateOrderStatus,
        allUsers,
        updateUserTier
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
