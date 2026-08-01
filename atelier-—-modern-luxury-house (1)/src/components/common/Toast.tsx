import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Info, Sparkles, X } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const Toast: React.FC = () => {
  const { toastNotice } = useShop();

  return (
    <AnimatePresence>
      {toastNotice && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-[#171717] text-white p-4 rounded-xl shadow-2xl border border-neutral-800 backdrop-blur-xl flex items-start gap-3.5"
        >
          <div className="mt-0.5 text-[#C5A059] flex-shrink-0">
            {toastNotice.type === 'gold' ? (
              <Sparkles className="w-5 h-5 animate-pulse" />
            ) : toastNotice.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            ) : (
              <Info className="w-5 h-5 text-sky-400" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#C5A059] mb-0.5">
              ATELIER Privilege
            </p>
            <p className="text-sm font-medium text-neutral-100 truncate">
              {toastNotice.title}
            </p>
            {toastNotice.subtitle && (
              <p className="text-xs text-neutral-400 mt-0.5 line-clamp-2">
                {toastNotice.subtitle}
              </p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
