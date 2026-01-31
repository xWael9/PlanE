'use client';

import { motion } from 'framer-motion';
import { FiMapPin, FiArrowRight } from 'react-icons/fi';
import { IoAirplaneOutline } from 'react-icons/io5';

const destinations = [
  {
    city: 'Paris',
    country: 'France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
    price: 499,
    description: 'The City of Light',
    gradient: 'from-rose-500/80 to-pink-500/80',
  },
  {
    city: 'Tokyo',
    country: 'Japan',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
    price: 799,
    description: 'Where tradition meets future',
    gradient: 'from-purple-500/80 to-indigo-500/80',
  },
  {
    city: 'Bali',
    country: 'Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
    price: 599,
    description: 'Tropical paradise',
    gradient: 'from-teal-500/80 to-green-500/80',
  },
  {
    city: 'Dubai',
    country: 'UAE',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
    price: 699,
    description: 'Modern luxury',
    gradient: 'from-amber-500/80 to-orange-500/80',
  },
  {
    city: 'New York',
    country: 'USA',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80',
    price: 549,
    description: 'The city that never sleeps',
    gradient: 'from-blue-500/80 to-cyan-500/80',
  },
  {
    city: 'Santorini',
    country: 'Greece',
    image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80',
    price: 649,
    description: 'Aegean beauty',
    gradient: 'from-sky-500/80 to-blue-500/80',
  },
];

const PopularDestinations = () => {
  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-neutral-900 mb-4">
            Popular <span className="text-gradient">Destinations</span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Explore the world's most sought-after destinations with exclusive deals
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination, index) => (
            <DestinationCard key={index} destination={destination} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center space-x-2 px-8 py-4 bg-primary-500 text-white rounded-2xl font-semibold shadow-elevation-2 hover:shadow-elevation-3 transition-all"
          >
            <span>View All Destinations</span>
            <FiArrowRight className="text-lg" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

const DestinationCard = ({
  destination,
  index,
}: {
  destination: typeof destinations[0];
  index: number;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="group relative overflow-hidden rounded-3xl shadow-elevation-2 hover:shadow-elevation-3 transition-all duration-300 cursor-pointer"
    >
      {/* Image */}
      <div className="relative h-80 overflow-hidden">
        <motion.div
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${destination.image})` }}
          />
        </motion.div>

        {/* Gradient Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t ${destination.gradient} group-hover:opacity-90 transition-opacity`} />

        {/* Content */}
        <div className="absolute inset-0 p-6 flex flex-col justify-end">
          {/* Location */}
          <div className="flex items-center space-x-2 text-white/90 mb-2">
            <FiMapPin className="text-lg" />
            <span className="font-medium">{destination.country}</span>
          </div>

          {/* City Name */}
          <h3 className="text-3xl font-display font-bold text-white mb-2">
            {destination.city}
          </h3>

          {/* Description */}
          <p className="text-white/90 mb-4">{destination.description}</p>

          {/* Price and CTA */}
          <div className="flex items-center justify-between">
            <div>
              <div className="text-white/80 text-sm">From</div>
              <div className="text-2xl font-bold text-white">
                ${destination.price}
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 bg-white/20 backdrop-blur-md rounded-full border border-white/30 group-hover:bg-white group-hover:text-primary-600 transition-all"
            >
              <IoAirplaneOutline className="text-xl text-white group-hover:text-primary-600" />
            </motion.button>
          </div>
        </div>

        {/* Floating Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 + 0.3 }}
          className="absolute top-6 right-6 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30 text-white font-semibold text-sm"
        >
          Popular
        </motion.div>
      </div>
    </motion.div>
  );
};

export default PopularDestinations;
