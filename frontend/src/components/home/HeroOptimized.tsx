'use client'

import { memo } from 'react'
import { motion } from 'framer-motion'

// Lightweight CSS-based animated background - NO Three.js
const HeroOptimized = memo(function HeroOptimized() {
  return (
    <div className="absolute inset-0 hero-bg overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-primary-900/30 to-dark-900" />

      {/* CSS-only animated orbs - GPU accelerated */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-float-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-500/15 rounded-full blur-3xl animate-float-medium" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-secondary-500/10 rounded-full blur-3xl animate-pulse-slow" />

      {/* Simple SVG airplane */}
      <motion.div
        className="absolute top-1/3 right-1/4"
        animate={{
          y: [0, -20, 0],
          x: [0, 10, 0],
          rotate: [0, 3, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <svg width="120" height="120" viewBox="0 0 24 24" fill="none" className="text-white/80 drop-shadow-2xl">
          <path
            d="M21 16V14L13 9V3.5C13 2.67 12.33 2 11.5 2C10.67 2 10 2.67 10 3.5V9L2 14V16L10 13.5V19L8 20.5V22L11.5 21L15 22V20.5L13 19V13.5L21 16Z"
            fill="currentColor"
          />
        </svg>
      </motion.div>

      {/* Lightweight star field using CSS */}
      <div className="stars-container absolute inset-0 opacity-60" />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-dark-900/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-dark-900/30 via-transparent to-dark-900/30" />
    </div>
  )
})

export default HeroOptimized
