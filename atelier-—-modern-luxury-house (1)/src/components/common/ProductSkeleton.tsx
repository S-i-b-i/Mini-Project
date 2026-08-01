import React from 'react';

export const ProductSkeleton: React.FC = () => {
  return (
    <div className="animate-pulse bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200/80 dark:border-neutral-800 p-3 space-y-3">
      <div className="aspect-[3/4] w-full bg-neutral-200 dark:bg-neutral-800 rounded-lg" />
      <div className="h-3 bg-neutral-200 dark:bg-neutral-800 rounded w-1/3" />
      <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded w-3/4" />
      <div className="flex gap-2">
        <div className="h-4 w-4 rounded-full bg-neutral-200 dark:bg-neutral-800" />
        <div className="h-4 w-4 rounded-full bg-neutral-200 dark:bg-neutral-800" />
        <div className="h-4 w-4 rounded-full bg-neutral-200 dark:bg-neutral-800" />
      </div>
      <div className="h-5 bg-neutral-200 dark:bg-neutral-800 rounded w-1/2 pt-2" />
    </div>
  );
};
