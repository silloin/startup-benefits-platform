// src/components/AnimatedHero.tsx
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export const AnimatedHero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-dark via-dark to-blue-900 flex items-center justify-center overflow-hidden pt-16">
      {/* Animated background elements */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute top-20 right-20 w-72 h-72 bg-primary opacity-10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute bottom-20 left-20 w-72 h-72 bg-secondary opacity-10 rounded-full blur-3xl"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center max-w-4xl px-4 sm:px-6 lg:px-8"
      >
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl font-bold text-white mb-6"
        >
          Startup <span className="text-primary">Benefits</span> Platform
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-gray-300 mb-4"
        >
          Exclusive deals and partnerships for early-stage founders
        </motion.p>

        <motion.p
          variants={itemVariants}
          className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto"
        >
          Access premium SaaS tools, cloud services, and marketing solutions at exclusive startup rates. Thousands of dollars in benefits waiting for you.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/deals"
              className="px-8 py-4 bg-primary text-white rounded-lg font-semibold hover:bg-blue-600 transition-all inline-block"
            >
              Explore Deals
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/register"
              className="px-8 py-4 bg-secondary text-black rounded-lg font-semibold hover:bg-green-500 transition-all inline-block"
            >
              Get Started Free
            </Link>
          </motion.div>
        </motion.div>

        {/* Feature highlights */}
        <motion.div
          variants={itemVariants}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            { icon: '⚡', title: 'Instant Access', desc: 'Claim deals in seconds' },
            { icon: '💰', title: 'Save Thousands', desc: 'Up to 90% off SaaS tools' },
            { icon: '🔒', title: 'Verified Only', desc: 'Premium deals for verified founders' }
          ].map((feature, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0, 102, 255, 0.2)' }}
              className="p-6 rounded-lg bg-white/5 border border-white/10 backdrop-blur-sm"
            >
              <div className="text-4xl mb-3">{feature.icon}</div>
              <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};
