import React, { useState } from 'react';
import { 
  X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, 
  Gift, ShieldCheck, Tag, Sparkles, Truck 
} from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onProceedToCheckout: () => void;
  couponDiscount: number;
  onApplyCoupon: (code: string) => boolean;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  couponDiscount,
  onApplyCoupon
}) => {
  const [giftWrap, setGiftWrap] = useState(false);
  const [selectedSamplePerfume, setSelectedSamplePerfume] = useState('Liquid Amber (1.5ml)');
  const [couponCode, setCouponCode] = useState('');
  const [couponMsg, setCouponMsg] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discountAmount = (subtotal * couponDiscount) / 100;
  const freeShippingThreshold = 300;
  const shippingCost = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 25;
  const giftWrapCost = giftWrap ? 15 : 0;
  const grandTotal = subtotal - discountAmount + shippingCost + giftWrapCost;

  const progressPercent = Math.min((subtotal / freeShippingThreshold) * 100, 100);

  const handleApply = () => {
    const success = onApplyCoupon(couponCode);
    if (success) {
      setCouponMsg('20% AURACLUB VIP Coupon Applied!');
    } else {
      setCouponMsg('Invalid code. Try "AURACLUB20"');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-2xl transition-opacity">
      <div className="relative w-full max-w-md h-full bg-neutral-950 border-l border-white/15 shadow-2xl flex flex-col justify-between overflow-hidden">
        
        {/* HEADER */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black/40">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-cyan-400" />
            <h2 className="text-lg font-bold text-white uppercase tracking-wider">
              Shopping Bag ({cartItems.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-full bg-white/5 text-neutral-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* FREE SHIPPING PROGRESS BAR */}
        <div className="px-6 py-3 bg-gradient-to-r from-blue-950/40 to-indigo-950/40 border-b border-white/10 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-neutral-300 flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-cyan-400" />
              {subtotal >= freeShippingThreshold ? (
                <strong className="text-emerald-400">UNLOCKED: Free Express Delivery</strong>
              ) : (
                `Add $${freeShippingThreshold - subtotal} for Free Express Shipping`
              )}
            </span>
            <span className="text-cyan-300 font-bold">{Math.round(progressPercent)}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* CART ITEMS LIST */}
        <div className="flex-1 p-6 space-y-4 overflow-y-auto">
          {cartItems.length > 0 ? (
            cartItems.map((item) => (
              <div key={item.id} className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex gap-4 items-center">
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  referrerPolicy="no-referrer"
                  className="w-16 h-20 object-cover rounded-xl bg-black shrink-0"
                />
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="text-xs font-bold text-white truncate">{item.product.name}</div>
                  <div className="text-[10px] text-neutral-400 font-mono">
                    Size: {item.selectedSize} • Color: {item.selectedColor}
                  </div>
                  <div className="text-xs font-mono font-bold text-cyan-400">
                    ${item.product.price}
                  </div>

                  {/* QUANTITY CONTROLS */}
                  <div className="flex items-center gap-2 pt-1">
                    <div className="flex items-center bg-black/60 border border-white/15 rounded-lg p-0.5">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="p-1 text-neutral-400 hover:text-white"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-mono font-bold text-white">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="p-1 text-neutral-400 hover:text-white"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="p-1.5 text-rose-400 hover:text-rose-300"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="py-20 text-center space-y-3 text-neutral-500">
              <ShoppingBag className="w-12 h-12 mx-auto stroke-[1]" />
              <div className="text-sm font-mono uppercase">Your Bag is Empty</div>
            </div>
          )}

          {/* COMPLIMENTARY EXTRAS */}
          {cartItems.length > 0 && (
            <div className="pt-4 border-t border-white/10 space-y-3">
              {/* GIFT WRAPPING */}
              <label className="flex items-center justify-between p-3 rounded-xl bg-black/40 border border-white/10 cursor-pointer">
                <div className="flex items-center gap-2 text-xs text-neutral-300">
                  <Gift className="w-4 h-4 text-purple-400" />
                  <span>Complimentary Luxury Gift Box (+$15)</span>
                </div>
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                  className="accent-purple-500"
                />
              </label>

              {/* FREE SAMPLE PERFUME SELECTOR */}
              <div className="p-3 rounded-xl bg-black/40 border border-white/10 space-y-1.5 text-xs">
                <div className="font-mono text-cyan-400 font-bold uppercase flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Complimentary Sample Fragrance</span>
                </div>
                <select
                  value={selectedSamplePerfume}
                  onChange={(e) => setSelectedSamplePerfume(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/15 text-xs text-white"
                >
                  <option value="Liquid Amber (1.5ml)" className="bg-neutral-900">Liquid Amber & Cyber Jasmine (1.5ml)</option>
                  <option value="Noir & Santal (1.5ml)" className="bg-neutral-900">Noir & Santal Velvet (1.5ml)</option>
                  <option value="Solar Fig (1.5ml)" className="bg-neutral-900">Aqua & Solar Fig Elixir (1.5ml)</option>
                </select>
              </div>

              {/* COUPON CODE */}
              <div className="space-y-1.5">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Promo code (Try AURACLUB20)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-xs text-white focus:outline-none"
                  />
                  <button
                    onClick={handleApply}
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono text-xs uppercase"
                  >
                    Apply
                  </button>
                </div>
                {couponMsg && (
                  <div className="text-[11px] font-mono text-cyan-400">{couponMsg}</div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* FOOTER TOTAL & CHECKOUT */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-white/10 bg-black/60 space-y-4">
            <div className="space-y-1.5 text-xs font-mono">
              <div className="flex justify-between text-neutral-400">
                <span>Subtotal</span>
                <span>${subtotal}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-cyan-400">
                  <span>VIP Discount (20%)</span>
                  <span>-${discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between text-neutral-400">
                <span>Shipping</span>
                <span>{shippingCost === 0 ? 'FREE' : `$${shippingCost}`}</span>
              </div>
              {giftWrapCost > 0 && (
                <div className="flex justify-between text-neutral-400">
                  <span>Gift Box</span>
                  <span>${giftWrapCost}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-white/10">
                <span>Grand Total</span>
                <span className="text-cyan-400">${grandTotal}</span>
              </div>
            </div>

            <button
              onClick={() => {
                onClose();
                onProceedToCheckout();
              }}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white font-bold text-xs uppercase tracking-wider shadow-xl shadow-cyan-500/25 hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
