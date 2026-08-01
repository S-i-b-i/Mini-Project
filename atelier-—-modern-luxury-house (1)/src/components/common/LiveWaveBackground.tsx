import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface LiveWaveBackgroundProps {
  activeView?: string;
}

export const LiveWaveBackground: React.FC<LiveWaveBackgroundProps> = ({ activeView = 'landing' }) => {
  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none overflow-hidden z-0 select-none opacity-40 dark:opacity-20 transition-opacity duration-1000">
      {/* Wave 1: Gentle Upper Warm Ambient Wave */}
      <motion.div
        className="absolute top-[-10%] left-[-10%] w-[120%] h-[60%] rounded-[40%] bg-gradient-to-br from-[#C5A059]/4 via-transparent to-transparent blur-[80px]"
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 20, 0],
          scale: [1, 1.05, 0.95, 1],
          rotate: [0, 10, -10, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Wave 2: Center Golden Fluid Wave */}
      <motion.div
        className="absolute top-[20%] right-[-15%] w-[80%] h-[70%] rounded-[50%] bg-gradient-to-bl from-amber-500/3 via-transparent to-[#C5A059]/2 blur-[100px]"
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 40, -30, 0],
          scale: [1, 0.95, 1.08, 1],
          rotate: [0, -15, 15, 0],
        }}
        transition={{
          duration: 32,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Wave 3: Lower Ambient Breathing Wave */}
      <motion.div
        className="absolute bottom-[-20%] left-[10%] w-[90%] h-[60%] rounded-[45%] bg-gradient-to-tr from-[#C5A059]/3 via-transparent to-amber-500/2 blur-[90px]"
        animate={{
          x: [0, 30, -30, 0],
          y: [0, -20, 40, 0],
          scale: [1, 1.06, 0.94, 1],
          rotate: [0, 8, -8, 0],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Interactive Morphing SVG Line Waves at the bottom */}
      <div className="absolute inset-x-0 bottom-0 h-[400px] opacity-[0.18] dark:opacity-[0.12] overflow-hidden">
        <svg
          viewBox="0 0 1440 400"
          className="absolute bottom-0 w-full h-full min-w-[1440px]"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Wave Path 1 */}
          <motion.path
            d="M0,160 C320,300 480,100 800,240 C1120,380 1280,180 1440,280 L1440,400 L0,400 Z"
            fill="url(#wave-gradient-1)"
            animate={{
              d: [
                "M0,160 C320,300 480,100 800,240 C1120,380 1280,180 1440,280 L1440,400 L0,400 Z",
                "M0,180 C360,240 520,160 840,200 C1160,240 1320,220 1440,260 L1440,400 L0,400 Z",
                "M0,140 C280,320 440,80 760,260 C1080,440 1240,140 1440,300 L1440,400 L0,400 Z",
                "M0,160 C320,300 480,100 800,240 C1120,380 1280,180 1440,280 L1440,400 L0,400 Z",
              ]
            }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Wave Path 2 */}
          <motion.path
            d="M0,220 C240,120 480,320 720,220 C960,120 1200,320 1440,220 L1440,400 L0,400 Z"
            fill="url(#wave-gradient-2)"
            animate={{
              d: [
                "M0,220 C240,120 480,320 720,220 C960,120 1200,320 1440,220 L1440,400 L0,400 Z",
                "M0,200 C280,180 520,260 760,240 C1000,220 1240,260 1440,200 L1440,400 L0,400 Z",
                "M0,240 C200,80 440,360 680,200 C920,40 1160,360 1440,240 L1440,400 L0,400 Z",
                "M0,220 C240,120 480,320 720,220 C960,120 1200,320 1440,220 L1440,400 L0,400 Z",
              ]
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <defs>
            <linearGradient id="wave-gradient-1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(197, 160, 89, 0.08)" />
              <stop offset="50%" stopColor="rgba(245, 158, 11, 0.03)" />
              <stop offset="100%" stopColor="rgba(197, 160, 89, 0.01)" />
            </linearGradient>
            <linearGradient id="wave-gradient-2" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(245, 158, 11, 0.05)" />
              <stop offset="55%" stopColor="rgba(197, 160, 89, 0.04)" />
              <stop offset="100%" stopColor="rgba(245, 158, 11, 0.0)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Subtle organic light particle dust floaters */}
      <div className="absolute inset-0 overflow-hidden opacity-50">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-[#C5A059]/20 blur-[1px]"
            style={{
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100 - Math.random() * 50, 0],
              x: [0, Math.random() * 50 - 25, 0],
              opacity: [0.1, 0.8, 0.1],
            }}
            transition={{
              duration: 15 + Math.random() * 15,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* PAGE-SPECIFIC HIGH-END BACKGROUND AMBIENCE */}
      <AnimatePresence mode="wait">
        {/* 1. Shop Page: Fine Vertical Facade lines (representing luxury boutique pillars) */}
        {activeView === 'shop' && (
          <motion.div
            key="shop-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 z-0 flex justify-between px-8 md:px-20 pointer-events-none opacity-[0.06] dark:opacity-[0.03]"
          >
            <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-[#C5A059] to-transparent" />
            <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-[#C5A059] to-transparent hidden sm:block" />
            <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-[#C5A059] to-transparent hidden md:block" />
            <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-[#C5A059] to-transparent" />
          </motion.div>
        )}

        {/* 2. Product Detail Page: Elegant Museum Spotlight Highlight Circular Gradient */}
        {activeView === 'product-detail' && (
          <motion.div
            key="pdp-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
          >
            <motion.div
              className="absolute top-[25%] left-[50%] -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-r from-[#C5A059]/8 to-amber-500/2 dark:from-[#C5A059]/4 dark:to-transparent blur-[110px]"
              animate={{
                scale: [1, 1.12, 0.94, 1],
                opacity: [0.6, 0.8, 0.5, 0.6],
              }}
              transition={{
                duration: 14,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>
        )}

        {/* 3. Cart Page: Luxury Satin-weave Fine Diagonal Lines grid */}
        {activeView === 'cart' && (
          <motion.div
            key="cart-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 z-0 pointer-events-none opacity-[0.07] dark:opacity-[0.03] overflow-hidden"
          >
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="satinGrid" width="48" height="48" patternUnits="userSpaceOnUse">
                  <path d="M 0 48 L 48 0 M 0 0 L 48 48" fill="none" stroke="#C5A059" strokeWidth="0.5" strokeDasharray="2 6" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#satinGrid)" />
            </svg>
          </motion.div>
        )}

        {/* 4. Checkout Page: Safe Security luxury concentric arches */}
        {activeView === 'checkout' && (
          <motion.div
            key="checkout-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 z-0 pointer-events-none opacity-[0.08] dark:opacity-[0.04] overflow-hidden"
          >
            <svg className="absolute -bottom-16 -left-16 w-[400px] h-[400px]" viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="90" fill="none" stroke="#C5A059" strokeWidth="0.5" strokeDasharray="4 8" />
              <circle cx="100" cy="100" r="70" fill="none" stroke="#C5A059" strokeWidth="0.5" />
              <circle cx="100" cy="100" r="50" fill="none" stroke="#C5A059" strokeWidth="0.5" strokeDasharray="2 2" />
              <circle cx="100" cy="100" r="30" fill="none" stroke="#C5A059" strokeWidth="0.5" />
            </svg>
            <svg className="absolute -top-16 -right-16 w-[400px] h-[400px]" viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="90" fill="none" stroke="#C5A059" strokeWidth="0.5" strokeDasharray="4 8" />
              <circle cx="100" cy="100" r="70" fill="none" stroke="#C5A059" strokeWidth="0.5" />
              <circle cx="100" cy="100" r="50" fill="none" stroke="#C5A059" strokeWidth="0.5" strokeDasharray="2 2" />
              <circle cx="100" cy="100" r="30" fill="none" stroke="#C5A059" strokeWidth="0.5" />
            </svg>
          </motion.div>
        )}

        {/* 5. User Account Dashboard & Admin Dashboard: Tailor grid with micro ticks & coordinates */}
        {(activeView === 'dashboard' || activeView === 'admin') && (
          <motion.div
            key="dashboard-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 z-0 pointer-events-none opacity-[0.05] dark:opacity-[0.02] overflow-hidden"
          >
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="tailorGrid" width="64" height="64" patternUnits="userSpaceOnUse">
                  <rect width="64" height="64" fill="none" />
                  <path d="M 64 0 L 0 0 0 64" fill="none" stroke="#C5A059" strokeWidth="0.5" />
                  <circle cx="0" cy="0" r="1.5" fill="#C5A059" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#tailorGrid)" />
            </svg>
          </motion.div>
        )}

        {/* 6. Wishlist Page: Romantic Champagne Rose Warmth Halo */}
        {activeView === 'wishlist' && (
          <motion.div
            key="wishlist-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
          >
            <motion.div
              className="absolute top-1/3 right-10 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-rose-400/5 via-amber-500/2 to-transparent blur-[110px]"
              animate={{
                scale: [1, 1.14, 0.96, 1],
                x: [0, -35, 25, 0],
              }}
              transition={{
                duration: 16,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>
        )}

        {/* 7. Support & Auth Pages: Slow ambient fog layers */}
        {(activeView === 'support' || activeView === 'auth') && (
          <motion.div
            key="support-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
          >
            <motion.div
              className="absolute bottom-[10%] right-[-10%] w-[550px] h-[550px] rounded-full bg-gradient-to-tr from-[#C5A059]/4 to-transparent blur-[120px]"
              animate={{
                y: [0, -35, 20, 0],
              }}
              transition={{
                duration: 17,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
