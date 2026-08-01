import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Globe, ChevronDown, X } from 'lucide-react';
import { useShop, CURRENCIES } from '../../context/ShopContext';

const ANNOUNCEMENTS = [
  "Complimentary Worldwide White-Glove Express Shipping On All Orders Over $500",
  "The Tokyo Autumn Atelier Collection Is Now Live — Explore The Campaign",
  "Privilege Members Enjoy 24-Hour Exclusive Access To Private Haute Drops"
];

export const AnnouncementBar: React.FC = () => {
  const { currency, setCurrency } = useShop();
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const [currencyDropdown, setCurrencyDropdown] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  if (!visible) return null;

  return (
    <div className="bg-[#171717] text-neutral-200 text-xs py-2 px-4 border-b border-neutral-800 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Left Badge */}
        <div className="hidden lg:flex items-center gap-2 text-[#C5A059] font-medium tracking-widest uppercase text-[10px]">
          <Sparkles className="w-3.5 h-3.5" /> ATELIER CONCIERGE
        </div>

        {/* Center Ticker Message */}
        <div className="flex-1 text-center overflow-hidden h-4 relative">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="text-neutral-300 font-medium tracking-wide truncate text-[11px] sm:text-xs"
            >
              {ANNOUNCEMENTS[index]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Right Options */}
        <div className="flex items-center gap-4 flex-shrink-0 text-[11px]">
          {/* Currency Selector */}
          <div className="relative">
            <button
              onClick={() => setCurrencyDropdown(!currencyDropdown)}
              className="flex items-center gap-1 text-neutral-300 hover:text-white transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-[#C5A059]" />
              <span className="font-semibold">{currency}</span>
              <ChevronDown className="w-3 h-3" />
            </button>

            {currencyDropdown && (
              <div className="absolute right-0 top-full mt-1.5 w-48 max-h-60 overflow-y-auto bg-[#1F1F1F] border border-neutral-800 rounded-lg shadow-xl py-1 z-50">
                {(Object.keys(CURRENCIES) as any[]).map((c) => {
                  const details = CURRENCIES[c as any];
                  return (
                    <button
                      key={c}
                      onClick={() => {
                        setCurrency(c as any);
                        setCurrencyDropdown(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-[11px] hover:bg-neutral-800 transition-colors flex items-center justify-between gap-2 ${
                        currency === c ? 'text-[#C5A059] font-bold bg-neutral-900/60' : 'text-neutral-300'
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <span className="text-sm">{details.flag}</span>
                        <span className="font-semibold">{c}</span>
                        <span className="text-neutral-500 font-normal">({details.symbol.trim()})</span>
                      </span>
                      <span className="text-[9px] text-neutral-400 truncate max-w-[80px]">
                        {details.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            onClick={() => setVisible(false)}
            className="text-neutral-500 hover:text-neutral-300 transition-colors"
            title="Dismiss Announcement"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
