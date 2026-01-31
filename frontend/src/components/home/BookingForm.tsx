'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  HiOutlineSwitchHorizontal,
  HiOutlineCalendar,
  HiOutlineUserGroup,
  HiOutlineSearch,
  HiOutlineLocationMarker,
} from 'react-icons/hi'
import { IoAirplaneOutline, IoBedOutline, IoCarSportOutline, IoBusinessOutline, IoCompassOutline } from 'react-icons/io5'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import { flightsService } from '@/services/flights.service'

type BookingTab = 'flights' | 'hotels' | 'cars' | 'transfers' | 'activities'

interface TabConfig {
  id: BookingTab
  label: string
  icon: React.ReactNode
}

const tabs: TabConfig[] = [
  { id: 'flights', label: 'Flights', icon: <IoAirplaneOutline className="w-5 h-5" /> },
  { id: 'hotels', label: 'Hotels', icon: <IoBedOutline className="w-5 h-5" /> },
  { id: 'cars', label: 'Car Rental', icon: <IoCarSportOutline className="w-5 h-5" /> },
  { id: 'transfers', label: 'Transfers', icon: <IoBusinessOutline className="w-5 h-5" /> },
  { id: 'activities', label: 'Activities', icon: <IoCompassOutline className="w-5 h-5" /> },
]

