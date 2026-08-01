import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { cn } from '../../lib/utils';
import { slideInRight, slideInLeft, fadeIn } from '../../lib/animations';

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  position?: 'left' | 'right';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export const Drawer: React.FC<DrawerProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  position = 'right',
  size = 'md',
  children,
  footer,
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const sizeClasses = {
    sm: 'max-w-xs',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
  };

  const drawerVariant = position === 'right' ? slideInRight : slideInLeft;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            className="fixed inset-0 bg-neutral-950/60 backdrop-blur-xs transition-opacity"
          />

          {/* Drawer Wrapper */}
          <div
            className={cn(
              'fixed inset-y-0 flex max-w-full',
              position === 'right' ? 'right-0 pl-10' : 'left-0 pr-10'
            )}
          >
            <motion.div
              variants={drawerVariant}
              initial="hidden"
              animate="visible"
              exit="exit"
              className={cn(
                'flex w-screen flex-col bg-white shadow-2xl dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800',
                position === 'right' ? 'border-l' : 'border-r',
                sizeClasses[size]
              )}
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-neutral-100 p-6 dark:border-neutral-800/80">
                <div>
                  {title && (
                    <h2 className="font-serif text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                      {title}
                    </h2>
                  )}
                  {subtitle && (
                    <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
                      {subtitle}
                    </p>
                  )}
                </div>
                <button
                  onClick={onClose}
                  className="rounded-full p-2 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-neutral-800 dark:hover:text-neutral-200 transition-colors cursor-pointer"
                  aria-label="Close panel"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-6">{children}</div>

              {/* Drawer Footer */}
              {footer && (
                <div className="border-t border-neutral-100 p-6 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/50">
                  {footer}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
