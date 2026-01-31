'use client';

import { motion } from 'framer-motion';
import {
  FiShield,
  FiDollarSign,
  FiClock,
  FiAward,
  FiHeadphones,
  FiGlobe,
} from 'react-icons/fi';

const features = [
  {
    icon: FiShield,
    title: 'Secure Booking',
    description: 'Your payment and personal information are protected with industry-leading encryption.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: FiDollarSign,
    title: 'Best Price Guarantee',
    description: 'We monitor prices 24/7 to ensure you always get the best deal available.',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: FiClock,
    title: 'Instant Confirmation',
    description: 'Get your booking confirmed instantly and receive tickets directly to your email.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: FiAward,
    title: 'Premium Service',
    description: 'Access exclusive deals and premium customer service throughout your journey.',
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: FiHeadphones,
    title: '24/7 Support',
    description: 'Our dedicated team is always ready to assist you, anytime, anywhere.',
    color: 'from-indigo-500 to-blue-500',
  },
  {
    icon: FiGlobe,
    title: 'Global Coverage',
    description: 'Book flights to over 500 destinations worldwide with trusted partners.',
    color: 'from-teal-500 to-green-500',
  },
];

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
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

const FeaturesSection = () => {
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-white to-neutral-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-neutral-900 mb-4">
            Why Choose <span className="text-gradient">PlanE</span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            We make travel planning effortless with cutting-edge technology and personalized service
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="group relative"
              >
                <div className="card-elevated h-full">
                  {/* Icon with gradient background */}
                  <div className="relative mb-6">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} p-4 shadow-elevation-2`}
                    >
                      <Icon className="w-full h-full text-white" />
                    </motion.div>

                    {/* Animated glow effect */}
                    <motion.div
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.6, 0.3],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className={`absolute inset-0 w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} blur-xl -z-10 opacity-0 group-hover:opacity-30`}
                    />
                  </div>

                  <h3 className="text-xl font-bold text-neutral-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Bottom accent line */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
