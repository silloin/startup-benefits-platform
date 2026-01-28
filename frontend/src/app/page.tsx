// src/app/page.tsx
'use client';

import { AnimatedHero } from '@/components';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <main className="min-h-screen">
      <AnimatedHero />

      {/* Benefits section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/50"
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">
            Why Choose StartupBenefits?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Curated Deals',
                description: 'Handpicked partnerships with leading SaaS platforms'
              },
              {
                title: 'Verified Only',
                description: 'Premium deals exclusively for verified founders'
              },
              {
                title: 'Easy Claiming',
                description: 'One-click deal claiming with instant access'
              },
              {
                title: 'Track Progress',
                description: 'Monitor your claimed deals and benefits'
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="p-6 rounded-lg bg-gray-800 border border-gray-700"
              >
                <h3 className="text-lg font-semibold text-white mb-2">{benefit.title}</h3>
                <p className="text-gray-400">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </main>
  );
}
