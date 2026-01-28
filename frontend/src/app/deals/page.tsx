// src/app/deals/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { DealCard, LoadingSpinner, SkeletonCard } from '@/components';
import { api, parseResponse } from '@/lib/api';
import { getToken } from '@/lib/auth';
import { useAuth } from '@/hooks/useAuth';

interface Deal {
  _id: string;
  title: string;
  description: string;
  category: string;
  partner: { name: string; logo?: string };
  discount: number;
  value: string;
  accessLevel: 'public' | 'verified-only';
}

export default function DealsPage() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);
  const [claimedDealIds, setClaimedDealIds] = useState<Set<string>>(new Set());
  const [filter, setFilter] = useState<'all' | 'public' | 'verified-only'>('all');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const loadDeals = async () => {
      try {
        const filters: any = { isActive: 'true' };
        if (filter !== 'all') filters.accessLevel = filter;
        if (search) filters.search = search;
        if (category) filters.category = category;

        const response = await api.getDeals(filters);
        const data = await parseResponse(response);
        setDeals(data.deals);

        // Load claimed deals if authenticated
        if (getToken()) {
          const claimsResponse = await api.getUserClaims(getToken()!);
          const claimsData = await parseResponse(claimsResponse);
          const claimedIds = new Set<string>(claimsData.claims.map((c: any) => c.dealId._id));
          setClaimedDealIds(claimedIds);
        }
      } catch (error) {
        console.error('Failed to load deals:', error);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(loadDeals, 300); // Debounce
    return () => clearTimeout(timer);
  }, [filter, search, category]);

  const handleClaimDeal = async (dealId: string) => {
    const token = getToken();
    if (!token) {
      router.push('/login');
      return;
    }

    try {
      await parseResponse(await api.claimDeal(dealId, token));
      setClaimedDealIds(new Set([...claimedDealIds, dealId]));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to claim deal';
      alert(message);
    }
  };

  return (
    <main className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8 bg-dark">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Available Deals
          </h1>
          <p className="text-gray-400">
            {deals.length} deals available for you
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
        >
          <input
            type="text"
            placeholder="Search deals..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-primary outline-none transition"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-primary outline-none transition"
          >
            <option value="">All Categories</option>
            <option value="cloud-services">Cloud Services</option>
            <option value="marketing">Marketing</option>
            <option value="analytics">Analytics</option>
            <option value="productivity">Productivity</option>
          </select>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-primary outline-none transition"
          >
            <option value="all">All Deals</option>
            <option value="public">Public Deals</option>
            <option value="verified-only">Verified Only</option>
          </select>

          {user && !user.isVerified && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              className="px-4 py-2 bg-secondary/20 text-secondary rounded-lg border border-secondary/30 text-sm font-semibold"
            >
              Complete Verification
            </motion.button>
          )}
        </motion.div>

        {/* Deals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array(6).fill(0).map((_, i) => <SkeletonCard key={i} />)
            : deals.map((deal) => (
                <motion.div
                  key={deal._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <DealCard
                    deal={deal}
                    isVerified={user?.isVerified}
                    onClaim={handleClaimDeal}
                    isClaimed={claimedDealIds.has(deal._id)}
                  />
                </motion.div>
              ))}
        </div>

        {!loading && deals.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-gray-400 text-lg">No deals found. Try adjusting your filters.</p>
          </motion.div>
        )}
      </div>
    </main>
  );
}