export default function BookingForm() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<BookingTab>('flights')
  const [tripType, setTripType] = useState<'roundtrip' | 'oneway' | 'multicity'>('roundtrip')
  const [fromCity, setFromCity] = useState('')
  const [toCity, setToCity] = useState('')
  const [departDate, setDepartDate] = useState('')
  const [returnDate, setReturnDate] = useState('')
  const [passengers, setPassengers] = useState(1)
  const [cabinClass, setCabinClass] = useState('economy')
  const [isSearching, setIsSearching] = useState(false)
  const [searchError, setSearchError] = useState<string | null>(null)

  const handleSearch = async () => {
    // Validate inputs
    if (!fromCity || !toCity || !departDate) {
      setSearchError('Please fill in all required fields (From, To, Departure Date)')
      return
    }

    setSearchError(null)
    setIsSearching(true)

    try {
      // Map cabin class to Amadeus format
      const travelClassMap: Record<string, 'ECONOMY' | 'PREMIUM_ECONOMY' | 'BUSINESS' | 'FIRST'> = {
        economy: 'ECONOMY',
        business: 'BUSINESS',
        first: 'FIRST',
      }

      const searchParams = {
        origin: fromCity.toUpperCase(),
        destination: toCity.toUpperCase(),
        departureDate: departDate,
        returnDate: tripType === 'roundtrip' ? returnDate : undefined,
        adults: passengers,
        travelClass: travelClassMap[cabinClass] || 'ECONOMY',
      }

      const results = await flightsService.searchFlights(searchParams)

      // Store results and navigate to results page
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('flightSearchResults', JSON.stringify(results))
        sessionStorage.setItem('flightSearchParams', JSON.stringify(searchParams))
      }

      router.push('/flights/results')
    } catch (error: any) {
      console.error('Flight search error:', error)
      setSearchError(error?.message || 'Failed to search flights. Please try again.')
    } finally {
      setIsSearching(false)
    }
  }

  const swapCities = () => {
    const temp = fromCity
    setFromCity(toCity)
    setToCity(temp)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="glass-card p-6 md:p-8 pb-8 max-w-5xl mx-auto"
    >
      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6 p-1 bg-dark-100/50 dark:bg-dark-700/50 rounded-xl">
        {tabs.map((tab) => (
          <motion.button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
              'flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-all duration-300 flex-1 min-w-[120px] justify-center',
              activeTab === tab.id
                ? 'bg-primary-500 text-white shadow-lg'
                : 'text-dark-500 dark:text-dark-400 hover:bg-white/50 dark:hover:bg-dark-600/50'
            )}
          >
            {tab.icon}
            <span className="hidden sm:inline">{tab.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Flight Search Form */}
      <AnimatePresence mode="wait">
        {activeTab === 'flights' && (
          <motion.div
            key="flights"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Trip Type Selector */}
            <div className="flex gap-4 mb-6">
              {(['roundtrip', 'oneway', 'multicity'] as const).map((type) => (
                <label key={type} className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="radio"
                    name="tripType"
                    value={type}
                    checked={tripType === type}
                    onChange={() => setTripType(type)}
                    className="sr-only"
                  />
                  <div
                    className={cn(
                      'w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300',
                      tripType === type
                        ? 'border-primary-500 bg-primary-500'
                        : 'border-dark-300 group-hover:border-primary-400'
                    )}
                  >
                    {tripType === type && (
                      <motion.div
                        layoutId="tripTypeIndicator"
                        className="w-2 h-2 bg-white rounded-full"
                      />
                    )}
                  </div>
                  <span className={cn(
                    'text-sm font-medium transition-colors',
                    tripType === type ? 'text-primary-500' : 'text-dark-500'
                  )}>
                    {type === 'roundtrip' ? 'Round Trip' : type === 'oneway' ? 'One Way' : 'Multi-City'}
                  </span>
                </label>
              ))}
            </div>

            {/* Search Fields */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {/* From / To */}
              <div className="md:col-span-5 relative">
                <div className="grid grid-cols-2 gap-2">
                  {/* From */}
                  <div className="relative">
                    <label className="block text-xs font-medium text-dark-400 mb-1.5 ml-1">From</label>
                    <div className="relative">
                      <HiOutlineLocationMarker className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                      <input
                        type="text"
                        value={fromCity}
                        onChange={(e) => setFromCity(e.target.value)}
                        placeholder="City or Airport"
                        className="input-field pl-10"
                      />
                    </div>
                  </div>

                  {/* Swap Button */}
                  <div className="absolute left-1/2 top-[60%] -translate-x-1/2 -translate-y-1/2 z-10">
                    <motion.button
                      onClick={swapCities}
                      whileHover={{ scale: 1.1, rotate: 180 }}
                      whileTap={{ scale: 0.9 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                      className="w-10 h-10 bg-white dark:bg-dark-700 rounded-full shadow-lg flex items-center justify-center border border-dark-200 dark:border-dark-600 hover:border-primary-500 transition-colors"
                    >
                      <HiOutlineSwitchHorizontal className="w-5 h-5 text-primary-500" />
                    </motion.button>
                  </div>

                  {/* To */}
                  <div className="relative">
                    <label className="block text-xs font-medium text-dark-400 mb-1.5 ml-1">To</label>
                    <div className="relative">
                      <HiOutlineLocationMarker className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                      <input
                        type="text"
                        value={toCity}
                        onChange={(e) => setToCity(e.target.value)}
                        placeholder="City or Airport"
                        className="input-field pl-10"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Dates */}
              <div className="md:col-span-4">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-medium text-dark-400 mb-1.5 ml-1">Departure</label>
                    <div className="relative">
                      <HiOutlineCalendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                      <input
                        type="date"
                        value={departDate}
                        onChange={(e) => setDepartDate(e.target.value)}
                        className="input-field pl-10"
                      />
                    </div>
                  </div>
                  {tripType === 'roundtrip' && (
                    <div>
                      <label className="block text-xs font-medium text-dark-400 mb-1.5 ml-1">Return</label>
                      <div className="relative">
                        <HiOutlineCalendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                        <input
                          type="date"
                          value={returnDate}
                          onChange={(e) => setReturnDate(e.target.value)}
                          className="input-field pl-10"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Passengers & Class */}
              <div className="md:col-span-3">
                <label className="block text-xs font-medium text-dark-400 mb-1.5 ml-1">Passengers & Class</label>
                <div className="relative">
                  <HiOutlineUserGroup className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                  <select
                    value={`${passengers}-${cabinClass}`}
                    onChange={(e) => {
                      const [p, c] = e.target.value.split('-')
                      setPassengers(parseInt(p))
                      setCabinClass(c)
                    }}
                    className="input-field pl-10 appearance-none cursor-pointer"
                  >
                    <option value="1-economy">1 Adult, Economy</option>
                    <option value="2-economy">2 Adults, Economy</option>
                    <option value="1-business">1 Adult, Business</option>
                    <option value="2-business">2 Adults, Business</option>
                    <option value="1-first">1 Adult, First Class</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Error Message */}
            {searchError && (
              <div className="mt-4 p-3 bg-red-100 border border-red-300 rounded-lg text-red-700 text-sm">
                {searchError}
              </div>
            )}

            {/* Advanced Options & Search */}
            <div className="flex flex-col sm:flex-row items-center justify-between mt-6 gap-4">
              <button className="text-primary-500 hover:text-primary-600 text-sm font-medium hover:underline">
                + Add Promo Code
              </button>

              <Button
                variant="primary"
                size="lg"
                onClick={handleSearch}
                isLoading={isSearching}
                className="w-full sm:w-auto min-w-[200px]"
              >
                <HiOutlineSearch className="w-5 h-5" />
                Search Flights
              </Button>
            </div>
          </motion.div>
        )}

        {/* Hotel Search Form */}
        {activeTab === 'hotels' && (
          <motion.div
            key="hotels"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-4"
          >
            <div className="md:col-span-4">
              <label className="block text-xs font-medium text-dark-400 mb-1.5 ml-1">Destination</label>
              <div className="relative">
                <HiOutlineLocationMarker className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                <input
                  type="text"
                  placeholder="City, Hotel, or Landmark"
                  className="input-field pl-10"
                />
              </div>
            </div>

            <div className="md:col-span-3">
              <label className="block text-xs font-medium text-dark-400 mb-1.5 ml-1">Check-in</label>
              <div className="relative">
                <HiOutlineCalendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                <input type="date" className="input-field pl-10" />
              </div>
            </div>

            <div className="md:col-span-3">
              <label className="block text-xs font-medium text-dark-400 mb-1.5 ml-1">Check-out</label>
              <div className="relative">
                <HiOutlineCalendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                <input type="date" className="input-field pl-10" />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-dark-400 mb-1.5 ml-1">Guests</label>
              <div className="relative">
                <HiOutlineUserGroup className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                <select className="input-field pl-10 appearance-none cursor-pointer">
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                  <option>4+ Guests</option>
                </select>
              </div>
            </div>

            <div className="md:col-span-12 flex justify-end mt-2">
              <Button variant="primary" size="lg" className="w-full sm:w-auto min-w-[200px]">
                <HiOutlineSearch className="w-5 h-5" />
                Search Hotels
              </Button>
            </div>
          </motion.div>
        )}

        {/* Placeholder for other tabs */}
        {(activeTab === 'cars' || activeTab === 'transfers' || activeTab === 'activities') && (
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className="text-center py-12"
          >
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              {tabs.find(t => t.id === activeTab)?.icon}
            </div>
            <h3 className="text-lg font-semibold text-dark-700 dark:text-dark-200 mb-2">
              {tabs.find(t => t.id === activeTab)?.label} Coming Soon
            </h3>
            <p className="text-dark-400">
              We&apos;re working hard to bring you the best {activeTab} booking experience.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
