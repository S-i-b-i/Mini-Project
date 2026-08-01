import React, { useState } from 'react';
import { 
  X, SlidersHorizontal, DollarSign, Package, Users, 
  Sparkles, Plus, Check, Trash2, Edit3, ShieldAlert 
} from 'lucide-react';
import { Product, Order, Review } from '../types';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  orders: Order[];
  reviews: Review[];
  onAddProduct: (newProduct: Product) => void;
}

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({
  isOpen,
  onClose,
  products,
  orders,
  reviews,
  onAddProduct
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders'>('overview');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProdName, setNewProdName] = useState('');
  const [newProdCategory, setNewProdCategory] = useState<'clothing' | 'sneakers' | 'perfumes'>('clothing');
  const [newProdPrice, setNewProdPrice] = useState(250);

  if (!isOpen) return null;

  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0) + 18450;
  const totalOrders = orders.length + 42;

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const created: Product = {
      id: 'p-' + Date.now(),
      name: newProdName || 'AURACLUB Limited Drop',
      tagline: 'Exclusive high-fashion item',
      category: newProdCategory,
      price: newProdPrice,
      description: 'Handcrafted luxury piece engineered with precision.',
      images: ['https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1200&auto=format&fit=crop'],
      colorOptions: [{ name: 'Obsidian Black', hex: '#000000' }],
      sizeOptions: ['S', 'M', 'L', 'XL'],
      model3DType: newProdCategory === 'sneakers' ? 'sneaker' : newProdCategory === 'perfumes' ? 'perfume' : 'hoodie',
      auraArchetypes: ['Street Luxe', 'Quiet Luxury'],
      rating: 5.0,
      reviewsCount: 1,
      isNewArrival: true,
      stockCount: 20,
      sku: 'AC-ADMIN-' + Math.floor(100 + Math.random() * 900)
    };

    onAddProduct(created);
    setShowAddModal(false);
    setNewProdName('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-2xl overflow-y-auto">
      <div className="relative w-full max-w-5xl rounded-3xl bg-neutral-900 border border-white/15 shadow-2xl overflow-hidden my-8">
        
        {/* HEADER */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 p-[1.5px]">
              <div className="w-full h-full bg-black rounded-[14px] flex items-center justify-center">
                <SlidersHorizontal className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white uppercase tracking-wider flex items-center gap-2">
                AURACLUB Command Center
                <span className="px-2 py-0.5 rounded-full bg-cyan-400/20 text-cyan-300 text-[10px] font-mono">ADMIN</span>
              </h2>
              <p className="text-xs text-neutral-400">Inventory control, live order fulfillment & AI performance analytics.</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 rounded-full bg-white/5 text-neutral-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* NAVIGATION TABS */}
        <div className="flex border-b border-white/10 px-6 pt-4 gap-4 bg-black/20 text-xs font-mono">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-3 border-b-2 font-bold uppercase transition-all ${
              activeTab === 'overview' ? 'border-cyan-400 text-cyan-300' : 'border-transparent text-neutral-400 hover:text-white'
            }`}
          >
            Overview & AI Analytics
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`pb-3 border-b-2 font-bold uppercase transition-all ${
              activeTab === 'products' ? 'border-cyan-400 text-cyan-300' : 'border-transparent text-neutral-400 hover:text-white'
            }`}
          >
            Products ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`pb-3 border-b-2 font-bold uppercase transition-all ${
              activeTab === 'orders' ? 'border-cyan-400 text-cyan-300' : 'border-transparent text-neutral-400 hover:text-white'
            }`}
          >
            Orders Fulfillment ({totalOrders})
          </button>
        </div>

        {/* CONTENT */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                  <div className="text-[11px] font-mono text-neutral-400 uppercase">Gross Revenue</div>
                  <div className="text-2xl font-black font-mono text-cyan-400">${totalRevenue}</div>
                  <div className="text-[10px] text-emerald-400 font-mono">+34% vs last month</div>
                </div>

                <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                  <div className="text-[11px] font-mono text-neutral-400 uppercase">Total Orders</div>
                  <div className="text-2xl font-black font-mono text-white">{totalOrders}</div>
                  <div className="text-[10px] text-cyan-400 font-mono">100% On-time dispatch</div>
                </div>

                <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                  <div className="text-[11px] font-mono text-neutral-400 uppercase">AURA DNA Conversions</div>
                  <div className="text-2xl font-black font-mono text-purple-400">92.4%</div>
                  <div className="text-[10px] text-purple-300 font-mono">Top archetype: Street Luxe</div>
                </div>
              </div>

              {/* AI INSIGHTS CARD */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-950/60 to-purple-950/60 border border-cyan-400/30 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono uppercase text-cyan-300 font-bold">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <span>Gemini AI Business Insight</span>
                </div>
                <p className="text-xs text-neutral-200 leading-relaxed font-sans">
                  "Visitors with a <strong className="text-cyan-300">Street Luxe</strong> AURA DNA profile show a 3.4x higher conversion rate when bundled with the Liquid Amber Extrait de Parfum. Consider featuring the Cyber Matrix Bundle on the hero banner."
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: PRODUCTS CATALOG */}
          {activeTab === 'products' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="text-xs font-mono uppercase text-neutral-400">Live Catalog Management</div>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="px-4 py-2 rounded-xl bg-cyan-400 text-black font-bold text-xs uppercase flex items-center gap-1.5 shadow-lg shadow-cyan-500/20"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Product</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map((p) => (
                  <div key={p.id} className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
                    <img src={p.images[0]} alt="" referrerPolicy="no-referrer" className="w-14 h-16 object-cover rounded-xl bg-black" />
                    <div className="flex-1 min-w-0 text-xs">
                      <div className="font-bold text-white truncate">{p.name}</div>
                      <div className="text-neutral-400 font-mono">${p.price} • Stock: {p.stockCount}</div>
                      <div className="text-cyan-400 font-mono text-[10px] uppercase">{p.category}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: ORDERS FULFILLMENT */}
          {activeTab === 'orders' && (
            <div className="space-y-3">
              <div className="text-xs font-mono uppercase text-neutral-400">Recent Customer Orders</div>
              {orders.map((ord) => (
                <div key={ord.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between text-xs font-mono">
                  <div>
                    <div className="text-white font-bold">{ord.id} • {ord.shippingAddress.fullName}</div>
                    <div className="text-neutral-400">{ord.shippingAddress.city}, {ord.shippingAddress.country}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-cyan-400 font-bold">${ord.totalAmount}</div>
                    <div className="text-emerald-400">{ord.status}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* ADD PRODUCT MODAL */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <form onSubmit={handleCreateProduct} className="p-6 rounded-3xl bg-neutral-900 border border-white/20 w-full max-w-md space-y-4">
              <div className="flex justify-between items-center text-sm font-bold text-white uppercase">
                <span>Add Product to Catalog</span>
                <button type="button" onClick={() => setShowAddModal(false)}><X className="w-4 h-4" /></button>
              </div>

              <input
                type="text"
                placeholder="Product Name"
                required
                value={newProdName}
                onChange={(e) => setNewProdName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-xs text-white"
              />

              <div className="grid grid-cols-2 gap-3">
                <select
                  value={newProdCategory}
                  onChange={(e) => setNewProdCategory(e.target.value as any)}
                  className="px-3 py-2 rounded-xl bg-neutral-800 text-xs text-white"
                >
                  <option value="clothing">Clothing</option>
                  <option value="sneakers">Sneakers</option>
                  <option value="perfumes">Perfumes</option>
                </select>

                <input
                  type="number"
                  placeholder="Price"
                  value={newProdPrice}
                  onChange={(e) => setNewProdPrice(Number(e.target.value))}
                  className="px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-xs text-white font-mono"
                />
              </div>

              <button type="submit" className="w-full py-3 rounded-xl bg-cyan-400 text-black font-bold text-xs uppercase">
                Save Product
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};
