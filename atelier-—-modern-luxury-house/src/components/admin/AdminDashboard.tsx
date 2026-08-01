import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  BarChart3, 
  PieChart as PieChartIcon, 
  TrendingUp, 
  AlertTriangle, 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  Download, 
  Filter, 
  Eye, 
  RefreshCw, 
  FileText, 
  ShieldCheck, 
  Layers, 
  DollarSign, 
  Boxes, 
  ChevronDown, 
  Sparkles, 
  X, 
  Check,
  Tag,
  Gift,
  Truck,
  ArrowDownRight
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  Legend 
} from 'recharts';
import { useShop } from '../../context/ShopContext';
import { Product, Order, CategoryId } from '../../types';

// Mock Data for Analytics Charts
const REVENUE_DATA = [
  { month: 'Jan', revenue: 42000, orders: 120, profit: 18500 },
  { month: 'Feb', revenue: 58000, orders: 165, profit: 24200 },
  { month: 'Mar', revenue: 64000, orders: 190, profit: 29000 },
  { month: 'Apr', revenue: 72000, orders: 210, profit: 33500 },
  { month: 'May', revenue: 89000, orders: 275, profit: 41000 },
  { month: 'Jun', revenue: 105000, orders: 310, profit: 49500 },
  { month: 'Jul', revenue: 128000, orders: 380, profit: 58000 }
];

const CATEGORY_PERFORMANCE = [
  { name: 'Couture Clothing', value: 45, color: '#C5A059' },
  { name: 'Footwear & Sneakers', value: 25, color: '#10B981' },
  { name: 'Haute Perfumes', value: 18, color: '#6366F1' },
  { name: 'Leather Accessories', value: 12, color: '#F59E0B' }
];

const RECENT_ACTIVITY_LOGS = [
  { id: '1', user: 'Victoria R.', action: 'Placed Order #ORD-8821', time: '10 mins ago', amount: '$3,800' },
  { id: '2', user: 'Admin Concierge', action: 'Updated Stock: Cashmere Overcoat', time: '25 mins ago', amount: '+15 Stock' },
  { id: '3', user: 'Lord Arthur W.', action: 'Redeemed VIP Voucher (VIP175)', time: '1 hour ago', amount: '-2,500 Pts' },
  { id: '4', user: 'System Courier', action: 'Marked #ORD-7740 as Shipped', time: '2 hours ago', amount: 'DHL Express' }
];

