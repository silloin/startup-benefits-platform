// src/components/DealCard.tsx
'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface DealCardProps {
  deal: {
    _id: string;
    title: string;
    description: string;
    category: string;
    partner: {
      name: string;
      logo?: string;
    };
    discount: number;
    value: string;
    accessLevel: 'public' | 'verified-only';
  };
  isVerified?: boolean;
  onClaim?: (dealId: string) => void;
  isClaimed?: boolean;
}

export const DealCard = ({ deal, isVerified = false, onClaim, isClaimed = false }: DealCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const isLocked = deal.accessLevel === 'verified-only' && !isVerified;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative h-full"
    >
      <div className={`rounded-lg overflow-hidden h-full border transition-all ${
        isLocked 
          ? 'border-gray-600 bg-gray-900/50 opacity-75' 
          : isHovered
          ? 'border-primary bg-gray-900'
          : 'border-gray-700 bg-gray-800/50'
      }`}>
        {/* Lock overlay for verified-only deals */}
        {isLocked && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-20 backdrop-blur-sm">
            <div className="text-center">
              <div className="text-4xl mb-2">🔒</div>
              <p className="text-white font-semibold">Verified Only</p>
              <p className="text-gray-300 text-sm">Complete your profile to unlock</p>
            </div>
          </div>
        )}

        <div className="p-6 h-full flex flex-col">
          {/* Category badge */}
          <motion.div
            initial={{ opacity: 0.6 }}
            animate={{ opacity: isHovered ? 1 : 0.6 }}
            className="inline-block w-fit mb-3"
          >
            <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs font-semibold">
              {deal.category.replace('-', ' ')}
            </span>
          </motion.div>

          {/* Partner name */}
          <p className="text-gray-400 text-sm mb-2">{deal.partner.name}</p>

          {/* Title */}
          <h3 className="text-xl font-bold text-white mb-3 line-clamp-2">{deal.title}</h3>

          {/* Description */}
          <p className="text-gray-300 text-sm mb-4 flex-grow line-clamp-3">
            {deal.description}
          </p>

          {/* Discount highlight */}
          <motion.div
            animate={{ scale: isHovered ? 1.05 : 1 }}
            className="mb-4 p-3 bg-secondary/10 rounded-lg border border-secondary/20"
          >
            <p className="text-secondary font-bold text-lg">{deal.discount}% OFF</p>
            <p className="text-gray-400 text-xs">{deal.value}</p>
          </motion.div>

          {/* Claim status or button */}
          {isClaimed ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full py-2 bg-secondary/20 text-secondary rounded-lg text-center font-semibold text-sm"
            >
              ✓ Claimed
            </motion.div>
          ) : (
            <motion.button
              disabled={isLocked}
              onClick={() => !isLocked && onClaim?.(deal._id)}
              whileHover={!isLocked ? { scale: 1.02 } : {}}
              whileTap={!isLocked ? { scale: 0.98 } : {}}
              className={`w-full py-2 rounded-lg font-semibold transition-all ${
                isLocked
                  ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                  : 'bg-primary text-white hover:bg-blue-600'
              }`}
            >
              {isLocked ? 'Locked' : 'Claim Deal'}
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
};
