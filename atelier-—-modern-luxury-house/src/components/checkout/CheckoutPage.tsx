import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { 
  CheckCircle2, 
  CreditCard, 
  Truck, 
  ShieldCheck, 
  Lock, 
  ArrowRight, 
  Check, 
  Sparkles, 
  ChevronRight,
  Package,
  Download,
  ShoppingBag
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { Order } from '../../types';

export const CheckoutPage: React.FC = () => {
  const { 
    cart, 
    cartSubtotal, 
    discountAmount, 
    formatPrice, 
    clearCart, 
    navigateTo, 
    addOrderToUserHistory,
    user 
  } = useShop();

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Form States
  const [shippingAddress, setShippingAddress] = useState({
    fullName: user?.name || 'Alexander Wright',
    street: '740 Park Avenue, Apt 14B',
    city: 'New York',
    state: 'NY',
    zipCode: '10021',
    country: 'United States',
    phone: '+1 (555) 839-2001'
  });

  const [deliveryMethod, setDeliveryMethod] = useState<'express' | 'concierge'>('express');
  const [paymentType, setPaymentType] = useState<'credit_card' | 'apple_pay' | 'klarna' | 'vip_balance'>('credit_card');
  
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '4242 •••• •••• 4242',
    expiry: '09/29',
    cvv: '888',
    cardName: 'ALEXANDER WRIGHT'
  });

  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  const deliveryFee = deliveryMethod === 'concierge' ? 75 : 0;
  const estimatedTax = cartSubtotal * 0.08;
  const totalAmount = Math.max(0, cartSubtotal - discountAmount + deliveryFee + estimatedTax);

  const triggerConfetti = () => {
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#C5A059', '#171717', '#FAF8F5', '#8B263E']
    });
  };

  const handlePlaceOrder = () => {
    const newOrder: Order = {
      id: `ATL-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      items: cart.map((item) => ({
        productName: item.product.name,
        productImage: item.selectedColor.image || item.product.images[0],
        colorName: item.selectedColor.name,
        size: item.selectedSize,
        price: item.product.price,
        quantity: item.quantity,
        sku: item.product.sku
      })),
      subtotal: cartSubtotal,
      tax: estimatedTax,
      shippingFee: deliveryFee,
      discount: discountAmount,
      total: totalAmount,
      status: 'Processing',
      trackingNumber: `DHL-EX-${Math.floor(1000000 + Math.random() * 9000000)}`,
      carrier: deliveryMethod === 'concierge' ? 'ATELIER Private White-Glove Courier' : 'DHL Express Premier',
      estimatedDelivery: 'August 5, 2026',
      shippingAddress: {
        fullName: shippingAddress.fullName,
        street: shippingAddress.street,
        city: shippingAddress.city,
        state: shippingAddress.state,
        zipCode: shippingAddress.zipCode,
        country: shippingAddress.country
      },
      paymentMethod: {
        type: paymentType,
        lastFour: '4242'
      }
    };

    setCreatedOrder(newOrder);
    addOrderToUserHistory(newOrder);
    clearCart();
    setStep(5);
    triggerConfetti();
  };

  return (
    <div className="bg-[#FAF8F5] dark:bg-neutral-950 min-h-screen py-10 transition-colors">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        
        {/* Step Indicator Header */}
        {step < 5 && (
          <div className="mb-10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl font-serif font-bold text-neutral-900 dark:text-neutral-100">Checkout Concierge</span>
              <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest">
                Step {step} of 4
              </span>
            </div>

            {/* Stepper Bar */}
            <div className="grid grid-cols-4 gap-2">
              {[
                { id: 1, label: '1. Shipping' },
                { id: 2, label: '2. Delivery' },
                { id: 3, label: '3. Payment' },
                { id: 4, label: '4. Review' }
              ].map((st) => (
                <div 
                  key={st.id} 
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    step >= st.id ? 'bg-[#171717] dark:bg-[#C5A059]' : 'bg-neutral-200 dark:bg-neutral-800'
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {/* STEP 5: ORDER CONFIRMATION CELEBRATION */}
        {step === 5 && createdOrder ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-3xl mx-auto bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 p-8 md:p-12 shadow-2xl text-center space-y-6"
          >
            <div className="w-20 h-20 rounded-full bg-[#C5A059]/15 text-[#C5A059] flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A059]">
                Order Confirmed & Commissioned
              </span>
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-neutral-900 dark:text-neutral-100">
                Thank You For Your Patronage, {createdOrder.shippingAddress.fullName.split(' ')[0]}
              </h1>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Order Reference Number: <span className="font-mono font-bold text-neutral-900 dark:text-neutral-100">{createdOrder.id}</span>
              </p>
            </div>

            <div className="p-6 bg-[#FAF8F5] dark:bg-neutral-800/60 rounded-xl border border-neutral-200 dark:border-neutral-700 text-left space-y-4 text-xs">
              <div className="flex justify-between items-center pb-3 border-b border-neutral-200 dark:border-neutral-700">
                <span className="font-bold text-neutral-900 dark:text-neutral-100">Status:</span>
                <span className="px-2.5 py-1 bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-bold rounded-full border border-amber-200 dark:border-amber-800">
                  {createdOrder.status}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-neutral-900 dark:text-neutral-100">Courier Tracking Code:</span>
                <span className="font-mono text-[#C5A059] font-bold">{createdOrder.trackingNumber}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-neutral-900 dark:text-neutral-100">Estimated Hand Delivery:</span>
                <span className="font-semibold text-neutral-900 dark:text-neutral-200">{createdOrder.estimatedDelivery}</span>
              </div>
            </div>

            {/* Item Summary List */}
            <div className="space-y-3 text-left">
              <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400">Commissioned Creations:</h4>
              {createdOrder.items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 p-3 bg-neutral-50 dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700">
                  <img src={item.productImage} alt="" className="w-12 h-14 object-cover rounded-lg" />
                  <div className="flex-1">
                    <p className="text-xs font-bold text-neutral-900 dark:text-neutral-100">{item.productName}</p>
                    <p className="text-[11px] text-neutral-500 dark:text-neutral-400">{item.colorName} • {item.size} • Qty: {item.quantity}</p>
                  </div>
                  <span className="text-xs font-bold text-neutral-900 dark:text-neutral-100 font-mono">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => navigateTo('dashboard')}
                className="flex-1 py-4 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 hover:bg-black dark:hover:bg-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all cursor-pointer shadow-md"
              >
                View Order In Patron Dashboard
              </button>
              <button
                onClick={() => navigateTo('shop')}
                className="py-4 px-6 bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-neutral-100 font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-all cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          </motion.div>
        ) : (
          /* STEP 1 TO 4 CHECKOUT FLOW */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left Steps Form */}
            <div className="lg:col-span-8 bg-white dark:bg-neutral-900 p-8 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-md">
              
              {/* STEP 1: SHIPPING ADDRESS */}
              {step === 1 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100">1. Shipping & Concierge Destination</h2>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-1">Full Legal Name</label>
                      <input
                        type="text"
                        value={shippingAddress.fullName}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, fullName: e.target.value })}
                        className="w-full p-3 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none focus:border-[#C5A059] text-neutral-900 dark:text-neutral-100 font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-1">Phone Number (Courier SMS)</label>
                      <input
                        type="text"
                        value={shippingAddress.phone}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, phone: e.target.value })}
                        className="w-full p-3 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none focus:border-[#C5A059] text-neutral-900 dark:text-neutral-100 font-semibold"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-1">Street Address & Apartment</label>
                      <input
                        type="text"
                        value={shippingAddress.street}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, street: e.target.value })}
                        className="w-full p-3 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none focus:border-[#C5A059] text-neutral-900 dark:text-neutral-100 font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-1">City</label>
                      <input
                        type="text"
                        value={shippingAddress.city}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                        className="w-full p-3 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none focus:border-[#C5A059] text-neutral-900 dark:text-neutral-100 font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-1">State / Region</label>
                      <input
                        type="text"
                        value={shippingAddress.state}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, state: e.target.value })}
                        className="w-full p-3 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none focus:border-[#C5A059] text-neutral-900 dark:text-neutral-100 font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-1">ZIP / Postal Code</label>
                      <input
                        type="text"
                        value={shippingAddress.zipCode}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, zipCode: e.target.value })}
                        className="w-full p-3 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none focus:border-[#C5A059] text-neutral-900 dark:text-neutral-100 font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-1">Country</label>
                      <input
                        type="text"
                        value={shippingAddress.country}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, country: e.target.value })}
                        className="w-full p-3 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none focus:border-[#C5A059] text-neutral-900 dark:text-neutral-100 font-semibold"
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => setStep(2)}
                    className="w-full py-4 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 hover:bg-black dark:hover:bg-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  >
                    Continue To Delivery Options <ArrowRight className="w-4 h-4 text-[#C5A059]" />
                  </button>
                </div>
              )}

              {/* STEP 2: DELIVERY OPTIONS */}
              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100">2. Courier & Hand Delivery Protocol</h2>
                  
                  <div className="space-y-4">
                    <label 
                      onClick={() => setDeliveryMethod('express')}
                      className={`p-5 rounded-2xl border-2 cursor-pointer flex items-center justify-between transition-all ${
                        deliveryMethod === 'express' ? 'border-neutral-900 dark:border-[#C5A059] bg-neutral-50 dark:bg-neutral-800 shadow-sm' : 'border-neutral-200 dark:border-neutral-800'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <Truck className="w-6 h-6 text-[#C5A059]" />
                        <div>
                          <p className="text-sm font-bold text-neutral-900 dark:text-neutral-100">DHL Express Premier Worldwide (2-4 Days)</p>
                          <p className="text-xs text-neutral-500 dark:text-neutral-400">Includes live GPS tracking and signature requirement upon delivery.</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase">COMPLIMENTARY</span>
                    </label>

                    <label 
                      onClick={() => setDeliveryMethod('concierge')}
                      className={`p-5 rounded-2xl border-2 cursor-pointer flex items-center justify-between transition-all ${
                        deliveryMethod === 'concierge' ? 'border-neutral-900 dark:border-[#C5A059] bg-neutral-50 dark:bg-neutral-800 shadow-sm' : 'border-neutral-200 dark:border-neutral-800'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <Sparkles className="w-6 h-6 text-[#C5A059]" />
                        <div>
                          <p className="text-sm font-bold text-neutral-900 dark:text-neutral-100">ATELIER White-Glove Private Courier (Scheduled Time Slot)</p>
                          <p className="text-xs text-neutral-500 dark:text-neutral-400">Delivered in person by a uniformed ATELIER associate with garment fitting box.</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-neutral-900 dark:text-neutral-100">+$75</span>
                    </label>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => setStep(1)}
                      className="py-4 px-6 bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 font-bold text-xs uppercase tracking-widest rounded-xl cursor-pointer hover:bg-neutral-200 dark:hover:bg-neutral-700"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => setStep(3)}
                      className="flex-1 py-4 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 hover:bg-black dark:hover:bg-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                    >
                      Continue To Payment <ArrowRight className="w-4 h-4 text-[#C5A059]" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: PAYMENT METHOD */}
              {step === 3 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100">3. Select Payment Instrument</h2>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { id: 'credit_card', label: 'Credit Card' },
                      { id: 'apple_pay', label: 'Apple Pay' },
                      { id: 'klarna', label: 'Klarna Pay' },
                      { id: 'vip_balance', label: 'VIP Balance' }
                    ].map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setPaymentType(m.id as any)}
                        className={`py-3 px-4 text-xs font-bold rounded-xl border text-center transition-all cursor-pointer ${
                          paymentType === m.id ? 'bg-neutral-900 dark:bg-[#C5A059] text-white dark:text-neutral-950 border-neutral-900 dark:border-[#C5A059] shadow-md' : 'bg-neutral-50 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 border-neutral-300 dark:border-neutral-700'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  {paymentType === 'credit_card' && (
                    <div className="space-y-4 p-5 bg-neutral-50 dark:bg-neutral-800/60 rounded-2xl border border-neutral-200 dark:border-neutral-700 text-xs">
                      <div>
                        <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-1">Card Number</label>
                        <input
                          type="text"
                          value={cardDetails.cardNumber}
                          onChange={(e) => setCardDetails({ ...cardDetails, cardNumber: e.target.value })}
                          className="w-full p-3 bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none font-mono text-neutral-900 dark:text-neutral-100"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-1">Expiry (MM/YY)</label>
                          <input
                            type="text"
                            value={cardDetails.expiry}
                            onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                            className="w-full p-3 bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none font-mono text-neutral-900 dark:text-neutral-100"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-1">Security Code (CVV)</label>
                          <input
                            type="text"
                            value={cardDetails.cvv}
                            onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                            className="w-full p-3 bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl outline-none font-mono text-neutral-900 dark:text-neutral-100"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-4">
                    <button
                      onClick={() => setStep(2)}
                      className="py-4 px-6 bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 font-bold text-xs uppercase tracking-widest rounded-xl cursor-pointer hover:bg-neutral-200 dark:hover:bg-neutral-700"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => setStep(4)}
                      className="flex-1 py-4 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 hover:bg-black dark:hover:bg-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                    >
                      Review Order <ArrowRight className="w-4 h-4 text-[#C5A059]" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4: ORDER REVIEW */}
              {step === 4 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100">4. Final Order Verification</h2>

                  <div className="p-4 bg-[#FAF8F5] dark:bg-neutral-800/60 rounded-xl border border-neutral-200 dark:border-neutral-700 space-y-2 text-xs text-neutral-700 dark:text-neutral-300">
                    <p><strong className="text-neutral-900 dark:text-neutral-100">Shipping To:</strong> {shippingAddress.fullName}, {shippingAddress.street}, {shippingAddress.city}, {shippingAddress.state} {shippingAddress.zipCode}</p>
                    <p><strong className="text-neutral-900 dark:text-neutral-100">Courier:</strong> {deliveryMethod === 'concierge' ? 'ATELIER Private Concierge' : 'DHL Express Premier'}</p>
                    <p><strong className="text-neutral-900 dark:text-neutral-100">Payment Instrument:</strong> {paymentType.toUpperCase()}</p>
                  </div>

                  <button
                    onClick={handlePlaceOrder}
                    className="w-full py-5 bg-[#C5A059] hover:bg-[#d6b068] text-black font-extrabold text-sm uppercase tracking-[0.2em] rounded-xl shadow-xl transition-all cursor-pointer"
                  >
                    Confirm & Authorize Order ({formatPrice(totalAmount)})
                  </button>
                </div>
              )}

            </div>

            {/* Right Summary Sidebar */}
            <div className="lg:col-span-4 bg-white dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-md space-y-4">
              <h3 className="text-sm font-serif font-bold text-neutral-900 dark:text-neutral-100 border-b border-neutral-200 dark:border-neutral-800 pb-3">Order Summary ({cart.length} Items)</h3>
              
              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-3 text-xs">
                    <img src={item.selectedColor.image || item.product.images[0]} alt="" className="w-12 h-14 object-cover rounded-lg bg-neutral-100 dark:bg-neutral-800" />
                    <div className="flex-1">
                      <p className="font-bold text-neutral-900 dark:text-neutral-100 truncate">{item.product.name}</p>
                      <p className="text-neutral-500 dark:text-neutral-400">{item.selectedColor.name} • Qty: {item.quantity}</p>
                      <p className="font-bold text-neutral-900 dark:text-neutral-100 font-mono">{formatPrice(item.product.price * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 text-xs space-y-2 text-neutral-600 dark:text-neutral-400">
                <div className="flex justify-between"><span>Subtotal</span><span className="font-mono text-neutral-900 dark:text-neutral-100">{formatPrice(cartSubtotal)}</span></div>
                <div className="flex justify-between"><span>Taxes</span><span className="font-mono text-neutral-900 dark:text-neutral-100">{formatPrice(estimatedTax)}</span></div>
                <div className="flex justify-between text-base font-bold text-neutral-900 dark:text-neutral-100 pt-2 border-t border-neutral-200 dark:border-neutral-800">
                  <span>Total</span><span className="font-mono">{formatPrice(totalAmount)}</span>
                </div>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
