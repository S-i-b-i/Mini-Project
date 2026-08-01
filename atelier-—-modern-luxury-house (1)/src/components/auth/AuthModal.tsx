import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { AuthPage } from './AuthPage';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, setAuthModalOpen, authMode } = useShop();

  if (!isAuthModalOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay with blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setAuthModalOpen(false)}
          className="absolute inset-0 bg-black/75 backdrop-blur-md"
        />

        {/* Modal Window Wrapper */}
        <div className="relative w-full max-w-lg z-10">
          <button
            onClick={() => setAuthModalOpen(false)}
            className="absolute top-4 right-4 z-20 p-2 text-neutral-400 hover:text-black dark:hover:text-white rounded-full bg-white/40 dark:bg-neutral-800/40 backdrop-blur-md cursor-pointer transition-colors"
            title="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <AuthPage initialMode={authMode} isModal={true} />
        </div>
      </div>
    </AnimatePresence>
  );
};
