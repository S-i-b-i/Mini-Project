import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  X, CheckCircle2, ShieldCheck, CreditCard, 
  Truck, ArrowRight, Lock, Sparkles 
} from 'lucide-react';
import { CartItem, Order } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onOrderComplete: (order: Order) => void;
  totalAmount: number;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  onOrderComplete,
  totalAmount
}) => {
  const [formData, setFormData] = useState({
    fullName: 'Alex Vance',
    email: 'alex.vance@auraclub.fashion',
    street: '742 Fifth Avenue, Suite 1200',
    city: 'New York',
    postalCode: '10019',
    country: 'United States',
    cardNumber: '•••• •••• •••• 4242',
    expDate: '12/28',
    cvv: '888'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const newOrder: Order = {
        id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
        createdAt: new Date().toLocaleDateString(),
        items: [...cartItems],
        totalAmount,
        shippingAddress: {
          fullName: formData.fullName,
          email: formData.email,
          street: formData.street,
          city: formData.city,
          postalCode: formData.postalCode,
          country: formData.country
        },
        status: 'Processing',
        trackingNumber: 'TRK-' + Math.floor(10000000 + Math.random() * 90000000)
      };

      setConfirmedOrder(newOrder);
      onOrderComplete(newOrder);
      setIsSubmitting(false);

      // Trigger Celebration Confetti
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-2xl overflow-y-auto">
      <div className="relative w-full max-w-3xl rounded-3xl bg-neutral-900 border border-white/15 shadow-2xl overflow-hidden my-8">
        
        {/* HEADER */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black/40">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-cyan-400" />
            <h2 className="text-lg font-bold text-white uppercase tracking-wider">
              Express Checkout
            </h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-full bg-white/5 text-neutral-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ORDER SUCCESS SCREEN */}
        {confirmedOrder ? (
          <div className="p-8 text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-cyan-400/20 border border-cyan-400 flex items-center justify-center mx-auto text-cyan-300">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-black text-white uppercase tracking-wider">
                Order Confirmed!
              </h3>
              <p className="text-xs text-neutral-400 max-w-md mx-auto">
                Thank you for shopping with AURACLUB. Your items are being hand-packaged with custom olfactory tissue.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-left max-w-md mx-auto space-y-2 text-xs font-mono">
              <div className="flex justify-between text-neutral-400">
                <span>Order Number:</span>
                <span className="text-white font-bold">{confirmedOrder.id}</span>
              </div>
              <div className="flex justify-between text-neutral-400">
                <span>Tracking Number:</span>
                <span className="text-cyan-400 font-bold">{confirmedOrder.trackingNumber}</span>
              </div>
              <div className="flex justify-between text-neutral-400">
                <span>Est. Delivery:</span>
                <span className="text-emerald-400 font-bold">2 Business Days</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="px-8 py-3.5 rounded-2xl bg-white text-black font-bold text-xs uppercase tracking-wider"
            >
              Continue Exploring AURACLUB
            </button>
          </div>
        ) : (
          /* FORM BODY */
          <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
            
            {/* SHIPPING ADDRESS */}
            <div className="space-y-4">
              <div className="text-xs font-mono uppercase text-cyan-400 tracking-wider">
                1. Shipping Address
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white focus:outline-none"
                />
                <input
                  type="email"
                  placeholder="Email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Street Address"
                  required
                  value={formData.street}
                  onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                  className="sm:col-span-2 px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="City"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Postal Code"
                  required
                  value={formData.postalCode}
                  onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white focus:outline-none"
                />
              </div>
            </div>

            {/* PAYMENT METHOD */}
            <div className="space-y-4">
              <div className="text-xs font-mono uppercase text-cyan-400 tracking-wider">
                2. Secure Payment
              </div>

              <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-3">
                <input
                  type="text"
                  placeholder="Card Number"
                  required
                  value={formData.cardNumber}
                  onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white focus:outline-none font-mono"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="MM/YY"
                    required
                    value={formData.expDate}
                    onChange={(e) => setFormData({ ...formData, expDate: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white focus:outline-none font-mono"
                  />
                  <input
                    type="password"
                    placeholder="CVV"
                    required
                    value={formData.cvv}
                    onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white focus:outline-none font-mono"
                  />
                </div>
              </div>
            </div>

            {/* ORDER SUMMARY TOTAL */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between text-xs font-mono">
              <span className="text-neutral-400 uppercase">Total Amount:</span>
              <span className="text-xl font-bold text-cyan-400">${totalAmount}</span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white font-bold text-xs uppercase tracking-wider shadow-xl shadow-cyan-500/25 hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
            >
              {isSubmitting ? 'Processing Payment...' : `Complete Order • $${totalAmount}`}
            </button>

          </form>
        )}

      </div>
    </div>
  );
};
