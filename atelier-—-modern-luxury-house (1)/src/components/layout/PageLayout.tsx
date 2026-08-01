import React from 'react';
import { motion } from 'motion/react';
import { fadeInUp } from '../../lib/animations';
import { cn } from '../../lib/utils';

export interface PageLayoutProps {
  title?: string;
  subtitle?: string;
  badge?: string;
  breadcrumbs?: { label: string; href?: string; onClick?: () => void }[];
  children: React.ReactNode;
  sidebar?: React.ReactNode;
  fullWidth?: boolean;
  className?: string;
}

export const PageLayout: React.FC<PageLayoutProps> = ({
  title,
  subtitle,
  badge,
  breadcrumbs,
  children,
  sidebar,
  fullWidth = false,
  className,
}) => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={fadeInUp}
      className={cn('w-full py-8 md:py-12', className)}
    >
      <div className={cn('mx-auto px-4 md:px-8', fullWidth ? 'max-w-full' : 'max-w-7xl')}>
        {/* Breadcrumb Header Navigation */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="mb-6 flex items-center space-x-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={crumb.label}>
                {idx > 0 && <span className="text-neutral-300 dark:text-neutral-700">/</span>}
                {crumb.onClick ? (
                  <button
                    onClick={crumb.onClick}
                    className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors cursor-pointer"
                  >
                    {crumb.label}
                  </button>
                ) : (
                  <span className={idx === breadcrumbs.length - 1 ? 'font-semibold text-neutral-900 dark:text-neutral-100' : ''}>
                    {crumb.label}
                  </span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        {/* Page Title & Subtitle */}
        {(title || subtitle || badge) && (
          <div className="mb-8 border-b border-neutral-200/60 pb-6 dark:border-neutral-800/80">
            {badge && (
              <span className="mb-2 inline-block text-[10px] font-bold uppercase tracking-widest text-[#C5A059]">
                {badge}
              </span>
            )}
            {title && (
              <h1 className="font-serif text-3xl md:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-5">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="mt-2 text-base text-neutral-600 dark:text-neutral-400 max-w-3xl">
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* Content with optional Sidebar */}
        {sidebar ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <aside className="lg:col-span-3 space-y-6">{sidebar}</aside>
            <main className="lg:col-span-9">{children}</main>
          </div>
        ) : (
          <main>{children}</main>
        )}
      </div>
    </motion.div>
  );
};
