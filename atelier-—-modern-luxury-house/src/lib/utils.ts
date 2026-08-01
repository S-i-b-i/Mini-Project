import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { CurrencyCode } from '../types';

/**
 * Combines class names with tailwind-merge to prevent conflicting utility classes.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format currency with specified locale and currency symbol
 */
export function formatCurrency(
  amount: number,
  currency: CurrencyCode = 'USD',
  locale = 'en-US'
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: (currency === 'JPY' || currency === 'KRW') ? 0 : 2,
  }).format(amount);
}

/**
 * Delay utility for async simulation
 */
export const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));
