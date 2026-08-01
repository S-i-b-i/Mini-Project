import { Variants } from 'motion/react';

// Transition spring physics presets
export const springs = {
  gentle: { type: 'spring', stiffness: 260, damping: 20 },
  snappy: { type: 'spring', stiffness: 400, damping: 30 },
  bouncy: { type: 'spring', stiffness: 500, damping: 15 },
  smooth: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
} as const;

// Fade in animations
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

// Fade in up (standard page and element entry)
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: springs.smooth 
  },
  exit: { 
    opacity: 0, 
    y: -10, 
    transition: { duration: 0.2 } 
  },
};

// Scale in for modal / popovers
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    transition: springs.snappy 
  },
  exit: { 
    opacity: 0, 
    scale: 0.95, 
    transition: { duration: 0.15 } 
  },
};

// Slide in drawer from right
export const slideInRight: Variants = {
  hidden: { x: '100%' },
  visible: { 
    x: 0, 
    transition: springs.snappy 
  },
  exit: { 
    x: '100%', 
    transition: { duration: 0.25, ease: [0.32, 0.72, 0, 1] } 
  },
};

// Slide in drawer from left
export const slideInLeft: Variants = {
  hidden: { x: '-100%' },
  visible: { 
    x: 0, 
    transition: springs.snappy 
  },
  exit: { 
    x: '-100%', 
    transition: { duration: 0.25 } 
  },
};

// Container stagger children variants
export const staggerContainer = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});
