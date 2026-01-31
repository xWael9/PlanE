'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  IoAirplaneOutline,
  IoBedOutline,
  IoCarSportOutline,
  IoBusOutline,
  IoEarthOutline,
} from 'react-icons/io5';
import {
  FiMapPin,
  FiCalendar,
  FiUsers,
  FiSearch,
} from 'react-icons/fi';
import { MdSwapHoriz } from 'react-icons/md';

type BookingTab = 'flights' | 'hotels' | 'cars' | 'transfers' | 'tourism';

const tabs = [
  { id: 'flights' as BookingTab, label: 'Air Tickets', icon: IoAirplaneOutline },
  { id: 'hotels' as BookingTab, label: 'Hotels', icon: IoBedOutline },
  { id: 'cars' as BookingTab, label: 'Car Rentals', icon: IoCarSportOutline },
  { id: 'transfers' as BookingTab, label: 'Transfers', icon: IoBusOutline },
  { id: 'tourism' as BookingTab, label: 'Tourism', icon: IoEarthOutline },
];

const BookingCard = () => {
  const [activeTab, setActiveTab] = useState<BookingTab>('flights');
  const [tripType, setTripType] = useState<'roundtrip' | 'oneway'>('roundtrip');

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="w-full max-w-6xl mx-auto"
    >
      {/* Glass Morphism Card */}
      <div className="glass-strong rounded-3xl overflow-hidden shadow-glass-lg backdrop-blur-2xl">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 p-4 lg:p-6 border-b border-white/20 bg-white/5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`relative flex items-center space-x-2 px-4 lg:px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  isActive
                    ? 'text-white shadow-elevation-2'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
                <Icon className={`text-xl relative z-10 ${isActive ? 'animate-pulse' : ''}`} />
                <span className="relative z-10 hidden sm:inline">{tab.label}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Booking Form */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="p-6 lg:p-8"
          >
            {activeTab === 'flights' && <FlightBookingForm tripType={tripType} setTripType={setTripType} />}
            {activeTab === 'hotels' && <HotelBookingForm />}
            {activeTab === 'cars' && <CarBookingForm />}
            {activeTab === 'transfers' && <TransferBookingForm />}
            {activeTab === 'tourism' && <TourismBookingForm />}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const FlightBookingForm = ({
  tripType,
  setTripType,
}: {
  tripType: 'roundtrip' | 'oneway';
  setTripType: (type: 'roundtrip' | 'oneway') => void;
}) => {
  return (
    <div className="space-y-6">
      {/* Trip Type Selector */}
      <div className="flex gap-4">
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="radio"
            checked={tripType === 'roundtrip'}
            onChange={() => setTripType('roundtrip')}
            className="w-4 h-4 text-primary-500 focus:ring-primary-500"
          />
          <span className="text-white font-medium">Round Trip</span>
        </label>
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="radio"
            checked={tripType === 'oneway'}
            onChange={() => setTripType('oneway')}
            className="w-4 h-4 text-primary-500 focus:ring-primary-500"
          />
          <span className="text-white font-medium">One Way</span>
        </label>
      </div>

      {/* Input Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* From */}
        <div className="relative group">
          <label className="block text-white/80 text-sm mb-2 font-medium">From</label>
          <div className="relative">
            <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-500 text-lg" />
            <input
              type="text"
              placeholder="New York (JFK)"
              className="input-glass pl-12 pr-4"
            />
          </div>
        </div>

        {/* Swap Button */}
        <div className="hidden lg:flex items-end justify-center pb-3">
          <motion.button
            whileHover={{ rotate: 180, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-3 bg-white/20 hover:bg-white/30 rounded-full transition-colors"
          >
            <MdSwapHoriz className="text-white text-xl" />
          </motion.button>
        </div>

        {/* To */}
        <div className="relative group">
          <label className="block text-white/80 text-sm mb-2 font-medium">To</label>
          <div className="relative">
            <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-500 text-lg" />
            <input
              type="text"
              placeholder="London (LHR)"
              className="input-glass pl-12 pr-4"
            />
          </div>
        </div>

        {/* Departure Date */}
        <div className="relative group">
          <label className="block text-white/80 text-sm mb-2 font-medium">Departure</label>
          <div className="relative">
            <FiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-500 text-lg" />
            <input
              type="date"
              className="input-glass pl-12 pr-4"
            />
          </div>
        </div>
      </div>

      {/* Second Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Return Date */}
        {tripType === 'roundtrip' && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="relative group"
          >
            <label className="block text-white/80 text-sm mb-2 font-medium">Return</label>
            <div className="relative">
              <FiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-500 text-lg" />
              <input
                type="date"
                className="input-glass pl-12 pr-4"
              />
            </div>
          </motion.div>
        )}

        {/* Passengers */}
        <div className="relative group">
          <label className="block text-white/80 text-sm mb-2 font-medium">Passengers</label>
          <div className="relative">
            <FiUsers className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-500 text-lg" />
            <select className="input-glass pl-12 pr-4 appearance-none">
              <option>1 Adult, Economy</option>
              <option>2 Adults, Economy</option>
              <option>1 Adult, Business</option>
              <option>2 Adults, Business</option>
            </select>
          </div>
        </div>

        {/* Search Button */}
        <div className="flex items-end">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full btn-primary relative overflow-hidden group"
          >
            <span className="relative z-10 flex items-center justify-center space-x-2">
              <FiSearch className="text-xl" />
              <span>Search Flights</span>
            </span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary-400 to-primary-700"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        </div>
      </div>
    </div>
  );
};

const HotelBookingForm = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="relative">
        <label className="block text-white/80 text-sm mb-2 font-medium">Destination</label>
        <div className="relative">
          <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-500 text-lg" />
          <input type="text" placeholder="Where to?" className="input-glass pl-12 pr-4" />
        </div>
      </div>
      <div className="relative">
        <label className="block text-white/80 text-sm mb-2 font-medium">Check-in</label>
        <div className="relative">
          <FiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-500 text-lg" />
          <input type="date" className="input-glass pl-12 pr-4" />
        </div>
      </div>
      <div className="relative">
        <label className="block text-white/80 text-sm mb-2 font-medium">Check-out</label>
        <div className="relative">
          <FiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-500 text-lg" />
          <input type="date" className="input-glass pl-12 pr-4" />
        </div>
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="relative">
        <label className="block text-white/80 text-sm mb-2 font-medium">Guests</label>
        <div className="relative">
          <FiUsers className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-500 text-lg" />
          <select className="input-glass pl-12 pr-4 appearance-none">
            <option>2 Adults</option>
            <option>2 Adults, 1 Child</option>
            <option>Family (4 people)</option>
          </select>
        </div>
      </div>
      <div className="flex items-end">
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full btn-primary">
          <span className="flex items-center justify-center space-x-2">
            <FiSearch className="text-xl" />
            <span>Search Hotels</span>
          </span>
        </motion.button>
      </div>
    </div>
  </div>
);

const CarBookingForm = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="relative">
        <label className="block text-white/80 text-sm mb-2 font-medium">Pick-up Location</label>
        <div className="relative">
          <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-500 text-lg" />
          <input type="text" placeholder="City or Airport" className="input-glass pl-12 pr-4" />
        </div>
      </div>
      <div className="relative">
        <label className="block text-white/80 text-sm mb-2 font-medium">Drop-off Location</label>
        <div className="relative">
          <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-500 text-lg" />
          <input type="text" placeholder="Same as pick-up" className="input-glass pl-12 pr-4" />
        </div>
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="relative">
        <label className="block text-white/80 text-sm mb-2 font-medium">Pick-up Date</label>
        <div className="relative">
          <FiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-500 text-lg" />
          <input type="date" className="input-glass pl-12 pr-4" />
        </div>
      </div>
      <div className="relative">
        <label className="block text-white/80 text-sm mb-2 font-medium">Return Date</label>
        <div className="relative">
          <FiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-500 text-lg" />
          <input type="date" className="input-glass pl-12 pr-4" />
        </div>
      </div>
      <div className="flex items-end">
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full btn-primary">
          <span className="flex items-center justify-center space-x-2">
            <FiSearch className="text-xl" />
            <span>Search Cars</span>
          </span>
        </motion.button>
      </div>
    </div>
  </div>
);

const TransferBookingForm = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="relative">
        <label className="block text-white/80 text-sm mb-2 font-medium">From</label>
        <div className="relative">
          <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-500 text-lg" />
          <input type="text" placeholder="Airport, Hotel, Address" className="input-glass pl-12 pr-4" />
        </div>
      </div>
      <div className="relative">
        <label className="block text-white/80 text-sm mb-2 font-medium">To</label>
        <div className="relative">
          <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-500 text-lg" />
          <input type="text" placeholder="Destination" className="input-glass pl-12 pr-4" />
        </div>
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="relative">
        <label className="block text-white/80 text-sm mb-2 font-medium">Date</label>
        <div className="relative">
          <FiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-500 text-lg" />
          <input type="date" className="input-glass pl-12 pr-4" />
        </div>
      </div>
      <div className="relative">
        <label className="block text-white/80 text-sm mb-2 font-medium">Passengers</label>
        <div className="relative">
          <FiUsers className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-500 text-lg" />
          <select className="input-glass pl-12 pr-4 appearance-none">
            <option>1-3 passengers</option>
            <option>4-7 passengers</option>
            <option>8+ passengers</option>
          </select>
        </div>
      </div>
      <div className="flex items-end">
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full btn-primary">
          <span className="flex items-center justify-center space-x-2">
            <FiSearch className="text-xl" />
            <span>Find Transfer</span>
          </span>
        </motion.button>
      </div>
    </div>
  </div>
);

const TourismBookingForm = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="relative">
        <label className="block text-white/80 text-sm mb-2 font-medium">Destination</label>
        <div className="relative">
          <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-500 text-lg" />
          <input type="text" placeholder="Where do you want to explore?" className="input-glass pl-12 pr-4" />
        </div>
      </div>
      <div className="relative">
        <label className="block text-white/80 text-sm mb-2 font-medium">Tour Type</label>
        <select className="input-glass appearance-none">
          <option>All Tours</option>
          <option>City Tours</option>
          <option>Adventure</option>
          <option>Cultural</option>
          <option>Food & Wine</option>
        </select>
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="relative">
        <label className="block text-white/80 text-sm mb-2 font-medium">Date</label>
        <div className="relative">
          <FiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-500 text-lg" />
          <input type="date" className="input-glass pl-12 pr-4" />
        </div>
      </div>
      <div className="relative">
        <label className="block text-white/80 text-sm mb-2 font-medium">Travelers</label>
        <div className="relative">
          <FiUsers className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-500 text-lg" />
          <select className="input-glass pl-12 pr-4 appearance-none">
            <option>1 Person</option>
            <option>2 People</option>
            <option>Small Group (3-8)</option>
            <option>Large Group (9+)</option>
          </select>
        </div>
      </div>
      <div className="flex items-end">
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full btn-primary">
          <span className="flex items-center justify-center space-x-2">
            <FiSearch className="text-xl" />
            <span>Find Tours</span>
          </span>
        </motion.button>
      </div>
    </div>
  </div>
);

export default BookingCard;
