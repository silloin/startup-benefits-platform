// src/app/deals/[id]/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { LoadingSpinner } from '@/components';
import { api, parseResponse } from '@/lib/api';
import { getToken } from '@/lib/auth';
import { useAuth } from '@/hooks/useAuth';

interface Deal {
  _id: string;
  title: string;
  description: string;
  category: string;
  partner: {
    name: string;
    logo?: string;
    website?: string;
  };
  discount: number;
  value: string;
  accessLevel: 'public' | 'verified-only';
  eligibilityRequirements: string;
  terms: string;
  claimUrl: string;
  totalClaims: number;
}

export default function DealDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [deal, setDeal] = useState<Deal | null>(null);
  const [loading, setLoading] = useState(true);
  const [claiming, setClaiming] = useState(false);
  const [isClaimed, setIsClaimed] = useState(false);

  const { user } = useAuth();

  useEffect(() => {
    const loadDeal = async () => {
      try {
        const response = await api.getDealById(id);
        const data = await parseResponse(response);
        setDeal(data);

        // Check if already claimed
        const token = getToken();
        if (token) {
          const claimsResponse = await api.getUserClaims(token);
          const claimsData = await parseResponse(claimsResponse);
          setIsClaimed(claimsData.claims.some((c: any) => c.dealId._id === id));
        }
      } catch (error) {
        console.error('Failed to load deal:', error);
      } finally {
        setLoading(false);
      }
    };

    loadDeal();
  }, [id]);

  const handleClaim = async () => {
    const token = getToken();
    if (!token) {
      router.push('/login');
      return;
    }

    setClaiming(true);
    try {
      await parseResponse(await api.claimDeal(id, token));
      setIsClaimed(true);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to claim deal';
      alert(message);
    } finally {
      setClaiming(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  if (!deal) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <p className="text-gray-400">Deal not found</p>
      </div>
    );
  }

  const isLocked = deal.accessLevel === 'verified-only' && (!user || !user.isVerified);

  return (
    <main className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8 bg-dark">
      <div className="max-w-4xl mx-auto">
        <motion.button
          onClick={() => router.back()}
          className="mb-8 text-primary hover:text-blue-400 flex items-center gap-2"
        >
          ← Back to deals
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            {/* Category */}
            <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs font-semibold">
              {deal.category.replace('-', ' ')}
            </span>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-4">
              {deal.title}
            </h1>

            {/* Partner info */}
            <div className="flex items-center gap-4 mb-8 pb-8 border-b border-gray-700">
              <div>
                <p className="text-gray-400 text-sm">Partner</p>
                <p className="text-white font-semibold">{deal.partner.name}</p>
              </div>
              {deal.partner.website && (
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  href={deal.partner.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto px-4 py-2 text-primary border border-primary rounded-lg hover:bg-primary/10"
                >
                  Visit Website
                </motion.a>
              )}
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">About this deal</h2>
              <p className="text-gray-300 leading-relaxed">{deal.description}</p>
            </div>

            {/* Requirements */}
            {deal.eligibilityRequirements && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-4">Eligibility Requirements</h2>
                <p className="text-gray-300 leading-relaxed">{deal.eligibilityRequirements}</p>
              </div>
            )}

            {/* Terms */}
            {deal.terms && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-4">Terms & Conditions</h2>
                <p className="text-gray-300 leading-relaxed">{deal.terms}</p>
              </div>
            )}

            {/* Stats */}
            <div className="flex gap-8 text-center">
              <div>
                <p className="text-3xl font-bold text-secondary">{deal.discount}%</p>
                <p className="text-gray-400">Discount</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">{deal.totalClaims}</p>
                <p className="text-gray-400">Claims</p>
              </div>
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="sticky top-20 p-6 rounded-lg bg-gray-900 border border-gray-700">
              {/* Lock warning */}
              {isLocked && (
                <div className="mb-6 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                  <p className="text-yellow-400 font-semibold">🔒 Verified Account Required</p>
                  <p className="text-yellow-400/70 text-sm mt-2">Complete your profile verification to claim this deal</p>
                </div>
              )}

              {/* Value highlight */}
              <div className="mb-6 p-4 bg-secondary/10 rounded-lg border border-secondary/20">
                <p className="text-secondary font-bold text-lg">{deal.value}</p>
                <p className="text-gray-400 text-sm">Estimated value</p>
              </div>

              {/* Claim button */}
              {isClaimed ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="w-full py-3 bg-secondary/20 text-secondary rounded-lg text-center font-semibold mb-4"
                >
                  ✓ Deal Claimed
                </motion.div>
              ) : (
                <motion.button
                  disabled={isLocked || claiming}
                  onClick={handleClaim}
                  whileHover={!isLocked ? { scale: 1.02 } : {}}
                  whileTap={!isLocked ? { scale: 0.98 } : {}}
                  className={`w-full py-3 rounded-lg font-semibold mb-4 transition-all ${
                    isLocked
                      ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                      : 'bg-primary text-white hover:bg-blue-600'
                  }`}
                >
                  {claiming ? 'Claiming...' : isLocked ? 'Unlock First' : 'Claim Deal'}
                </motion.button>
              )}

              {/* External link */}
              {!isLocked && (
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  href={deal.claimUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-3 bg-gray-800 text-white rounded-lg text-center font-semibold hover:bg-gray-700 transition-colors"
                >
                  Go to Deal →
                </motion.a>
              )}

              {/* Info */}
              <div className="mt-6 pt-6 border-t border-gray-700 text-sm text-gray-400">
                <p>✓ Instant claim process</p>
                <p>✓ 30-day claim window</p>
                <p>✓ No hidden costs</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
