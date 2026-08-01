import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Sun, Moon, Laptop } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

export interface ThemeToggleProps {
  variant?: 'buttons' | 'dropdown' | 'single';
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  variant = 'single',
  className,
}) => {
  const { theme, setTheme, isDarkMode, toggleTheme } = useTheme();

  if (variant === 'single') {
    return (
      <motion.button
        whileTap={{ scale: 0.92 }}
        onClick={toggleTheme}
        className={cn(
          'relative flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200/80 bg-white/80 text-neutral-700 shadow-xs backdrop-blur-md transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900/80 dark:text-neutral-200 dark:hover:bg-neutral-800 cursor-pointer',
          className
        )}
        aria-label="Toggle theme mode"
      >
        <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 text-amber-600" />
        <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 text-amber-400" />
      </motion.button>
    );
  }

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border border-neutral-200 bg-neutral-100/80 p-1 dark:border-neutral-800 dark:bg-neutral-900/80',
        className
      )}
    >
      <button
        onClick={() => setTheme('light')}
        className={cn(
          'flex h-7 px-2.5 items-center gap-1.5 rounded-full text-xs font-medium transition-all cursor-pointer',
          theme === 'light'
            ? 'bg-white text-neutral-900 shadow-xs dark:bg-neutral-800 dark:text-neutral-100'
            : 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100'
        )}
      >
        <Sun className="h-3.5 w-3.5 text-amber-500" />
        <span>Light</span>
      </button>

      <button
        onClick={() => setTheme('dark')}
        className={cn(
          'flex h-7 px-2.5 items-center gap-1.5 rounded-full text-xs font-medium transition-all cursor-pointer',
          theme === 'dark'
            ? 'bg-white text-neutral-900 shadow-xs dark:bg-neutral-800 dark:text-neutral-100'
            : 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100'
        )}
      >
        <Moon className="h-3.5 w-3.5 text-amber-400" />
        <span>Dark</span>
      </button>

      <button
        onClick={() => setTheme('system')}
        className={cn(
          'flex h-7 px-2.5 items-center gap-1.5 rounded-full text-xs font-medium transition-all cursor-pointer',
          theme === 'system'
            ? 'bg-white text-neutral-900 shadow-xs dark:bg-neutral-800 dark:text-neutral-100'
            : 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100'
        )}
      >
        <Laptop className="h-3.5 w-3.5" />
        <span>System</span>
      </button>
    </div>
  );
};
