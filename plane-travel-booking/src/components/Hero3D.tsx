'use client';

import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero3D = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden">
      {/* Gradient Background Base */}
      <motion.div
        style={{ opacity, scale }}
        className="absolute inset-0 bg-gradient-to-br from-tropical-green via-primary-600 to-tropical-ocean"
      />

      {/* Animated Gradient Overlay */}
      <div className="absolute inset-0 bg-tropical-gradient opacity-80" />

      {/* 3D Floating Elements - Rice Terraces Inspired */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 preserve-3d perspective-1000"
      >
        {/* Layer 1 - Far Background Mountains */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 0.3, y: 0 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="absolute bottom-0 left-0 right-0 h-96"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(4, 120, 87, 0.4) 100%)',
            clipPath: 'polygon(0 40%, 25% 20%, 50% 35%, 75% 15%, 100% 30%, 100% 100%, 0 100%)',
            transform: 'translateZ(-100px)',
          }}
        />

        {/* Layer 2 - Mid Mountains */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 0.5, y: 0 }}
          transition={{ duration: 1.5, delay: 0.2, ease: 'easeOut' }}
          className="absolute bottom-0 left-0 right-0 h-80"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(20, 184, 166, 0.5) 100%)',
            clipPath: 'polygon(0 50%, 20% 30%, 40% 45%, 60% 25%, 80% 40%, 100% 35%, 100% 100%, 0 100%)',
            transform: 'translateZ(-50px)',
          }}
        />

        {/* Layer 3 - Front Hills */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 0.7, y: 0 }}
          transition={{ duration: 1.5, delay: 0.4, ease: 'easeOut' }}
          className="absolute bottom-0 left-0 right-0 h-64"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(14, 165, 233, 0.6) 100%)',
            clipPath: 'polygon(0 60%, 30% 40%, 50% 55%, 70% 35%, 100% 50%, 100% 100%, 0 100%)',
            transform: 'translateZ(0px)',
          }}
        />

        {/* Floating Clouds */}
        <FloatingCloud delay={0} top="10%" left="10%" />
        <FloatingCloud delay={2} top="20%" left="60%" />
        <FloatingCloud delay={4} top="30%" left="80%" />
        <FloatingCloud delay={1.5} top="40%" left="25%" />
        <FloatingCloud delay={3.5} top="15%" left="75%" />

        {/* Floating Tropical Elements */}
        <TropicalElement delay={0} top="25%" left="15%" rotation={15} />
        <TropicalElement delay={1} top="35%" left="70%" rotation={-20} />
        <TropicalElement delay={2.5} top="45%" left="40%" rotation={10} />
        <TropicalElement delay={1.8} top="55%" left="85%" rotation={-15} />
      </motion.div>

      {/* Light Rays */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 60,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[200%] h-[200%]"
          style={{
            background:
              'conic-gradient(from 0deg, transparent 0deg, rgba(255,255,255,0.1) 45deg, transparent 90deg, transparent 180deg, rgba(255,255,255,0.1) 225deg, transparent 270deg)',
          }}
        />
      </div>

      {/* Particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 30 }).map((_, i) => (
          <Particle key={i} index={i} />
        ))}
      </div>

      {/* Gradient Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />
    </div>
  );
};

const FloatingCloud = ({
  delay,
  top,
  left,
}: {
  delay: number;
  top: string;
  left: string;
}) => (
  <motion.div
    initial={{ opacity: 0, x: -100 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{
      duration: 2,
      delay,
      ease: 'easeOut',
    }}
    className="absolute"
    style={{ top, left }}
  >
    <motion.div
      animate={{
        x: [0, 30, 0],
        y: [0, -15, 0],
      }}
      transition={{
        duration: 8 + delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className="w-32 h-16 bg-white/10 rounded-full blur-xl"
    />
  </motion.div>
);

const TropicalElement = ({
  delay,
  top,
  left,
  rotation,
}: {
  delay: number;
  top: string;
  left: string;
  rotation: number;
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 0.6, scale: 1 }}
    transition={{
      duration: 1.5,
      delay,
      ease: 'easeOut',
    }}
    className="absolute"
    style={{ top, left }}
  >
    <motion.div
      animate={{
        y: [0, -20, 0],
        rotate: [rotation, rotation + 10, rotation],
      }}
      transition={{
        duration: 6 + delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className="w-20 h-20 rounded-full bg-gradient-to-br from-tropical-teal/30 to-tropical-green/30 backdrop-blur-sm border border-white/20"
    />
  </motion.div>
);

const Particle = ({ index }: { index: number }) => {
  const randomX = Math.random() * 100;
  const randomY = Math.random() * 100;
  const randomDelay = Math.random() * 5;
  const randomDuration = 10 + Math.random() * 20;

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: `${randomX}vw`,
        y: `${randomY}vh`,
      }}
      animate={{
        opacity: [0, 1, 0],
        y: [`${randomY}vh`, `${randomY - 50}vh`],
      }}
      transition={{
        duration: randomDuration,
        delay: randomDelay,
        repeat: Infinity,
        ease: 'linear',
      }}
      className="absolute w-1 h-1 bg-white rounded-full"
    />
  );
};

export default Hero3D;
