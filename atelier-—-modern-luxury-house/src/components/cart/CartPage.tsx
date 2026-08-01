import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  Gift, 
  ShieldCheck, 
  Truck, 
  Tag, 
  Sparkles 
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from '../common/ProductCard';

export const CartPage: React.FC = () => {
  const { 
    cart, 
    removeFromCart, 
    updateCartQuantity, 
    cartSubtotal, 
    discountAmount, 
    appliedCoupon, 
    applyCoupon, 
    formatPrice, 
    navigateTo,
    products,
    showToast
  } = useShop();

  const [giftWrap, setGiftWrap] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('United States');

  const giftWrapFee = giftWrap ? 25 : 0;
  const estimatedTax = cartSubtotal * 0.08;
  const grandTotal = Math.max(0, cartSubtotal - discountAmount + giftWrapFee + estimatedTax);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode) {
      applyCoupon(couponCode);
      setCouponCode('');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="bg-[#FAF8F5] dark:bg-neutral-950 min-h-screen py-20 flex items-center justify-center transition-colors">
        <div className="max-w-md w-full bg-white dark:bg-neutral-900 p-10 rounded-2xl border border-neutral-200 dark:border-neutral-800 text-center space-y-4 shadow-xl">
          <div className="w-20 h-20 rounded-full bg-[#FAF8F5] dark:bg-neutral-800 text-[#C5A059] flex items-center justify-center mx-auto border border-neutral-200 dark:border-neutral-700">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-serif font-bold text-neutral-900 dark:text-neutral-100">Your Shopping Bag Is Empty</h2>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
            Your personal bag contains no haute creations. Explore our latest drop of cashmere outerwear, artisan runners, and Grasse perfumes.
          </p>
          <button
            onClick={() => navigateTo('shop')}
            className="py-4 px-8 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-black dark:hover:bg-white transition-all inline-block shadow-md cursor-pointer"
          >
            Explore All Collections
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF8F5] dark:bg-neutral-950 min-h-screen py-10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header Breadcrumb */}
        <div className="mb-8 border-b border-neutral-200 dark:border-neutral-800 pb-6">
          <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-2">
            <button onClick={() => navigateTo('landing')} className="hover:text-black dark:hover:text-white cursor-pointer">Home</button>
            <span>/</span>
            <span className="text-[#C5A059] font-bold">Shopping Bag</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-serif font-bold text-neutral-900 dark:text-neutral-100">
            Your Curated Selection ({cart.length} Items)
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left: Cart Items Table */}
          <div className="lg:col-span-8 space-y-6">
            
            <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 p-6 shadow-md divide-y divide-neutral-100 dark:divide-neutral-800">
              {cart.map((item) => (
                <div key={item.id} className="py-6 first:pt-0 last:pb-0 flex flex-col sm:flex-row gap-6">
                  <img
                    src={item.selectedColor.image || item.product.images[0]}
                    alt={item.product.name}
                    className="w-28 h-36 object-cover rounded-xl bg-[#F3EFE6] dark:bg-neutral-800 flex-shrink-0"
                  />
                  
                  <div className="flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-xs font-bold uppercase tracking-widest text-[#C5A059]">
                            {item.product.brand}
                          </span>
                          <h3 className="text-base font-serif font-bold text-neutral-900 dark:text-neutral-100 mt-0.5">
                            {item.product.name}
                          </h3>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-neutral-400 hover:text-rose-600 p-1.5 transition-colors cursor-pointer"
                          title="Remove item"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="flex flex-wrap gap-4 text-xs text-neutral-600 dark:text-neutral-400 mt-2">
                        <p>Shade: <span className="font-semibold text-neutral-900 dark:text-neutral-200">{item.selectedColor.name}</span></p>
                        <p>Size: <span className="font-semibold text-neutral-900 dark:text-neutral-200">{item.selectedSize}</span></p>
                        <p>SKU: <span className="font-mono text-neutral-500 dark:text-neutral-400">{item.product.sku}</span></p>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-neutral-100 dark:border-neutral-800">
                      <div className="inline-flex items-center bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl p-1">
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="p-1.5 text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white cursor-pointer"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center text-xs font-bold text-neutral-900 dark:text-neutral-100 font-mono">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="p-1.5 text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-base font-bold text-neutral-900 dark:text-neutral-100 font-mono">
                          {formatPrice(item.product.price * item.quantity)}
                        </p>
                        <p className="text-[10px] text-neutral-400 font-normal">
                          {formatPrice(item.product.price)} each
                        </p>
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>

            {/* Gift Wrapping Option Card */}
            <div className="p-6 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center flex-shrink-0">
                  <Gift className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-neutral-100">
                    Complimentary Atelier Luxury Gift Trunk Packaging
                  </h4>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    Includes hand-embossed gold foil card and signature scented tissue paper.
                  </p>
                </div>
              </div>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={(e) => {
                    setGiftWrap(e.target.checked);
                    if (e.target.checked) showToast('Gift Trunk Packaging Added', '+$25 luxury packaging included.', 'gold');
                  }}
                  className="rounded accent-[#171717] dark:accent-[#C5A059] w-5 h-5 cursor-pointer"
                />
                <span className="text-xs font-bold text-neutral-900 dark:text-neutral-100">Add (+$25)</span>
              </label>
            </div>

          </div>

          {/* Right: Order Summary Card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-8 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-xl space-y-6 sticky top-24">
              <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100 pb-4 border-b border-neutral-200 dark:border-neutral-800">
                Order Summary
              </h2>

              {/* Coupon Redemption */}
              <form onSubmit={handleApply} className="flex gap-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Voucher or Invitation Code"
                  className="flex-1 px-3 py-2.5 text-xs bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none uppercase font-semibold text-neutral-900 dark:text-neutral-100 focus:border-[#C5A059]"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-black dark:hover:bg-white cursor-pointer"
                >
                  Redeem
                </button>
              </form>

              {appliedCoupon && (
                <div className="flex justify-between text-xs text-emerald-700 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/60 p-3 rounded-xl border border-emerald-200 dark:border-emerald-800">
                  <span>Voucher Applied ({appliedCoupon}):</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}

              {/* Shipping Estimate */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200 mb-2">
                  Country Destination:
                </label>
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="w-full p-2.5 text-xs bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none"
                >
                  <option value="United States">United States (DHL Express DDP)</option>
                  <option value="United Kingdom">United Kingdom (DHL Express DDP)</option>
                  <option value="France">France (DHL Express DDP)</option>
                  <option value="Japan">Japan (DHL Express DDP)</option>
                </select>
              </div>

              {/* Financial Breakdown */}
              <div className="space-y-3 text-xs text-neutral-600 dark:text-neutral-400 border-t border-neutral-200 dark:border-neutral-800 pt-4">
                <div className="flex justify-between">
                  <span>Bag Subtotal</span>
                  <span className="font-semibold text-neutral-900 dark:text-neutral-100">{formatPrice(cartSubtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700 dark:text-emerald-400">
                    <span>Privilege Discount</span>
                    <span className="font-semibold">-{formatPrice(discountAmount)}</span>
                  </div>
                )}
                {giftWrap && (
                  <div className="flex justify-between">
                    <span>Gift Packaging</span>
                    <span className="font-semibold text-neutral-900 dark:text-neutral-100">+$25</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Estimated Sales Tax</span>
                  <span className="font-semibold text-neutral-900 dark:text-neutral-100">{formatPrice(estimatedTax)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Global Express Shipping</span>
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">COMPLIMENTARY</span>
                </div>

                <div className="flex justify-between text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                  <span>Final Total</span>
                  <span>{formatPrice(grandTotal)}</span>
                </div>
              </div>

              <button
                onClick={() => navigateTo('checkout')}
                className="w-full py-4 bg-neutral-900 hover:bg-black text-white dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-white font-bold text-xs uppercase tracking-[0.2em] rounded-xl shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                Proceed To Secure Checkout <ArrowRight className="w-4 h-4 text-[#C5A059]" />
              </button>

              <div className="pt-2 text-[11px] text-neutral-400 dark:text-neutral-500 text-center space-y-1">
                <p className="flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" /> Encrypted 256-Bit Financial Checkout
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* You May Also Like Section */}
        <div className="mt-20 pt-12 border-t border-neutral-200 dark:border-neutral-800">
          <h2 className="text-2xl font-serif font-bold text-neutral-900 dark:text-neutral-100 mb-6">
            Patron Recommendations
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
