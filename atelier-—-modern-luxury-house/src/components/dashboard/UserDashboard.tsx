import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Package, 
  Heart, 
  MapPin, 
  CreditCard, 
  Bell, 
  Settings, 
  Download, 
  Award, 
  Sparkles,
  LogOut,
  ChevronRight,
  Truck,
  CheckCircle2,
  FileText,
  Plus,
  Trash2,
  Edit2,
  Shield,
  Clock,
  Tag,
  Gift,
  Check,
  Globe,
  Lock,
  Moon,
  Sun,
  X,
  RefreshCw,
  ShoppingBag,
  ExternalLink,
  ChevronDown
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from '../common/ProductCard';
import { UserAddress } from '../../types';

export const UserDashboard: React.FC = () => {
  const { 
    user, 
    logout, 
    formatPrice, 
    navigateTo, 
    products, 
    showToast,
    wishlist,
    toggleWishlist,
    addToCart,
    updateUserProfile,
    addUserAddress,
    deleteUserAddress,
    setDefaultAddress,
    redeemPoints,
    notifications,
    markAllNotificationsRead,
    markNotificationRead,
    deleteNotification,
    currency,
    setCurrency
  } = useShop();

  const [activeTab, setActiveTab] = useState<
    'overview' | 'orders' | 'wishlist' | 'addresses' | 'profile' | 'notifications' | 'settings' | 'membership' | 'rewards'
  >('overview');

  // Address modal state
  const [isAddressModalOpen, setAddressModalOpen] = useState(false);
  const [newAddr, setNewAddr] = useState({
    label: 'Home',
    fullName: user?.name || '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    isDefault: false
  });

  // Profile Edit State
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '+1 (555) 234-5678',
    gender: 'Prefer not to say',
    birthday: '1992-05-18',
    favoriteCategory: 'Cashmere & Outerwear'
  });

  // Order status filter
  const [orderFilter, setOrderFilter] = useState<'All' | 'Processing' | 'Shipped' | 'Delivered'>('All');

  // Notification type filter
  const [notifFilter, setNotifFilter] = useState<'all' | 'order' | 'promo' | 'arrival'>('all');

  // Avatar select state
  const [isAvatarModalOpen, setAvatarModalOpen] = useState(false);
  const AVATARS = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=300',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300'
  ];

  // Settings State
  const [passwordForm, setPasswordForm] = useState({ current: '', newPass: '', confirm: '' });
  const [twoFactor, setTwoFactor] = useState(true);
  const [notifPreferences, setNotifPreferences] = useState({
    emailOrders: true,
    emailDrops: true,
    smsCourier: true,
    vipEvents: true
  });

  // Redeemed codes
  const [claimedVouchers, setClaimedVouchers] = useState<string[]>([]);

  if (!user) {
    return (
      <div className="bg-[#FAF8F5] dark:bg-neutral-950 min-h-screen py-20 flex items-center justify-center transition-colors">
        <div className="max-w-md w-full bg-white dark:bg-neutral-900 p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 text-center space-y-4 shadow-xl">
          <div className="w-16 h-16 rounded-full bg-neutral-100 dark:bg-neutral-800 text-[#C5A059] flex items-center justify-center mx-auto">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-serif font-bold text-neutral-900 dark:text-neutral-100">Authentication Required</h2>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            Please sign in to access your ATELIER private patron dashboard and privilege rewards.
          </p>
          <button
            onClick={() => navigateTo('auth')}
            className="w-full py-3.5 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-black dark:hover:bg-white transition-all cursor-pointer shadow-md"
          >
            Sign In / Register
          </button>
        </div>
      </div>
    );
  }

  const handleDownloadInvoice = (orderId: string) => {
    showToast('Invoice Downloaded', `PDF Invoice for ${orderId} generated.`, 'gold');
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name: profileForm.name,
      email: profileForm.email,
      phone: profileForm.phone
    });
  };

  const handleAddAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddr.street || !newAddr.city || !newAddr.zipCode) {
      showToast('Incomplete Address', 'Please fill in all mandatory street and city fields.', 'info');
      return;
    }
    addUserAddress(newAddr);
    setAddressModalOpen(false);
    setNewAddr({
      label: 'Home',
      fullName: user.name,
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'United States',
      isDefault: false
    });
  };

  const handleRedeem = (cost: number, code: string, desc: string) => {
    if (user.points < cost) {
      showToast('Insufficient Balance', `You require ${cost - user.points} more points for this reward.`, 'info');
      return;
    }
    const success = redeemPoints(cost, code);
    if (success) {
      setClaimedVouchers((prev) => [...prev, code]);
    }
  };

  const filteredOrders = user.orders.filter(
    (o) => orderFilter === 'All' || o.status === orderFilter
  );

  const filteredNotifs = notifications.filter(
    (n) => notifFilter === 'all' || n.type === notifFilter
  );

  return (
    <div className="bg-[#FAF8F5] dark:bg-neutral-950 min-h-screen py-10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header Profile Banner */}
        <div className="p-6 md:p-8 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-md mb-8 flex flex-col lg:flex-row items-center justify-between gap-6 transition-colors">
          <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <div className="relative group">
              <img 
                src={user.avatar} 
                alt={user.name} 
                className="w-20 h-20 rounded-full object-cover ring-4 ring-[#C5A059]/40 shadow-md" 
              />
              <button
                onClick={() => setAvatarModalOpen(true)}
                className="absolute bottom-0 right-0 p-1.5 bg-neutral-900 text-white rounded-full text-xs shadow-md hover:scale-110 transition-transform cursor-pointer"
                title="Change Avatar"
              >
                <Edit2 className="w-3.5 h-3.5 text-[#C5A059]" />
              </button>
            </div>
            <div>
              <div className="flex items-center justify-center sm:justify-start gap-3">
                <h1 className="text-2xl font-serif font-bold text-neutral-900 dark:text-neutral-100">{user.name}</h1>
                <span className="px-3 py-1 bg-neutral-900 dark:bg-neutral-800 text-[#C5A059] text-[10px] font-bold uppercase tracking-widest rounded-full shadow-xs border border-[#C5A059]/30">
                  {user.tier}
                </span>
              </div>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                {user.email} • Patron Member since {user.joinedDate}
              </p>
            </div>
          </div>

          {/* Points & Rewards Summary Box */}
          <div className="flex items-center gap-6 p-4 bg-[#FAF8F5] dark:bg-neutral-800/60 rounded-xl border border-neutral-200 dark:border-neutral-700 text-center w-full lg:w-auto justify-around">
            <div>
              <p className="text-2xl font-serif font-bold text-neutral-900 dark:text-neutral-100 font-mono">
                {user.points.toLocaleString()}
              </p>
              <p className="text-[10px] text-[#C5A059] font-bold uppercase tracking-widest">Privilege Points</p>
            </div>
            <div className="w-px h-10 bg-neutral-300 dark:bg-neutral-700" />
            <div>
              <p className="text-2xl font-serif font-bold text-neutral-900 dark:text-neutral-100 font-mono">
                {user.orders.length}
              </p>
              <p className="text-[10px] text-neutral-500 dark:text-neutral-400 font-bold uppercase tracking-widest">Completed Orders</p>
            </div>
            <div className="w-px h-10 bg-neutral-300 dark:bg-neutral-700" />
            <div>
              <p className="text-2xl font-serif font-bold text-neutral-900 dark:text-neutral-100 font-mono">
                {wishlist.length}
              </p>
              <p className="text-[10px] text-neutral-500 dark:text-neutral-400 font-bold uppercase tracking-widest">Wishlist Items</p>
            </div>
          </div>
        </div>

        {/* Main Dashboard Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar Menu */}
          <div className="lg:col-span-3 bg-white dark:bg-neutral-900 p-4 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-sm space-y-1 h-fit transition-colors">
            {[
              { id: 'overview', label: 'Dashboard Overview', icon: Sparkles },
              { id: 'orders', label: 'Orders & Live Tracking', icon: Package, badge: user.orders.length },
              { id: 'wishlist', label: 'Saved Wishlist', icon: Heart, badge: wishlist.length },
              { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
              { id: 'profile', label: 'Personal Profile', icon: User },
              { id: 'notifications', label: 'Notifications & Alerts', icon: Bell, badge: notifications.filter(n => n.unread).length },
              { id: 'membership', label: 'Membership Tier', icon: Shield },
              { id: 'rewards', label: 'Reward Points & Vouchers', icon: Award },
              { id: 'settings', label: 'Account Settings', icon: Settings }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`w-full text-left py-3 px-4 rounded-xl text-xs font-semibold transition-all flex items-center justify-between cursor-pointer ${
                    activeTab === item.id 
                      ? 'bg-neutral-900 dark:bg-[#C5A059] text-white dark:text-neutral-950 shadow-md font-bold' 
                      : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${activeTab === item.id ? 'text-[#C5A059] dark:text-neutral-950' : 'text-neutral-500 dark:text-neutral-400'}`} />
                    {item.label}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {item.badge !== undefined && item.badge > 0 && (
                      <span className={`px-2 py-0.5 text-[10px] rounded-full font-bold ${
                        activeTab === item.id ? 'bg-[#C5A059] text-black' : 'bg-neutral-200 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                    <ChevronRight className="w-4 h-4 opacity-50" />
                  </div>
                </button>
              );
            })}

            <button
              onClick={logout}
              className="w-full text-left py-3 px-4 text-xs font-bold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl flex items-center gap-2 mt-4 border-t border-neutral-100 dark:border-neutral-800 cursor-pointer transition-colors"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>

          {/* Right Main Content Panel */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                
                {/* Quick Welcome Card */}
                <div className="p-6 bg-gradient-to-r from-neutral-900 to-neutral-800 text-white rounded-2xl border border-neutral-800 shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Sparkles className="w-40 h-40 text-[#C5A059]" />
                  </div>
                  <div className="relative z-10 space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#C5A059]">
                      Welcome back, {user.name}
                    </span>
                    <h2 className="text-2xl font-serif font-bold">Your Private Patron Concierge</h2>
                    <p className="text-xs text-neutral-300 max-w-lg leading-relaxed">
                      Enjoy complimentary worldwide express courier shipping, early access to new autumn drops, and dedicated styling recommendations.
                    </p>
                    <div className="pt-2 flex flex-wrap gap-3">
                      <button
                        onClick={() => navigateTo('shop')}
                        className="px-4 py-2 bg-[#C5A059] text-neutral-950 text-xs font-bold uppercase tracking-wider rounded-lg hover:bg-[#d6b068] cursor-pointer"
                      >
                        Explore New Arrivals
                      </button>
                      <button
                        onClick={() => setActiveTab('orders')}
                        className="px-4 py-2 bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider rounded-lg border border-neutral-700 hover:bg-neutral-700 cursor-pointer"
                      >
                        Track Active Orders
                      </button>
                    </div>
                  </div>
                </div>

                {/* Quick Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-5 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-sm flex items-center justify-between">
                    <div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 uppercase font-bold tracking-wider">Active Tier</p>
                      <p className="text-lg font-serif font-bold text-neutral-900 dark:text-neutral-100 mt-1">{user.tier}</p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[#C5A059]/15 text-[#C5A059] flex items-center justify-center">
                      <Shield className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="p-5 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-sm flex items-center justify-between">
                    <div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 uppercase font-bold tracking-wider">Reward Vouchers</p>
                      <p className="text-lg font-serif font-bold text-neutral-900 dark:text-neutral-100 mt-1">
                        {claimedVouchers.length} Claimed
                      </p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[#C5A059]/15 text-[#C5A059] flex items-center justify-center">
                      <Gift className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="p-5 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-sm flex items-center justify-between">
                    <div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 uppercase font-bold tracking-wider">Default Address</p>
                      <p className="text-xs font-bold text-neutral-900 dark:text-neutral-100 mt-1 truncate max-w-[140px]">
                        {user.addresses.find(a => a.isDefault)?.city || 'Not set'}
                      </p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[#C5A059]/15 text-[#C5A059] flex items-center justify-center">
                      <MapPin className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Recent Order Preview */}
                <div className="bg-white dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-md space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-neutral-100 dark:border-neutral-800">
                    <h3 className="text-base font-serif font-bold text-neutral-900 dark:text-neutral-100">
                      Recent Order Status
                    </h3>
                    <button
                      onClick={() => setActiveTab('orders')}
                      className="text-xs font-bold text-[#C5A059] hover:underline cursor-pointer"
                    >
                      View All ({user.orders.length})
                    </button>
                  </div>

                  {user.orders.slice(0, 1).map((order) => (
                    <div key={order.id} className="space-y-4 text-xs">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-bold text-neutral-900 dark:text-neutral-100">Order ID: {order.id}</p>
                          <p className="text-neutral-500 dark:text-neutral-400">{order.date}</p>
                        </div>
                        <span className="px-3 py-1 bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-bold rounded-full border border-amber-200 dark:border-amber-800">
                          {order.status}
                        </span>
                      </div>

                      <div className="p-4 bg-[#FAF8F5] dark:bg-neutral-800/60 rounded-xl border border-neutral-200 dark:border-neutral-700 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <div className="flex items-center gap-3">
                          <Truck className="w-5 h-5 text-[#C5A059]" />
                          <div>
                            <p className="font-bold text-neutral-900 dark:text-neutral-100">{order.carrier} Express Courier</p>
                            <p className="text-neutral-500 dark:text-neutral-400">Tracking Code: <span className="font-mono text-[#C5A059] font-bold">{order.trackingNumber}</span></p>
                          </div>
                        </div>
                        <span className="font-semibold text-neutral-800 dark:text-neutral-200">
                          Estimated Delivery: {order.estimatedDelivery}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* ORDERS TAB */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100">
                      Order History & Live Courier Tracking
                    </h2>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      Review all past orders, download invoices, and inspect real-time courier progress.
                    </p>
                  </div>

                  {/* Filter Pills */}
                  <div className="flex bg-neutral-100 dark:bg-neutral-800 p-1 rounded-xl border border-neutral-200 dark:border-neutral-700">
                    {(['All', 'Processing', 'Shipped', 'Delivered'] as const).map((status) => (
                      <button
                        key={status}
                        onClick={() => setOrderFilter(status)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                          orderFilter === status
                            ? 'bg-neutral-900 dark:bg-[#C5A059] text-white dark:text-neutral-950 shadow-xs'
                            : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredOrders.length === 0 ? (
                  <div className="bg-white dark:bg-neutral-900 p-12 rounded-2xl border border-neutral-200 dark:border-neutral-800 text-center space-y-3">
                    <Package className="w-10 h-10 text-neutral-400 mx-auto" />
                    <h3 className="text-base font-serif font-bold text-neutral-900 dark:text-neutral-100">No Orders Found</h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">No orders match your selected filter.</p>
                  </div>
                ) : (
                  filteredOrders.map((order) => (
                    <div key={order.id} className="bg-white dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-md space-y-6">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-neutral-100 dark:border-neutral-800 gap-2">
                        <div>
                          <span className="text-xs font-bold text-neutral-900 dark:text-neutral-100">Order ID: {order.id}</span>
                          <p className="text-xs text-neutral-500 dark:text-neutral-400">Placed on {order.date}</p>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="px-3 py-1 bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-xs font-bold rounded-full border border-amber-200 dark:border-amber-800">
                            {order.status}
                          </span>
                          <button
                            onClick={() => handleDownloadInvoice(order.id)}
                            className="py-1.5 px-3 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-800 dark:text-neutral-200 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <FileText className="w-3.5 h-3.5 text-[#C5A059]" /> Invoice PDF
                          </button>
                        </div>
                      </div>

                      {/* Items List */}
                      <div className="space-y-3">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-4 p-2 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-800/40 transition-colors">
                            <img src={item.productImage} alt="" className="w-14 h-16 object-cover rounded-lg bg-neutral-100 dark:bg-neutral-800" />
                            <div className="flex-1">
                              <p className="text-xs font-bold text-neutral-900 dark:text-neutral-100">{item.productName}</p>
                              <p className="text-[11px] text-neutral-500 dark:text-neutral-400">{item.colorName} • Size {item.size} • Qty: {item.quantity}</p>
                            </div>
                            <span className="text-xs font-bold text-neutral-900 dark:text-neutral-100 font-mono">
                              {formatPrice(item.price * item.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Courier Tracking Status Box */}
                      <div className="p-4 bg-[#FAF8F5] dark:bg-neutral-800/60 rounded-xl border border-neutral-200 dark:border-neutral-700 space-y-3 text-xs">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                          <div>
                            <p className="font-bold text-neutral-900 dark:text-neutral-100">Courier: {order.carrier} Express</p>
                            <p className="text-neutral-500 dark:text-neutral-400">Tracking Code: <span className="font-mono text-[#C5A059] font-bold">{order.trackingNumber}</span></p>
                          </div>
                          <span className="font-semibold text-neutral-800 dark:text-neutral-200">
                            Estimated Delivery: {order.estimatedDelivery}
                          </span>
                        </div>

                        {/* Timeline */}
                        <div className="grid grid-cols-4 gap-2 pt-2 border-t border-neutral-200 dark:border-neutral-700 text-[10px] text-center">
                          <div className="space-y-1">
                            <div className="w-3 h-3 rounded-full bg-emerald-500 mx-auto" />
                            <p className="font-bold text-neutral-900 dark:text-neutral-100">Order Placed</p>
                          </div>
                          <div className="space-y-1">
                            <div className="w-3 h-3 rounded-full bg-emerald-500 mx-auto" />
                            <p className="font-bold text-neutral-900 dark:text-neutral-100">Quality Inspection</p>
                          </div>
                          <div className="space-y-1">
                            <div className={`w-3 h-3 rounded-full mx-auto ${order.status !== 'Processing' ? 'bg-emerald-500' : 'bg-amber-400 animate-pulse'}`} />
                            <p className="font-bold text-neutral-900 dark:text-neutral-100">In Transit</p>
                          </div>
                          <div className="space-y-1">
                            <div className={`w-3 h-3 rounded-full mx-auto ${order.status === 'Delivered' ? 'bg-emerald-500' : 'bg-neutral-300 dark:bg-neutral-600'}`} />
                            <p className="font-bold text-neutral-900 dark:text-neutral-100">Hand Delivered</p>
                          </div>
                        </div>
                      </div>

                      {/* Summary Total */}
                      <div className="flex justify-between items-center pt-2 text-xs">
                        <span className="text-neutral-500 dark:text-neutral-400">Total Charged (Incl. Express Shipping & Tax):</span>
                        <span className="text-base font-serif font-bold text-neutral-900 dark:text-neutral-100">{formatPrice(order.total)}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* WISHLIST TAB */}
            {activeTab === 'wishlist' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100">
                    Saved Private Wishlist ({wishlist.length} Items)
                  </h2>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    Your personal vault of haute creations.
                  </p>
                </div>

                {wishlist.length === 0 ? (
                  <div className="bg-white dark:bg-neutral-900 p-12 rounded-2xl border border-neutral-200 dark:border-neutral-800 text-center space-y-4 shadow-sm">
                    <Heart className="w-12 h-12 text-[#C5A059] mx-auto" />
                    <h3 className="text-lg font-serif font-bold text-neutral-900 dark:text-neutral-100">Your Wishlist is Empty</h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-sm mx-auto">
                      Explore our collections and tap the heart icon on any piece to save it to your private wishlist.
                    </p>
                    <button
                      onClick={() => navigateTo('shop')}
                      className="py-3 px-6 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-bold uppercase tracking-widest rounded-xl cursor-pointer"
                    >
                      Browse Boutique
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {wishlist.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ADDRESSES TAB */}
            {activeTab === 'addresses' && (
              <div className="bg-white dark:bg-neutral-900 p-8 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-md space-y-6 transition-colors">
                <div className="flex justify-between items-center pb-4 border-b border-neutral-100 dark:border-neutral-800">
                  <div>
                    <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100">Saved Concierge Delivery Addresses</h2>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">Manage your primary shipping destinations worldwide.</p>
                  </div>
                  <button
                    onClick={() => setAddressModalOpen(true)}
                    className="py-2.5 px-4 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-black dark:hover:bg-white flex items-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    <Plus className="w-4 h-4 text-[#C5A059]" /> Add Address
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {user.addresses.map((addr) => (
                    <div 
                      key={addr.id} 
                      className={`p-5 rounded-2xl border space-y-3 text-xs transition-all relative ${
                        addr.isDefault 
                          ? 'bg-[#FAF8F5] dark:bg-neutral-800/80 border-[#C5A059] shadow-sm' 
                          : 'bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800'
                      }`}
                    >
                      <div className="flex justify-between items-center font-bold text-neutral-900 dark:text-neutral-100">
                        <span className="flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 text-[#C5A059]" /> {addr.label}
                        </span>
                        {addr.isDefault && (
                          <span className="px-2.5 py-0.5 bg-[#C5A059]/20 text-[#C5A059] text-[10px] font-bold uppercase rounded-full border border-[#C5A059]/30">
                            Default Address
                          </span>
                        )}
                      </div>

                      <div className="text-neutral-600 dark:text-neutral-300 space-y-0.5">
                        <p className="font-semibold text-neutral-900 dark:text-neutral-100">{addr.fullName}</p>
                        <p>{addr.street}</p>
                        <p>{addr.city}, {addr.state} {addr.zipCode}</p>
                        <p className="font-semibold">{addr.country}</p>
                      </div>

                      <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 flex justify-between items-center">
                        {!addr.isDefault ? (
                          <button
                            onClick={() => setDefaultAddress(addr.id)}
                            className="text-[11px] font-bold text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white underline cursor-pointer"
                          >
                            Set as Default
                          </button>
                        ) : (
                          <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                            <Check className="w-3.5 h-3.5" /> Primary Destination
                          </span>
                        )}

                        <button
                          onClick={() => deleteUserAddress(addr.id)}
                          className="p-1.5 text-neutral-400 hover:text-rose-600 cursor-pointer transition-colors"
                          title="Delete address"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PROFILE TAB */}
            {activeTab === 'profile' && (
              <div className="bg-white dark:bg-neutral-900 p-8 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-md space-y-6 transition-colors">
                <div>
                  <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100">Patron Profile & Personal Details</h2>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">Update your legal identity and private contact information.</p>
                </div>

                <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-1">Full Name</label>
                      <input
                        type="text"
                        value={profileForm.name}
                        onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                        className="w-full p-3 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none focus:border-[#C5A059] text-neutral-900 dark:text-neutral-100 font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-1">Email Address</label>
                      <input
                        type="email"
                        value={profileForm.email}
                        onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                        className="w-full p-3 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none focus:border-[#C5A059] text-neutral-900 dark:text-neutral-100 font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-1">Phone Number (SMS Courier Alerts)</label>
                      <input
                        type="text"
                        value={profileForm.phone}
                        onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                        className="w-full p-3 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none focus:border-[#C5A059] text-neutral-900 dark:text-neutral-100 font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-1">Birthday (VIP Privilege Gift)</label>
                      <input
                        type="date"
                        value={profileForm.birthday}
                        onChange={(e) => setProfileForm({ ...profileForm, birthday: e.target.value })}
                        className="w-full p-3 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none focus:border-[#C5A059] text-neutral-900 dark:text-neutral-100 font-semibold"
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex justify-end">
                    <button
                      type="submit"
                      className="py-3 px-8 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-black dark:hover:bg-white cursor-pointer shadow-md"
                    >
                      Save Profile Changes
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* NOTIFICATIONS TAB */}
            {activeTab === 'notifications' && (
              <div className="bg-white dark:bg-neutral-900 p-8 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-md space-y-6 transition-colors">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-neutral-100 dark:border-neutral-800">
                  <div>
                    <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100">Notifications & Private Invites</h2>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">Order updates, price drop alerts, and exclusive event invitations.</p>
                  </div>

                  <button
                    onClick={markAllNotificationsRead}
                    className="text-xs font-bold text-[#C5A059] hover:underline cursor-pointer"
                  >
                    Mark All As Read
                  </button>
                </div>

                {/* Filter tabs */}
                <div className="flex gap-2 text-xs">
                  {(['all', 'order', 'promo', 'arrival'] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setNotifFilter(t)}
                      className={`px-3 py-1.5 rounded-lg capitalize font-bold cursor-pointer ${
                        notifFilter === t 
                          ? 'bg-neutral-900 dark:bg-[#C5A059] text-white dark:text-neutral-950' 
                          : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <div className="space-y-3">
                  {filteredNotifs.length === 0 ? (
                    <p className="text-xs text-neutral-400 text-center py-8">No notifications match this filter.</p>
                  ) : (
                    filteredNotifs.map((n) => (
                      <div 
                        key={n.id} 
                        className={`p-4 rounded-xl border flex items-start justify-between gap-4 transition-all ${
                          n.unread 
                            ? 'bg-[#FAF8F5] dark:bg-neutral-800/80 border-[#C5A059]' 
                            : 'bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="p-2 bg-[#C5A059]/15 text-[#C5A059] rounded-lg mt-0.5">
                            <Bell className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="text-xs font-bold text-neutral-900 dark:text-neutral-100">{n.title}</h4>
                              {n.unread && <span className="w-2 h-2 rounded-full bg-[#C5A059]" />}
                            </div>
                            <p className="text-xs text-neutral-600 dark:text-neutral-300 mt-0.5">{n.message}</p>
                            <span className="text-[10px] text-neutral-400 mt-1 block">{n.date}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {n.unread && (
                            <button
                              onClick={() => markNotificationRead(n.id)}
                              className="text-[11px] font-bold text-neutral-500 hover:text-black dark:hover:text-white cursor-pointer"
                            >
                              Read
                            </button>
                          )}
                          <button
                            onClick={() => deleteNotification(n.id)}
                            className="p-1 text-neutral-400 hover:text-rose-600 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* MEMBERSHIP TAB */}
            {activeTab === 'membership' && (
              <div className="bg-white dark:bg-neutral-900 p-8 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-md space-y-6 transition-colors">
                <div className="p-6 bg-gradient-to-r from-neutral-950 via-neutral-900 to-neutral-950 text-white rounded-2xl border border-neutral-800 space-y-4 shadow-xl">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C5A059]">Active Patron Status</span>
                      <h3 className="text-3xl font-serif font-bold text-white mt-1">{user.tier}</h3>
                    </div>
                    <Sparkles className="w-12 h-12 text-[#C5A059]" />
                  </div>

                  {/* Progress bar to next tier */}
                  <div className="space-y-2 pt-2">
                    <div className="flex justify-between text-xs text-neutral-300 font-semibold">
                      <span>Privilege Progress to Black Haute Tier</span>
                      <span>{user.points} / 5,000 Pts</span>
                    </div>
                    <div className="w-full h-2.5 bg-neutral-800 rounded-full overflow-hidden p-0.5 border border-neutral-700">
                      <div 
                        className="h-full bg-gradient-to-r from-[#C5A059] to-amber-300 rounded-full transition-all duration-500" 
                        style={{ width: `${Math.min(100, (user.points / 5000) * 100)}%` }} 
                      />
                    </div>
                  </div>
                </div>

                {/* Tier Perks Grid */}
                <div>
                  <h3 className="text-base font-serif font-bold text-neutral-900 dark:text-neutral-100 mb-4">
                    Privilege Tier Comparison & Privileges
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    {[
                      {
                        title: 'ATELIER Club',
                        pts: '0 - 1,000 Pts',
                        perks: ['Complimentary Express Delivery', '1.0x Points Multiplier', 'Annual Birthday Privilege']
                      },
                      {
                        title: 'Privilege Gold',
                        pts: '1,001 - 3,000 Pts',
                        active: user.tier === 'Privilege Gold',
                        perks: ['Priority Courier Routing', '1.5x Points Multiplier', 'Private Atelier Drop Access', 'Complimentary Packaging']
                      },
                      {
                        title: 'Black Haute Couture',
                        pts: '3,001+ Pts',
                        perks: ['Dedicated Personal Stylist', '2.0x Points Multiplier', 'Custom Monogramming', 'Invitation-Only Private Runway']
                      }
                    ].map((tier, idx) => (
                      <div 
                        key={idx}
                        className={`p-5 rounded-2xl border space-y-3 ${
                          tier.active 
                            ? 'bg-[#FAF8F5] dark:bg-neutral-800/80 border-[#C5A059] shadow-md ring-1 ring-[#C5A059]' 
                            : 'bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <h4 className="font-serif font-bold text-neutral-900 dark:text-neutral-100 text-sm">{tier.title}</h4>
                          {tier.active && <span className="text-[10px] font-bold text-[#C5A059] uppercase">Current</span>}
                        </div>
                        <p className="text-neutral-500 font-mono text-[11px]">{tier.pts}</p>
                        <ul className="space-y-2 text-neutral-600 dark:text-neutral-300 pt-2 border-t border-neutral-200 dark:border-neutral-700">
                          {tier.perks.map((p, pIdx) => (
                            <li key={pIdx} className="flex items-center gap-2">
                              <Check className="w-3 h-3 text-[#C5A059] flex-shrink-0" />
                              <span>{p}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* REWARDS TAB */}
            {activeTab === 'rewards' && (
              <div className="bg-white dark:bg-neutral-900 p-8 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-md space-y-6 transition-colors">
                <div>
                  <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100">Privilege Points & Reward Vouchers</h2>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">Redeem accumulated points for instant discount vouchers.</p>
                </div>

                {/* Balance Banner */}
                <div className="p-6 bg-[#FAF8F5] dark:bg-neutral-800/60 rounded-2xl border border-neutral-200 dark:border-neutral-700 flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Current Points Balance</span>
                    <p className="text-3xl font-serif font-bold text-neutral-900 dark:text-neutral-100 font-mono mt-0.5">{user.points.toLocaleString()} Pts</p>
                  </div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400 text-center sm:text-right">
                    <p className="font-semibold text-neutral-900 dark:text-neutral-100">10 Pts = $1 Privilege Credit</p>
                    <p>Points earned automatically on all boutique purchases.</p>
                  </div>
                </div>

                {/* Redeem Cards */}
                <div className="space-y-4">
                  <h3 className="text-sm font-serif font-bold text-neutral-900 dark:text-neutral-100">Available Reward Vouchers</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { cost: 500, code: 'ATELIERVIP', value: '$200 Privilege Credit', desc: 'Valid on purchases above $500.' },
                      { cost: 1000, code: 'VIP60', value: '$60 Instant Voucher', desc: 'No minimum order requirement.' },
                      { cost: 2500, code: 'VIP175', value: '$175 Luxury Gift Voucher', desc: 'Valid across all categories.' }
                    ].map((item, idx) => {
                      const isClaimed = claimedVouchers.includes(item.code);
                      return (
                        <div key={idx} className="p-5 bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 space-y-3 flex flex-col justify-between shadow-xs">
                          <div className="space-y-1">
                            <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-wider">{item.cost} Points</span>
                            <h4 className="font-bold text-neutral-900 dark:text-neutral-100 text-sm">{item.value}</h4>
                            <p className="text-xs text-neutral-500 dark:text-neutral-400">{item.desc}</p>
                          </div>

                          {isClaimed ? (
                            <div className="p-2 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-lg text-center">
                              <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400 uppercase">Code: {item.code}</span>
                            </div>
                          ) : (
                            <button
                              onClick={() => handleRedeem(item.cost, item.code, item.value)}
                              className="w-full py-2.5 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-bold uppercase tracking-wider rounded-lg hover:bg-black dark:hover:bg-white cursor-pointer"
                            >
                              Redeem Voucher
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* SETTINGS TAB */}
            {activeTab === 'settings' && (
              <div className="bg-white dark:bg-neutral-900 p-8 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-md space-y-8 transition-colors">
                <div>
                  <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100">Account Preferences & Security</h2>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">Manage password, region defaults, and communication notifications.</p>
                </div>

                {/* Regional & Currency Preferences */}
                <div className="space-y-4 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                  <h3 className="text-sm font-serif font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#C5A059]" /> Regional & Currency Setup
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-1">Display Currency</label>
                      <select
                        value={currency}
                        onChange={(e) => setCurrency(e.target.value as any)}
                        className="w-full p-3 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none text-neutral-900 dark:text-neutral-100 font-semibold"
                      >
                        <option value="USD">USD ($) - United States Dollar</option>
                        <option value="EUR">EUR (€) - Eurozone</option>
                        <option value="GBP">GBP (£) - British Pound</option>
                        <option value="JPY">JPY (¥) - Japanese Yen</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-1">Communication Language</label>
                      <select className="w-full p-3 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none text-neutral-900 dark:text-neutral-100 font-semibold">
                        <option>English (United States)</option>
                        <option>Français (France)</option>
                        <option>日本語 (Japan)</option>
                        <option>Deutsch (Germany)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Communication Preferences */}
                <div className="space-y-4 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                  <h3 className="text-sm font-serif font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                    <Bell className="w-4 h-4 text-[#C5A059]" /> Email & SMS Notifications
                  </h3>

                  <div className="space-y-3 text-xs">
                    {[
                      { key: 'emailOrders', title: 'Order Dispatch & Tracking Alerts', desc: 'Receive real-time courier updates via SMS & email.' },
                      { key: 'emailDrops', title: 'Haute Drop Early Notifications', desc: 'Invites 24 hours prior to public collection drops.' },
                      { key: 'vipEvents', title: 'Atelier Runway & Gala Invites', desc: 'Exclusive local boutique gathering invitations.' }
                    ].map((pref) => (
                      <label key={pref.key} className="flex items-center justify-between p-3 bg-neutral-50 dark:bg-neutral-800/60 rounded-xl border border-neutral-200 dark:border-neutral-700 cursor-pointer">
                        <div>
                          <p className="font-bold text-neutral-900 dark:text-neutral-100">{pref.title}</p>
                          <p className="text-neutral-500 dark:text-neutral-400">{pref.desc}</p>
                        </div>
                        <input
                          type="checkbox"
                          checked={(notifPreferences as any)[pref.key]}
                          onChange={(e) => {
                            setNotifPreferences({ ...notifPreferences, [pref.key]: e.target.checked });
                            showToast('Preferences Saved', 'Notification toggles updated.', 'info');
                          }}
                          className="w-5 h-5 accent-[#C5A059] rounded cursor-pointer"
                        />
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>

      {/* Address Modal */}
      <AnimatePresence>
        {isAddressModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAddressModalOpen(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-md"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-md bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-6 shadow-2xl z-10 space-y-4"
            >
              <div className="flex justify-between items-center border-b border-neutral-100 dark:border-neutral-800 pb-3">
                <h3 className="text-lg font-serif font-bold text-neutral-900 dark:text-neutral-100">Add Concierge Location</h3>
                <button onClick={() => setAddressModalOpen(false)} className="text-neutral-400 hover:text-black dark:hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddAddressSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase mb-1">Address Label</label>
                  <input
                    type="text"
                    value={newAddr.label}
                    onChange={(e) => setNewAddr({ ...newAddr, label: e.target.value })}
                    placeholder="e.g. Townhouse, Beach Villa, Office"
                    className="w-full p-2.5 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none text-neutral-900 dark:text-neutral-100"
                  />
                </div>
                <div>
                  <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase mb-1">Full Legal Name</label>
                  <input
                    type="text"
                    value={newAddr.fullName}
                    onChange={(e) => setNewAddr({ ...newAddr, fullName: e.target.value })}
                    className="w-full p-2.5 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none text-neutral-900 dark:text-neutral-100"
                  />
                </div>
                <div>
                  <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase mb-1">Street Address</label>
                  <input
                    type="text"
                    value={newAddr.street}
                    onChange={(e) => setNewAddr({ ...newAddr, street: e.target.value })}
                    placeholder="740 Park Avenue, Suite 12B"
                    className="w-full p-2.5 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none text-neutral-900 dark:text-neutral-100"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase mb-1">City</label>
                    <input
                      type="text"
                      value={newAddr.city}
                      onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                      className="w-full p-2.5 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none text-neutral-900 dark:text-neutral-100"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase mb-1">ZIP Code</label>
                    <input
                      type="text"
                      value={newAddr.zipCode}
                      onChange={(e) => setNewAddr({ ...newAddr, zipCode: e.target.value })}
                      className="w-full p-2.5 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none text-neutral-900 dark:text-neutral-100"
                    />
                  </div>
                </div>

                <label className="flex items-center gap-2 pt-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newAddr.isDefault}
                    onChange={(e) => setNewAddr({ ...newAddr, isDefault: e.target.checked })}
                    className="w-4 h-4 accent-[#C5A059]"
                  />
                  <span className="font-semibold text-neutral-800 dark:text-neutral-200">Set as Primary Default Address</span>
                </label>

                <div className="pt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setAddressModalOpen(false)}
                    className="w-1/2 py-3 bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 font-bold uppercase rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="w-1/2 py-3 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 font-bold uppercase rounded-xl cursor-pointer"
                  >
                    Save Address
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Avatar Modal */}
      <AnimatePresence>
        {isAvatarModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAvatarModalOpen(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-md"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-sm bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-6 shadow-2xl z-10 space-y-4 text-center"
            >
              <h3 className="text-lg font-serif font-bold text-neutral-900 dark:text-neutral-100">Select Portrait Avatar</h3>
              
              <div className="grid grid-cols-2 gap-4 py-2">
                {AVATARS.map((url, idx) => (
                  <img
                    key={idx}
                    src={url}
                    alt=""
                    onClick={() => {
                      updateUserProfile({ avatar: url });
                      setAvatarModalOpen(false);
                    }}
                    className="w-24 h-24 rounded-full object-cover mx-auto ring-2 ring-neutral-200 dark:ring-neutral-700 hover:ring-4 hover:ring-[#C5A059] cursor-pointer transition-all"
                  />
                ))}
              </div>

              <button
                onClick={() => setAvatarModalOpen(false)}
                className="w-full py-2 bg-neutral-100 dark:bg-neutral-800 text-xs font-bold text-neutral-700 dark:text-neutral-300 rounded-xl cursor-pointer"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
