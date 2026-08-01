import React from 'react';
import { cn } from '../../lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'gold' | 'outline' | 'secondary' | 'success' | 'danger';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = 'default',
  size = 'md',
  children,
  ...props
}) => {
  const base =
    'inline-flex items-center font-semibold tracking-wider uppercase transition-colors rounded-full whitespace-nowrap select-none';

  const variants = {
    default:
      'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900',
    gold:
      'bg-[#C5A059]/15 text-[#8C6D2D] dark:bg-[#D4AF37]/20 dark:text-[#EED279] border border-[#C5A059]/30',
    outline:
      'border border-neutral-300 text-neutral-700 dark:border-neutral-700 dark:text-neutral-300 bg-transparent',
    secondary:
      'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200',
    success:
      'bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800',
    danger:
      'bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/40 dark:text-rose-400 dark:border-rose-800',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-2.5 py-1 text-xs',
  };

  return (
    <span className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </span>
  );
};
