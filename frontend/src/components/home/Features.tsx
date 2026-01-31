'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  HiOutlineLightningBolt,
  HiOutlineShieldCheck,
  HiOutlineCurrencyDollar,
  HiOutlineSupport,
  HiOutlineGlobe,
  HiOutlineDeviceMobile,
} from 'react-icons/hi'

const features = [
  {
    icon: HiOutlineLightningBolt,
    title: 'Lightning Fast Booking',
    description: 'Search and book in seconds with our optimized platform. No more waiting around.',
    color: 'from-yellow-400 to-orange-500',
  },
  {
    icon: HiOutlineShieldCheck,
    title: 'Secure Payments',
    description: 'Your transactions are protected with bank-grade encryption and security.',
    color: 'from-green-400 to-emerald-500',
  },
  {
    icon: HiOutlineCurrencyDollar,
    title: 'Best Price Guarantee',
    description: 'Find a lower price? We\'ll match it and give you an extra 10% off.',
    color: 'from-blue-400 to-cyan-500',
  },
  {
    icon: HiOutlineSupport,
    title: '24/7 Support',
    description: 'Our travel experts are available around the clock to assist you.',
    color: 'from-purple-400 to-pink-500',
  },
  {
    icon: HiOutlineGlobe,
    title: 'Global Coverage',
    description: 'Access flights, hotels, and services in over 190 countries worldwide.',
    color: 'from-indigo-400 to-violet-500',
  },
  {
    icon: HiOutlineDeviceMobile,
    title: 'Mobile First',
    description: 'Book anywhere, anytime with our award-winning mobile experience.',
    color: 'from-rose-400 to-red-500',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 15,
    },
  },
}

export default function Features() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="py-20 md:py-32 bg-white dark:bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="inline-block px-4 py-1 bg-accent-500/10 text-accent-500 rounded-full text-sm font-medium mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-dark-800 dark:text-white mb-4">
            Travel Made Simple
          </h2>
          <p className="text-dark-500 dark:text-dark-400 max-w-2xl mx-auto">
            We&apos;ve built the ultimate travel platform with features designed
            to make your journey seamless from start to finish.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative p-6 md:p-8 bg-dark-50 dark:bg-dark-800/50 rounded-2xl border border-dark-100 dark:border-dark-700 hover:border-primary-500/50 transition-all duration-300"
            >
              {/* Icon */}
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 shadow-lg`}
              >
                <feature.icon className="w-7 h-7 text-white" />
              </motion.div>

              {/* Content */}
              <h3 className="text-xl font-bold text-dark-800 dark:text-white mb-3 group-hover:text-primary-500 transition-colors">
                {feature.title}
              </h3>
              <p className="text-dark-500 dark:text-dark-400 leading-relaxed">
                {feature.description}
              </p>

              {/* Decorative Element */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-500/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
