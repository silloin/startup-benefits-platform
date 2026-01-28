// src/components/LoadingSpinner.tsx
'use client';

import { motion } from 'framer-motion';

export const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        className="w-12 h-12 border-4 border-primary border-t-secondary rounded-full"
      />
    </div>
  );
};

// Skeleton loader for cards
export const SkeletonCard = () => (
  <div className="rounded-lg bg-gray-800 p-6 h-80 animate-pulse">
    <div className="h-4 bg-gray-700 rounded w-20 mb-4" />
    <div className="h-6 bg-gray-700 rounded w-3/4 mb-4" />
    <div className="space-y-3 mb-4">
      <div className="h-4 bg-gray-700 rounded w-full" />
      <div className="h-4 bg-gray-700 rounded w-5/6" />
    </div>
    <div className="h-10 bg-gray-700 rounded w-full mt-auto" />
  </div>
);
