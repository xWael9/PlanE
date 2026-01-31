'use client';

import { motion } from 'framer-motion';
import { FiClock, FiPercent, FiStar, FiChevronRight } from 'react-icons/fi';

const deals = [
  {
    title: 'Summer Flash Sale',
    discount: '40% OFF',
    destination: 'Europe Packages',
    validUntil: '7 days left',
    image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=600&q=80',
    badge: 'Limited Time',
    color: 'from-orange-500 to-red-500',
  },
  {
    title: 'Business Class Upgrade',
    discount: '50% OFF',
    destination: 'International Flights',
    validUntil: '3 days left',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80',
    badge: 'Hot Deal',
    color: 'from-blue-500 to-indigo-500',
  },
  {
    title: 'Weekend Getaway',
    discount: '30% OFF',
    destination: 'Domestic Hotels',
    validUntil: '5 days left',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80',
    badge: 'Exclusive',
    color: 'from-purple-500 to-pink-500',
  },
];

const TravelDeals = () => {
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-neutral-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-neutral-900 mb-4">
            Exclusive <span className="text-gradient">Travel Deals</span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Limited-time offers you won't want to miss
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {deals.map((deal, index) => (
            <DealCard key={index} deal={deal} index={index} />
          ))}
        </div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-500 to-tropical-green p-8 lg:p-12"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
              backgroundSize: '32px 32px',
            }} />
          </div>

          <div className="relative z-10 grid lg:grid-cols-2 gap-8 items-center">
            <div className="text-white">
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full mb-4">
                <FiPercent className="text-lg" />
                <span className="font-semibold">Exclusive Deals</span>
              </div>
              <h3 className="text-3xl lg:text-4xl font-display font-bold mb-4">
                Get exclusive deals directly to your inbox
              </h3>
              <p className="text-white/90 text-lg">
                Subscribe to our newsletter and never miss out on amazing travel deals
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-4 rounded-xl bg-white/95 backdrop-blur-md text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-white"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white text-primary-600 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all"
                >
                  Subscribe
                </motion.button>
              </div>
              <p className="text-white/70 text-sm">
                Join 50,000+ travelers getting exclusive deals
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const DealCard = ({ deal, index }: { deal: typeof deals[0]; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="group relative overflow-hidden rounded-3xl bg-white shadow-elevation-2 hover:shadow-elevation-3 transition-all duration-300 cursor-pointer"
    >
      {/* Image Section */}
      <div className="relative h-48 overflow-hidden">
        <motion.div
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${deal.image})` }}
          />
        </motion.div>

        {/* Gradient Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-br ${deal.color} opacity-70 group-hover:opacity-80 transition-opacity`} />

        {/* Badge */}
        <div className="absolute top-4 left-4 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30 text-white font-semibold text-sm">
          {deal.badge}
        </div>

        {/* Discount Badge */}
        <div className="absolute top-4 right-4">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="px-4 py-2 bg-accent-400 text-white font-bold rounded-full shadow-lg"
          >
            {deal.discount}
          </motion.div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6">
        <h3 className="text-2xl font-bold text-neutral-900 mb-2">
          {deal.title}
        </h3>
        <p className="text-neutral-600 mb-4">{deal.destination}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-primary-600">
            <FiClock className="text-lg" />
            <span className="font-semibold">{deal.validUntil}</span>
          </div>

          <motion.button
            whileHover={{ x: 5 }}
            className="flex items-center space-x-1 text-primary-600 font-semibold"
          >
            <span>View Deal</span>
            <FiChevronRight />
          </motion.button>
        </div>

        {/* Progress bar */}
        <div className="mt-4 pt-4 border-t border-neutral-100">
          <div className="flex items-center justify-between text-sm text-neutral-600 mb-2">
            <span>Deal claimed</span>
            <span className="font-semibold">73%</span>
          </div>
          <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '73%' }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: index * 0.2 }}
              className={`h-full bg-gradient-to-r ${deal.color}`}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TravelDeals;