export const AdminDashboard: React.FC = () => {
  const { 
    products, 
    addProduct, 
    updateProduct, 
    deleteProduct, 
    allOrders, 
    updateOrderStatus, 
    allUsers, 
    updateUserTier,
    formatPrice, 
    showToast,
    navigateTo 
  } = useShop();

  // Active Admin Tab State
  const [activeTab, setActiveTab] = useState<
    'overview' | 'products' | 'orders' | 'analytics' | 'users' | 'inventory' | 'reports' | 'charts'
  >('overview');

  // Product Management Modal States
  const [isProductModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form State for Add / Edit Product
  const [productForm, setProductForm] = useState({
    name: '',
    tagline: '',
    category: 'clothing' as CategoryId,
    subcategory: 'Coats & Jackets',
    price: 950,
    originalPrice: 1200,
    rating: 4.9,
    reviewCount: 24,
    description: '',
    details: ['100% Loro Piana Cashmere', 'Made in Florence', 'Dry clean only'],
    isNewArrival: true,
    isBestseller: false,
    featured: true,
    stock: 20,
    images: ['https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=800']
  });

  // Search & Filter state
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState<string>('all');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');
  const [userSearch, setUserSearch] = useState('');
  const [analyticsPeriod, setAnalyticsPeriod] = useState<'7d' | '30d' | 'year'>('30d');

  // Stats Calculations
  const totalRevenue = REVENUE_DATA.reduce((acc, curr) => acc + curr.revenue, 0);
  const lowStockCount = products.filter(p => (p.stock ?? 10) < 15).length;
  const outOfStockCount = products.filter(p => (p.stock ?? 10) === 0).length;

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      tagline: 'Exclusive Atelier Creation',
      category: 'clothing',
      subcategory: 'Coats & Jackets',
      price: 1200,
      originalPrice: 1500,
      rating: 4.9,
      reviewCount: 12,
      description: 'Handcrafted luxury apparel from our Milanese studio.',
      details: ['Hand-finished seams', 'Pure organic fibers', 'Includes cedar garment box'],
      isNewArrival: true,
      isBestseller: false,
      featured: true,
      stock: 25,
      images: ['https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=800']
    });
    setProductModalOpen(true);
  };

  const handleOpenEditModal = (product: Product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      tagline: product.tagline || '',
      category: product.category,
      subcategory: product.subcategory || '',
      price: product.price,
      originalPrice: product.originalPrice || product.price,
      rating: product.rating,
      reviewCount: product.reviewCount,
      description: product.description,
      details: product.details || [],
      isNewArrival: product.isNewArrival || false,
      isBestseller: product.isBestseller || false,
      featured: product.featured || false,
      stock: product.stock ?? 20,
      images: product.images
    });
    setProductModalOpen(true);
  };

  const handleSaveProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name || !productForm.price) {
      showToast('Missing Fields', 'Please fill in mandatory name and price.', 'info');
      return;
    }

    if (editingProduct) {
      updateProduct(editingProduct.id, {
        name: productForm.name,
        tagline: productForm.tagline,
        category: productForm.category,
        subcategory: productForm.subcategory,
        price: Number(productForm.price),
        originalPrice: Number(productForm.originalPrice),
        description: productForm.description,
        isNewArrival: productForm.isNewArrival,
        isBestseller: productForm.isBestseller,
        featured: productForm.featured,
        stock: Number(productForm.stock),
        images: productForm.images
      });
    } else {
      addProduct({
        name: productForm.name,
        tagline: productForm.tagline,
        category: productForm.category,
        subcategory: productForm.subcategory,
        price: Number(productForm.price),
        originalPrice: Number(productForm.originalPrice),
        rating: 5.0,
        reviewCount: 1,
        description: productForm.description,
        details: productForm.details,
        colors: [
          { name: 'Onyx Black', hex: '#111111', image: productForm.images[0] },
          { name: 'Champagne Gold', hex: '#C5A059', image: productForm.images[0] }
        ],
        sizes: ['S', 'M', 'L', 'XL'],
        images: productForm.images,
        isNewArrival: productForm.isNewArrival,
        isBestseller: productForm.isBestseller,
        featured: productForm.featured,
        stock: Number(productForm.stock)
      });
    }

    setProductModalOpen(false);
  };

  const handleExportReport = (reportName: string) => {
    showToast('Report Generated', `${reportName} downloaded as PDF & CSV.`, 'gold');
  };

  const filteredProductsList = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(productSearch.toLowerCase()) || 
                          p.category.toLowerCase().includes(productSearch.toLowerCase());
    const matchesCategory = productCategoryFilter === 'all' || p.category === productCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  const filteredOrdersList = allOrders.filter((o) => {
    if (orderStatusFilter === 'all') return true;
    return o.status === orderStatusFilter;
  });

  const filteredUsersList = allUsers.filter((u) => {
    return u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
           u.email.toLowerCase().includes(userSearch.toLowerCase());
  });

  return (
    <div className="bg-[#FAF8F5] dark:bg-neutral-950 min-h-screen py-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Header Banner */}
        <div className="bg-gradient-to-r from-neutral-900 via-neutral-950 to-neutral-900 text-white p-6 sm:p-8 rounded-2xl border border-neutral-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <Sparkles className="w-48 h-48 text-[#C5A059]" />
          </div>
          
          <div className="space-y-1 relative z-10">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-[#C5A059]/20 text-[#C5A059] text-[10px] font-bold uppercase tracking-widest rounded-full border border-[#C5A059]/40">
                ATELIER Admin Console
              </span>
              <span className="text-xs text-neutral-400">v4.8 Live Operations</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Executive E-Commerce Operations
            </h1>
            <p className="text-xs text-neutral-400 max-w-xl">
              Real-time store management, inventory control, order fulfillment, patron analytics, and financial reports.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 relative z-10">
            <button
              onClick={() => handleExportReport('Executive Performance Report')}
              className="py-2.5 px-4 bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-semibold rounded-xl border border-neutral-700 flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#C5A059]" /> Export Metrics
            </button>
            <button
              onClick={handleOpenAddModal}
              className="py-2.5 px-5 bg-[#C5A059] hover:bg-[#d4b065] text-neutral-950 text-xs font-bold uppercase tracking-wider rounded-xl shadow-md flex items-center gap-2 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add Product
            </button>
          </div>
        </div>

        {/* Quick KPI Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="bg-white dark:bg-neutral-900 p-5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-sm space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-neutral-500 dark:text-neutral-400">
              <span>Gross Revenue (YTD)</span>
              <div className="p-2 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 rounded-lg">
                <DollarSign className="w-4 h-4" />
              </div>
            </div>
            <p className="text-2xl font-serif font-bold text-neutral-900 dark:text-neutral-100 font-mono">
              {formatPrice(totalRevenue)}
            </p>
            <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
              <ArrowUpRight className="w-3.5 h-3.5" /> +24.8% vs last month
            </div>
          </div>

          <div className="bg-white dark:bg-neutral-900 p-5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-sm space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-neutral-500 dark:text-neutral-400">
              <span>Total Orders</span>
              <div className="p-2 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 rounded-lg">
                <ShoppingCart className="w-4 h-4" />
              </div>
            </div>
            <p className="text-2xl font-serif font-bold text-neutral-900 dark:text-neutral-100 font-mono">
              1,645
            </p>
            <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
              <ArrowUpRight className="w-3.5 h-3.5" /> +14.2% order volume
            </div>
          </div>

          <div className="bg-white dark:bg-neutral-900 p-5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-sm space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-neutral-500 dark:text-neutral-400">
              <span>Active Patrons</span>
              <div className="p-2 bg-amber-50 dark:bg-amber-950/60 text-amber-600 rounded-lg">
                <Users className="w-4 h-4" />
              </div>
            </div>
            <p className="text-2xl font-serif font-bold text-neutral-900 dark:text-neutral-100 font-mono">
              {allUsers.length + 420}
            </p>
            <div className="flex items-center gap-1 text-[11px] font-semibold text-amber-600">
              <Sparkles className="w-3.5 h-3.5" /> 88 VIP Black Members
            </div>
          </div>

          <div className="bg-white dark:bg-neutral-900 p-5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-sm space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-neutral-500 dark:text-neutral-400">
              <span>Low Inventory Alerts</span>
              <div className="p-2 bg-rose-50 dark:bg-rose-950/60 text-rose-600 rounded-lg">
                <AlertTriangle className="w-4 h-4" />
              </div>
            </div>
            <p className="text-2xl font-serif font-bold text-neutral-900 dark:text-neutral-100 font-mono">
              {lowStockCount} Products
            </p>
            <div className="flex items-center gap-1 text-[11px] font-semibold text-rose-600">
              <Boxes className="w-3.5 h-3.5" /> {outOfStockCount} items out of stock
            </div>
          </div>

        </div>

        {/* Navigation Tabs Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-neutral-200 dark:border-neutral-800">
          {[
            { id: 'overview', label: 'Overview', icon: LayoutDashboard },
            { id: 'products', label: 'Product Management', icon: Package, badge: products.length },
            { id: 'orders', label: 'Orders', icon: ShoppingCart, badge: allOrders.length },
            { id: 'analytics', label: 'Analytics', icon: BarChart3 },
            { id: 'users', label: 'Patrons & Users', icon: Users, badge: allUsers.length },
            { id: 'inventory', label: 'Inventory Control', icon: Boxes, badge: lowStockCount > 0 ? `${lowStockCount} Low` : undefined },
            { id: 'reports', label: 'Financial Reports', icon: FileText },
            { id: 'charts', label: 'Interactive Charts', icon: PieChartIcon }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                  isActive 
                    ? 'bg-neutral-900 dark:bg-[#C5A059] text-white dark:text-neutral-950 shadow-sm' 
                    : 'bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white border border-neutral-200/60 dark:border-neutral-800'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#C5A059] dark:text-neutral-950' : 'text-neutral-400'}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`px-2 py-0.5 text-[10px] rounded-full font-extrabold ${
                    isActive 
                      ? 'bg-[#C5A059] text-black dark:bg-neutral-950 dark:text-[#C5A059]' 
                      : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            
            {/* Main Revenue Chart & Activity Log Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Revenue Area Chart */}
              <div className="lg:col-span-8 bg-white dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-md space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-base font-serif font-bold text-neutral-900 dark:text-neutral-100">Revenue & Profit Trajectory</h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">Monthly revenue growth and net profitability performance.</p>
                  </div>
                  <span className="px-3 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 text-xs font-bold rounded-lg border border-neutral-200 dark:border-neutral-700">
                    2026 Fiscal Year
                  </span>
                </div>

                <div className="h-72 w-full pt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={REVENUE_DATA} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#C5A059" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="#C5A059" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="profitGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                      <XAxis dataKey="month" stroke="#9ca3af" fontSize={11} tickLine={false} />
                      <YAxis stroke="#9ca3af" fontSize={11} tickFormatter={(v) => `$${v / 1000}k`} tickLine={false} />
                      <Tooltip 
                        formatter={(value: any) => [`$${Number(value).toLocaleString()}`, '']}
                        contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                      />
                      <Area type="monotone" dataKey="revenue" name="Gross Revenue" stroke="#C5A059" strokeWidth={3} fillOpacity={1} fill="url(#revenueGrad)" />
                      <Area type="monotone" dataKey="profit" name="Net Profit" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#profitGrad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Category Breakdown Pie */}
              <div className="lg:col-span-4 bg-white dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-md space-y-4">
                <h3 className="text-base font-serif font-bold text-neutral-900 dark:text-neutral-100">Category Share</h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">Sales volume distribution across Maison departments.</p>

                <div className="h-56 w-full relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={CATEGORY_PERFORMANCE}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={80}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {CATEGORY_PERFORMANCE.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value: any) => [`${value}% Share`, '']} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-2 text-xs">
                  {CATEGORY_PERFORMANCE.map((cat, idx) => (
                    <div key={idx} className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                        <span className="text-neutral-700 dark:text-neutral-300 font-medium">{cat.name}</span>
                      </div>
                      <span className="font-bold text-neutral-900 dark:text-neutral-100 font-mono">{cat.value}%</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Recent Orders & Live Activity Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Recent Orders Overview Table */}
              <div className="lg:col-span-8 bg-white dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-md space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-neutral-100 dark:border-neutral-800">
                  <h3 className="text-base font-serif font-bold text-neutral-900 dark:text-neutral-100">Recent Customer Orders</h3>
                  <button onClick={() => setActiveTab('orders')} className="text-xs font-bold text-[#C5A059] hover:underline cursor-pointer">
                    View All Orders ({allOrders.length})
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="text-neutral-400 font-bold uppercase tracking-wider border-b border-neutral-100 dark:border-neutral-800 pb-2">
                        <th className="py-2.5">Order ID</th>
                        <th className="py-2.5">Patron</th>
                        <th className="py-2.5">Status</th>
                        <th className="py-2.5">Items</th>
                        <th className="py-2.5 text-right">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/60">
                      {allOrders.slice(0, 4).map((order) => (
                        <tr key={order.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-800/40 transition-colors">
                          <td className="py-3 font-bold text-neutral-900 dark:text-neutral-100 font-mono">{order.id}</td>
                          <td className="py-3 text-neutral-700 dark:text-neutral-300 font-medium">{order.shippingAddress.fullName}</td>
                          <td className="py-3">
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                              {order.status}
                            </span>
                          </td>
                          <td className="py-3 text-neutral-500">{order.items.length} items</td>
                          <td className="py-3 text-right font-bold text-neutral-900 dark:text-neutral-100 font-mono">
                            {formatPrice(order.total)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Audit Activity Log */}
              <div className="lg:col-span-4 bg-white dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-md space-y-4">
                <h3 className="text-base font-serif font-bold text-neutral-900 dark:text-neutral-100">Operational Log</h3>
                
                <div className="space-y-3 text-xs">
                  {RECENT_ACTIVITY_LOGS.map((log) => (
                    <div key={log.id} className="p-3 bg-[#FAF8F5] dark:bg-neutral-800/60 rounded-xl border border-neutral-200/80 dark:border-neutral-700/80 flex justify-between items-start">
                      <div>
                        <p className="font-bold text-neutral-900 dark:text-neutral-100">{log.action}</p>
                        <p className="text-[11px] text-neutral-500 dark:text-neutral-400">{log.user} • {log.time}</p>
                      </div>
                      <span className="text-[11px] font-bold text-[#C5A059] font-mono">{log.amount}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* TAB 2: PRODUCT MANAGEMENT */}
        {activeTab === 'products' && (
          <div className="bg-white dark:bg-neutral-900 p-6 sm:p-8 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-md space-y-6 transition-colors">
            
            {/* Controls Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-neutral-100 dark:border-neutral-800">
              <div>
                <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100">Boutique Catalog Management</h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">Add new creations, update pricing, toggle featured tags, and adjust stock levels.</p>
              </div>

              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-64">
                  <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="Search product..."
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl text-xs outline-none focus:border-[#C5A059] text-neutral-900 dark:text-neutral-100"
                  />
                </div>

                <select
                  value={productCategoryFilter}
                  onChange={(e) => setProductCategoryFilter(e.target.value)}
                  className="py-2 px-3 bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl text-xs outline-none focus:border-[#C5A059] text-neutral-900 dark:text-neutral-100 font-semibold"
                >
                  <option value="all">All Departments</option>
                  <option value="clothing">Clothing</option>
                  <option value="sneakers">Sneakers</option>
                  <option value="perfumes">Perfumes</option>
                  <option value="accessories">Accessories</option>
                </select>

                <button
                  onClick={handleOpenAddModal}
                  className="py-2 px-4 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-black dark:hover:bg-white flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-4 h-4 text-[#C5A059]" /> New Product
                </button>
              </div>
            </div>

            {/* Products Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-neutral-400 font-bold uppercase tracking-wider border-b border-neutral-100 dark:border-neutral-800 pb-3">
                    <th className="py-3">Product</th>
                    <th className="py-3">Department</th>
                    <th className="py-3">Price</th>
                    <th className="py-3">Inventory</th>
                    <th className="py-3">Flags</th>
                    <th className="py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/60">
                  {filteredProductsList.map((product) => (
                    <tr key={product.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-800/40 transition-colors">
                      <td className="py-3.5">
                        <div className="flex items-center gap-3">
                          <img src={product.images[0]} alt="" className="w-12 h-14 object-cover rounded-lg bg-neutral-100 dark:bg-neutral-800" />
                          <div>
                            <p className="font-bold text-neutral-900 dark:text-neutral-100 text-xs">{product.name}</p>
                            <p className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate max-w-[200px]">{product.tagline}</p>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5">
                        <span className="capitalize px-2.5 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-bold rounded-md">
                          {product.category}
                        </span>
                      </td>

                      <td className="py-3.5 font-bold font-mono text-neutral-900 dark:text-neutral-100">
                        {formatPrice(product.price)}
                      </td>

                      <td className="py-3.5">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          (product.stock ?? 20) < 10 
                            ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border border-rose-200 dark:border-rose-800' 
                            : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                        }`}>
                          {product.stock ?? 20} Units In Stock
                        </span>
                      </td>

                      <td className="py-3.5 space-x-1">
                        {product.featured && (
                          <span className="px-2 py-0.5 bg-[#C5A059]/20 text-[#C5A059] text-[9px] font-bold uppercase rounded border border-[#C5A059]/30">
                            Featured
                          </span>
                        )}
                        {product.isNewArrival && (
                          <span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-[9px] font-bold uppercase rounded border border-blue-200">
                            New
                          </span>
                        )}
                      </td>

                      <td className="py-3.5 text-right space-x-2">
                        <button
                          onClick={() => handleOpenEditModal(product)}
                          className="p-1.5 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-800 dark:text-neutral-200 rounded-lg cursor-pointer"
                          title="Edit Product"
                        >
                          <Edit3 className="w-4 h-4 text-[#C5A059]" />
                        </button>
                        <button
                          onClick={() => deleteProduct(product.id)}
                          className="p-1.5 bg-rose-50 dark:bg-rose-950 hover:bg-rose-100 text-rose-600 rounded-lg cursor-pointer"
                          title="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: ORDERS MANAGEMENT */}
        {activeTab === 'orders' && (
          <div className="bg-white dark:bg-neutral-900 p-6 sm:p-8 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-md space-y-6 transition-colors">
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-neutral-100 dark:border-neutral-800">
              <div>
                <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100">Live Orders & Courier Control</h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">Inspect real-time patron orders, update shipping status, and dispatch express couriers.</p>
              </div>

              <div className="flex bg-neutral-100 dark:bg-neutral-800 p-1 rounded-xl border border-neutral-200 dark:border-neutral-700 text-xs">
                {(['all', 'Processing', 'Shipped', 'Delivered'] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => setOrderStatusFilter(st)}
                    className={`px-3 py-1.5 font-bold rounded-lg transition-all capitalize cursor-pointer ${
                      orderStatusFilter === st 
                        ? 'bg-neutral-900 dark:bg-[#C5A059] text-white dark:text-neutral-950 shadow-xs' 
                        : 'text-neutral-600 dark:text-neutral-400'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {filteredOrdersList.map((order) => (
                <div key={order.id} className="p-5 bg-[#FAF8F5] dark:bg-neutral-800/60 rounded-2xl border border-neutral-200 dark:border-neutral-700 space-y-4 text-xs">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pb-3 border-b border-neutral-200 dark:border-neutral-700">
                    <div>
                      <span className="font-serif font-bold text-sm text-neutral-900 dark:text-neutral-100">Order ID: {order.id}</span>
                      <p className="text-neutral-500">Patron: <strong className="text-neutral-800 dark:text-neutral-200">{order.shippingAddress.fullName}</strong> ({order.shippingAddress.city}, {order.shippingAddress.country})</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-base text-neutral-900 dark:text-neutral-100">
                        {formatPrice(order.total)}
                      </span>

                      {/* Quick Status Selector */}
                      <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value as any)}
                        className="py-1.5 px-3 bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 rounded-lg font-bold text-xs text-neutral-900 dark:text-neutral-100 outline-none focus:border-[#C5A059] cursor-pointer"
                      >
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>

                  {/* Items summary */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-2 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200/60 dark:border-neutral-800">
                        <img src={item.productImage} alt="" className="w-10 h-12 object-cover rounded-md" />
                        <div>
                          <p className="font-bold text-neutral-900 dark:text-neutral-100">{item.productName}</p>
                          <p className="text-[11px] text-neutral-500">{item.colorName} • Size {item.size} • Qty {item.quantity}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center text-[11px] text-neutral-500 pt-2">
                    <span className="flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5 text-[#C5A059]" /> Carrier: {order.carrier} Express (Tracking: <strong className="font-mono text-neutral-800 dark:text-neutral-200">{order.trackingNumber}</strong>)
                    </span>
                    <span>Placed on {order.date}</span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* TAB 4: ANALYTICS */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-md space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100">Deep Commerce Intelligence</h2>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">Monthly breakdown of gross volume, average basket value, and client retention.</p>
                </div>
                <div className="flex bg-neutral-100 dark:bg-neutral-800 p-1 rounded-xl text-xs font-bold">
                  {(['7d', '30d', 'year'] as const).map((p) => (
                    <button
                      key={p}
                      onClick={() => setAnalyticsPeriod(p)}
                      className={`px-3 py-1 rounded-lg uppercase cursor-pointer ${
                        analyticsPeriod === p ? 'bg-neutral-900 text-white dark:bg-[#C5A059] dark:text-neutral-950' : 'text-neutral-500'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Order Volume Bar Chart */}
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={REVENUE_DATA}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                    <XAxis dataKey="month" stroke="#9ca3af" fontSize={11} />
                    <YAxis stroke="#9ca3af" fontSize={11} />
                    <Tooltip contentStyle={{ backgroundColor: '#111827', borderRadius: '12px', color: '#fff' }} />
                    <Bar dataKey="orders" name="Order Count" fill="#C5A059" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: PATRONS & USERS */}
        {activeTab === 'users' && (
          <div className="bg-white dark:bg-neutral-900 p-6 sm:p-8 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-md space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-neutral-100 dark:border-neutral-800">
              <div>
                <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100">Patron Directory & Privilege Tiers</h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">Manage client accounts, adjust loyalty tiers, and grant privilege bonus points.</p>
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search patron..."
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl text-xs outline-none focus:border-[#C5A059] text-neutral-900 dark:text-neutral-100"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-neutral-400 font-bold uppercase tracking-wider border-b border-neutral-100 dark:border-neutral-800 pb-3">
                    <th className="py-3">Patron Name</th>
                    <th className="py-3">Email & Contact</th>
                    <th className="py-3">Privilege Tier</th>
                    <th className="py-3">Loyalty Balance</th>
                    <th className="py-3">Joined Date</th>
                    <th className="py-3 text-right">Tier Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/60">
                  {filteredUsersList.map((u) => (
                    <tr key={u.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-800/40 transition-colors">
                      <td className="py-3.5">
                        <div className="flex items-center gap-3">
                          <img src={u.avatar} alt="" className="w-9 h-9 rounded-full object-cover ring-2 ring-[#C5A059]/40" />
                          <span className="font-bold text-neutral-900 dark:text-neutral-100">{u.name}</span>
                        </div>
                      </td>
                      <td className="py-3.5 text-neutral-600 dark:text-neutral-300">
                        <p className="font-semibold">{u.email}</p>
                        <p className="text-[11px] text-neutral-400">{u.phone}</p>
                      </td>
                      <td className="py-3.5">
                        <span className="px-2.5 py-1 bg-neutral-900 text-[#C5A059] dark:bg-neutral-800 text-[10px] font-bold uppercase rounded-full border border-[#C5A059]/30">
                          {u.tier}
                        </span>
                      </td>
                      <td className="py-3.5 font-bold font-mono text-neutral-900 dark:text-neutral-100">
                        {u.points.toLocaleString()} Pts
                      </td>
                      <td className="py-3.5 text-neutral-500">{u.joinedDate}</td>
                      <td className="py-3.5 text-right">
                        <select
                          value={u.tier}
                          onChange={(e) => updateUserTier(u.id, e.target.value as any)}
                          className="py-1 px-2 bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-lg text-xs font-semibold text-neutral-900 dark:text-neutral-100 outline-none focus:border-[#C5A059] cursor-pointer"
                        >
                          <option value="ATELIER Club">ATELIER Club</option>
                          <option value="Privilege Gold">Privilege Gold</option>
                          <option value="Black Haute Couture">Black Haute Couture</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 6: INVENTORY CONTROL */}
        {activeTab === 'inventory' && (
          <div className="bg-white dark:bg-neutral-900 p-6 sm:p-8 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-md space-y-6">
            <div>
              <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100">Stock & Studio Inventory Control</h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">Real-time stock level monitoring and quick replenishment triggers.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {products.map((p) => (
                <div key={p.id} className="p-4 bg-[#FAF8F5] dark:bg-neutral-800/60 rounded-xl border border-neutral-200 dark:border-neutral-700 space-y-3 text-xs">
                  <div className="flex items-center gap-3">
                    <img src={p.images[0]} alt="" className="w-12 h-14 object-cover rounded-lg" />
                    <div className="flex-1">
                      <p className="font-bold text-neutral-900 dark:text-neutral-100 truncate">{p.name}</p>
                      <p className="text-[11px] text-neutral-500 capitalize">{p.category}</p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-2 border-t border-neutral-200 dark:border-neutral-700">
                    <span className="font-semibold text-neutral-700 dark:text-neutral-300">Available Stock:</span>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={p.stock ?? 20}
                        onChange={(e) => updateProduct(p.id, { stock: parseInt(e.target.value) || 0 })}
                        className="w-16 p-1 text-center bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 rounded-md font-bold text-xs"
                      />
                      <span className="text-[10px] text-neutral-400 uppercase font-bold">Units</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: REPORTS */}
        {activeTab === 'reports' && (
          <div className="bg-white dark:bg-neutral-900 p-6 sm:p-8 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-md space-y-6">
            <div>
              <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100">Executive Financial & Tax Reports</h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">Generate and export downloadable accounting audits and revenue breakdowns.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: 'Monthly Revenue & Tax Audit', desc: 'Detailed breakdown of taxable gross receipts and courier duties.', code: 'TAX-2026-Q3' },
                { title: 'VIP Patron Retention Report', desc: 'Spending velocity and lifetime value analysis of Black Haute members.', code: 'VIP-RET-09' },
                { title: 'Inventory Valuation Report', desc: 'Current market value of all in-stock cashmere, footwear, and perfumes.', code: 'INV-VAL-44' },
                { title: 'Category Profit Margin Summary', desc: 'Net profit performance across apparel, leather goods, and fragrances.', code: 'MARGIN-SUMMARY' }
              ].map((rep, idx) => (
                <div key={idx} className="p-5 bg-[#FAF8F5] dark:bg-neutral-800/60 rounded-xl border border-neutral-200 dark:border-neutral-700 flex justify-between items-center gap-4">
                  <div>
                    <span className="text-[10px] font-bold text-[#C5A059] uppercase font-mono">{rep.code}</span>
                    <h4 className="font-bold text-neutral-900 dark:text-neutral-100 text-sm mt-0.5">{rep.title}</h4>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">{rep.desc}</p>
                  </div>
                  <button
                    onClick={() => handleExportReport(rep.title)}
                    className="p-3 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 rounded-xl hover:bg-black dark:hover:bg-white cursor-pointer transition-transform hover:scale-105"
                  >
                    <Download className="w-4 h-4 text-[#C5A059]" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 8: CHARTS */}
        {activeTab === 'charts' && (
          <div className="bg-white dark:bg-neutral-900 p-6 sm:p-8 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-md space-y-6">
            <div>
              <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100">Interactive Visual Charts</h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">High-resolution graphical telemetry across sales, orders, and category revenue.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="p-4 bg-[#FAF8F5] dark:bg-neutral-800/40 rounded-xl border border-neutral-200 dark:border-neutral-700 space-y-3">
                <h3 className="text-sm font-serif font-bold text-neutral-900 dark:text-neutral-100">Fiscal Revenue Growth</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={REVENUE_DATA}>
                      <XAxis dataKey="month" stroke="#9ca3af" fontSize={11} />
                      <YAxis stroke="#9ca3af" fontSize={11} />
                      <Tooltip />
                      <Area type="monotone" dataKey="revenue" stroke="#C5A059" fill="#C5A059" fillOpacity={0.2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="p-4 bg-[#FAF8F5] dark:bg-neutral-800/40 rounded-xl border border-neutral-200 dark:border-neutral-700 space-y-3">
                <h3 className="text-sm font-serif font-bold text-neutral-900 dark:text-neutral-100">Department Shares</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={CATEGORY_PERFORMANCE} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={75}>
                        {CATEGORY_PERFORMANCE.map((e, idx) => (
                          <Cell key={idx} fill={e.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* MODAL: ADD / EDIT PRODUCT */}
      <AnimatePresence>
        {isProductModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-neutral-900 max-w-2xl w-full p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-2xl max-h-[90vh] overflow-y-auto space-y-6"
            >
              <div className="flex justify-between items-center pb-4 border-b border-neutral-100 dark:border-neutral-800">
                <h3 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100">
                  {editingProduct ? 'Edit Catalog Creation' : 'Create New Boutique Creation'}
                </h3>
                <button
                  onClick={() => setProductModalOpen(false)}
                  className="p-1 text-neutral-400 hover:text-black dark:hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveProductSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase mb-1">Product Title</label>
                  <input
                    type="text"
                    required
                    value={productForm.name}
                    onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                    className="w-full p-3 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none focus:border-[#C5A059] font-semibold text-neutral-900 dark:text-neutral-100"
                    placeholder="e.g. Florentine Silk Trench Coat"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase mb-1">Department Category</label>
                    <select
                      value={productForm.category}
                      onChange={(e) => setProductForm({ ...productForm, category: e.target.value as any })}
                      className="w-full p-3 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none focus:border-[#C5A059] font-semibold text-neutral-900 dark:text-neutral-100"
                    >
                      <option value="clothing">Clothing</option>
                      <option value="sneakers">Sneakers</option>
                      <option value="perfumes">Perfumes</option>
                      <option value="accessories">Accessories</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase mb-1">Price (USD)</label>
                    <input
                      type="number"
                      required
                      value={productForm.price}
                      onChange={(e) => setProductForm({ ...productForm, price: parseFloat(e.target.value) || 0 })}
                      className="w-full p-3 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none focus:border-[#C5A059] font-semibold text-neutral-900 dark:text-neutral-100"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase mb-1">Stock Quantity</label>
                    <input
                      type="number"
                      value={productForm.stock}
                      onChange={(e) => setProductForm({ ...productForm, stock: parseInt(e.target.value) || 0 })}
                      className="w-full p-3 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none focus:border-[#C5A059] font-semibold text-neutral-900 dark:text-neutral-100"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase mb-1">Tagline</label>
                    <input
                      type="text"
                      value={productForm.tagline}
                      onChange={(e) => setProductForm({ ...productForm, tagline: e.target.value })}
                      className="w-full p-3 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none focus:border-[#C5A059] font-semibold text-neutral-900 dark:text-neutral-100"
                      placeholder="e.g. 100% Cashmere Double-Breasted Cut"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase mb-1">Image URL</label>
                  <input
                    type="text"
                    value={productForm.images[0]}
                    onChange={(e) => setProductForm({ ...productForm, images: [e.target.value] })}
                    className="w-full p-3 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none focus:border-[#C5A059] font-semibold text-neutral-900 dark:text-neutral-100"
                  />
                </div>

                <div className="flex items-center gap-6 pt-2">
                  <label className="flex items-center gap-2 font-semibold text-neutral-800 dark:text-neutral-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={productForm.featured}
                      onChange={(e) => setProductForm({ ...productForm, featured: e.target.checked })}
                      className="w-4 h-4 accent-[#C5A059]"
                    />
                    Featured Item
                  </label>
                  <label className="flex items-center gap-2 font-semibold text-neutral-800 dark:text-neutral-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={productForm.isNewArrival}
                      onChange={(e) => setProductForm({ ...productForm, isNewArrival: e.target.checked })}
                      className="w-4 h-4 accent-[#C5A059]"
                    />
                    New Arrival
                  </label>
                </div>

                <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setProductModalOpen(false)}
                    className="py-3 px-5 bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 font-bold rounded-xl cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="py-3 px-8 bg-[#C5A059] text-neutral-950 font-bold uppercase tracking-widest rounded-xl hover:bg-[#d6b068] cursor-pointer shadow-md"
                  >
                    Save Product
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
