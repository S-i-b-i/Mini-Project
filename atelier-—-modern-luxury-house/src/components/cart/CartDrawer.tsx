import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Trash2, ArrowRight, ShieldCheck, Tag, Plus, Minus, Sparkles } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const CartDrawer: React.FC = () => {
  const { 
    isCartOpen, 
    setCartOpen, 
    cart, 
    removeFromCart, 
    updateCartQuantity, 
    cartSubtotal, 
    discountAmount, 
    appliedCoupon, 
    applyCoupon, 
    formatPrice, 
    navigateTo 
  } = useShop();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  if (!isCartOpen) return null;

  const freeShippingThreshold = 500;
  const freeShippingProgress = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100);
  const amountToFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal);

  const finalTotal = Math.max(0, cartSubtotal - discountAmount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput) return;
    const res = applyCoupon(couponInput);
    if (!res.success) {
      setCouponError(res.message);
    } else {
      setCouponError('');
      setCouponInput('');
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setCartOpen(false)}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Drawer Panel */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-md bg-[#FAF8F5] dark:bg-neutral-950 shadow-2xl z-10 flex flex-col justify-between h-full border-l border-neutral-200 dark:border-neutral-800 transition-colors"
        >
          {/* Top Bar */}
          <div className="p-6 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between bg-white dark:bg-neutral-900">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#C5A059]" />
              <h2 className="text-lg font-serif font-bold text-neutral-900 dark:text-neutral-100">
                Shopping Bag ({cart.reduce((a, b) => a + b.quantity, 0)})
              </h2>
            </div>
            <button
              onClick={() => setCartOpen(false)}
              className="p-2 text-neutral-500 hover:text-black dark:hover:text-white transition-colors rounded-full cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="bg-[#171717] dark:bg-neutral-900 text-white px-6 py-3 border-b border-neutral-800 text-xs">
            {amountToFreeShipping > 0 ? (
              <p className="font-medium">
                Add <span className="text-[#C5A059] font-bold">{formatPrice(amountToFreeShipping)}</span> more for Complimentary Global Express Delivery.
              </p>
            ) : (
              <p className="font-bold text-[#C5A059] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" /> Unlocked Complimentary Global DHL Courier Delivery!
              </p>
            )}
            <div className="w-full bg-neutral-800 h-1.5 rounded-full mt-2 overflow-hidden">
              <div 
                className="bg-[#C5A059] h-full transition-all duration-500" 
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="py-20 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-neutral-200/60 dark:bg-neutral-800 text-neutral-400 flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100">Your Bag Is Empty</h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-xs mx-auto">
                  Explore our newest cashmere outerwear, artisan sneakers, and signature Grasse perfumery.
                </p>
                <button
                  onClick={() => {
                    setCartOpen(false);
                    navigateTo('shop');
                  }}
                  className="py-3 px-6 bg-[#171717] dark:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-bold uppercase tracking-widest rounded-xl cursor-pointer hover:bg-black dark:hover:bg-white"
                >
                  Explore Creations
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div 
                  key={item.id} 
                  className="p-4 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200/80 dark:border-neutral-800 shadow-xs flex gap-4 relative group"
                >
                  <img
                    src={item.selectedColor.image || item.product.images[0]}
                    alt={item.product.name}
                    className="w-20 h-24 object-cover rounded-lg bg-[#F3EFE6] dark:bg-neutral-800 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059]">
                          {item.product.brand}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-neutral-400 hover:text-rose-600 transition-colors p-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <h4 className="text-xs font-bold text-neutral-900 dark:text-neutral-100 truncate">
                        {item.product.name}
                      </h4>
                      <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5">
                        {item.selectedColor.name} • {item.selectedSize}
                      </p>
                    </div>

                    <div className="flex justify-between items-center pt-2">
                      <div className="inline-flex items-center bg-neutral-100 dark:bg-neutral-800 rounded-lg p-0.5 border border-neutral-200 dark:border-neutral-700">
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="p-1 text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold text-neutral-900 dark:text-neutral-100 font-mono">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="p-1 text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-xs font-bold text-neutral-900 dark:text-neutral-100 font-mono">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Bottom Summary Footer */}
          {cart.length > 0 && (
            <div className="p-6 bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800 space-y-4 shadow-xl">
              
              {/* Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Invitation / Voucher Code"
                    className="w-full pl-8 pr-3 py-2 text-xs bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-lg outline-none uppercase font-semibold text-neutral-900 dark:text-neutral-100 focus:border-[#C5A059]"
                  />
                  <Tag className="w-3.5 h-3.5 text-neutral-400 absolute left-2.5 top-2.5" />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-bold uppercase tracking-wider rounded-lg hover:bg-black dark:hover:bg-white cursor-pointer"
                >
                  Apply
                </button>
              </form>
              {couponError && <p className="text-[10px] text-rose-600 font-semibold">{couponError}</p>}
              {appliedCoupon && (
                <div className="flex justify-between text-xs text-emerald-700 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/60 p-2 rounded-lg border border-emerald-200 dark:border-emerald-800">
                  <span>Voucher ({appliedCoupon}):</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-neutral-600 dark:text-neutral-400 border-t border-neutral-100 dark:border-neutral-800 pt-3">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-neutral-900 dark:text-neutral-100">{formatPrice(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Express Courier</span>
                  <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                    {amountToFreeShipping === 0 ? 'COMPLIMENTARY' : formatPrice(45)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold text-neutral-900 dark:text-neutral-100 pt-2 border-t border-neutral-200 dark:border-neutral-800">
                  <span>Estimated Total</span>
                  <span className="font-serif">{formatPrice(finalTotal)}</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="space-y-2 pt-2">
                <button
                  onClick={() => {
                    setCartOpen(false);
                    navigateTo('checkout');
                  }}
                  className="w-full py-4 bg-neutral-900 hover:bg-black text-white dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-white font-bold text-xs uppercase tracking-[0.2em] rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  Proceed To Checkout <ArrowRight className="w-4 h-4 text-[#C5A059]" />
                </button>

                <button
                  onClick={() => {
                    setCartOpen(false);
                    navigateTo('cart');
                  }}
                  className="w-full py-2.5 text-xs font-semibold text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white text-center cursor-pointer"
                >
                  View Detailed Shopping Bag Page
                </button>
              </div>

            </div>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
