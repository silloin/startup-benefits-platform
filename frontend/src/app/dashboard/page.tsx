// src/app/dashboard/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { LoadingSpinner, SkeletonCard } from '@/components';
import { api, parseResponse } from '@/lib/api';
import { getToken } from '@/lib/auth';
import { useAuth } from '@/hooks/useAuth';

interface Claim {
  _id: string;
  dealId: {
    _id: string;
    title: string;
    category: string;
    partner: { name: string };
    discount: number;
    value: string;
  };
  status: 'pending' | 'approved' | 'rejected' | 'expired';
  claimedAt: string;
  expiresAt: string;
}

export default function DashboardPage() {
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'approved'>('all');

  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
      return;
    }

    const loadClaims = async () => {
      const token = getToken();
      if (!token) return;

      try {
        const response = await api.getUserClaims(token, activeTab === 'all' ? undefined : activeTab);
        const data = await parseResponse(response);
        setClaims(data.claims);
      } catch (error) {
        console.error('Failed to load claims:', error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      loadClaims();
    }
  }, [user, authLoading, router, activeTab]);

  if (authLoading || !user) {
    return <LoadingSpinner />;
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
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
            Dashboard
          </h1>
          <p className="text-gray-400 text-lg">Welcome back, {user.name}!</p>
        </motion.div>

        {/* Profile section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          {/* Profile Card */}
          <motion.div
            whileHover={{ y: -5 }}
            className="md:col-span-1 rounded-lg bg-gray-900 border border-gray-700 p-6"
          >
            <h2 className="text-xl font-bold text-white mb-4">Profile</h2>
            <div className="space-y-3">
              <div>
                <p className="text-gray-400 text-sm">Name</p>
                <p className="text-white font-semibold">{user.name}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Email</p>
                <p className="text-white font-semibold">{user.email}</p>
              </div>
              {user.companyName && (
                <div>
                  <p className="text-gray-400 text-sm">Company</p>
                  <p className="text-white font-semibold">{user.companyName}</p>
                </div>
              )}
              <div>
                <p className="text-gray-400 text-sm">Status</p>
                <motion.span
                  className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-semibold ${
                    user.isVerified
                      ? 'bg-secondary/20 text-secondary'
                      : 'bg-yellow-500/20 text-yellow-400'
                  }`}
                >
                  {user.isVerified ? '✓ Verified' : 'Unverified'}
                </motion.span>
              </div>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            whileHover={{ y: -5 }}
            className="rounded-lg bg-gray-900 border border-gray-700 p-6 text-center"
          >
            <p className="text-gray-400 text-sm mb-2">Total Claims</p>
            <p className="text-4xl font-bold text-primary">{claims.length}</p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="rounded-lg bg-gray-900 border border-gray-700 p-6 text-center"
          >
            <p className="text-gray-400 text-sm mb-2">Approved</p>
            <p className="text-4xl font-bold text-secondary">
              {claims.filter((c: any) => c.status === 'approved').length}
            </p>
          </motion.div>
        </motion.div>

        {/* Claims section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold text-white mb-6">Your Claims</h2>

          {/* Tabs */}
          <div className="flex gap-4 mb-6">
            {(['all', 'pending', 'approved'] as const).map((tab) => (
              <motion.button
                key={tab}
                onClick={() => setActiveTab(tab)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                  activeTab === tab
                    ? 'bg-primary text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </motion.button>
            ))}
          </div>

          {/* Claims list */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-4"
          >
            {loading
              ? Array(4).fill(0).map((_, i) => <SkeletonCard key={i} />)
              : claims.length > 0
              ? claims.map((claim) => (
                  <motion.div
                    key={claim._id}
                    variants={itemVariants}
                    className="rounded-lg bg-gray-900 border border-gray-700 p-6 hover:border-primary transition-colors"
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex-grow">
                        <h3 className="text-lg font-bold text-white mb-2">
                          {claim.dealId.title}
                        </h3>
                        <div className="flex flex-wrap gap-3 text-sm text-gray-400">
                          <span>📦 {claim.dealId.partner.name}</span>
                          <span>🏷️ {claim.dealId.discount}% OFF</span>
                          <span>📅 {new Date(claim.claimedAt).toLocaleDateString()}</span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <motion.span
                          className={`px-4 py-2 rounded-full text-xs font-semibold ${
                            claim.status === 'approved'
                              ? 'bg-secondary/20 text-secondary'
                              : claim.status === 'pending'
                              ? 'bg-yellow-500/20 text-yellow-400'
                              : 'bg-red-500/20 text-red-400'
                          }`}
                        >
                          {claim.status.charAt(0).toUpperCase() + claim.status.slice(1)}
                        </motion.span>
                        <p className="text-gray-400 text-xs">
                          Expires: {new Date(claim.expiresAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))
              : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12"
                >
                  <p className="text-gray-400 text-lg">
                    No claims yet. <motion.a
                      whileHover={{ scale: 1.05 }}
                      href="/deals"
                      className="text-primary hover:text-blue-400"
                    >
                      Browse deals
                    </motion.a>
                  </p>
                </motion.div>
              )}
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}
