'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { HiArrowLeft, HiOutlineFilter, HiOutlineClock, HiOutlineCurrencyDollar } from 'react-icons/hi'
import { IoAirplaneOutline } from 'react-icons/io5'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Button from '@/components/ui/Button'
import { FlightSearchResponse, FlightOffer } from '@/services/flights.service'

export default function FlightResultsPage() {
  const router = useRouter()
  const [results, setResults] = useState<FlightSearchResponse | null>(null)
  const [searchParams, setSearchParams] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load results from session storage
    const storedResults = sessionStorage.getItem('flightSearchResults')
    const storedParams = sessionStorage.getItem('flightSearchParams')

    if (storedResults) {
      setResults(JSON.parse(storedResults))
    }
    if (storedParams) {
      setSearchParams(JSON.parse(storedParams))
    }
    setLoading(false)
  }, [])

  const formatDuration = (duration: string) => {
    // PT2H30M -> 2h 30m
    const match = duration.match(/PT(\d+H)?(\d+M)?/)
    if (!match) return duration
    const hours = match[1] ? match[1].replace('H', 'h ') : ''
    const minutes = match[2] ? match[2].replace('M', 'm') : ''
    return `${hours}${minutes}`.trim()
  }

  const formatTime = (dateTime: string) => {
    return new Date(dateTime).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    })
  }

  const formatDate = (dateTime: string) => {
    return new Date(dateTime).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    })
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-dark-50 dark:bg-dark-900">
        <Header />
        <div className="pt-24 pb-12 flex items-center justify-center min-h-screen">
          <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        </div>
      </main>
    )
  }

  if (!results || !results.data || results.data.length === 0) {
    return (
      <main className="min-h-screen bg-dark-50 dark:bg-dark-900">
        <Header />
        <div className="pt-24 pb-12 flex flex-col items-center justify-center min-h-screen px-4">
          <div className="text-center max-w-md">
            <div className="w-20 h-20 bg-dark-100 dark:bg-dark-700 rounded-full flex items-center justify-center mx-auto mb-6">
              <IoAirplaneOutline className="w-10 h-10 text-dark-400" />
            </div>
            <h1 className="text-2xl font-bold text-dark-800 dark:text-white mb-4">
              No Flights Found
            </h1>
            <p className="text-dark-500 mb-8">
              We couldn&apos;t find any flights matching your search criteria. Try adjusting your dates or destinations.
            </p>
            <Link href="/">
              <Button variant="primary" size="lg">
                <HiArrowLeft className="w-5 h-5" />
                Back to Search
              </Button>
            </Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-dark-50 dark:bg-dark-900">
      <Header />

      <div className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Summary */}
          <div className="mb-8">
            <Link href="/" className="inline-flex items-center gap-2 text-primary-500 hover:text-primary-600 mb-4">
              <HiArrowLeft className="w-5 h-5" />
              Modify Search
            </Link>
            <h1 className="text-2xl md:text-3xl font-bold text-dark-800 dark:text-white">
              {searchParams?.origin} → {searchParams?.destination}
            </h1>
            <p className="text-dark-500 mt-1">
              {results.meta?.count || results.data.length} flights found • {searchParams?.departureDate}
              {searchParams?.returnDate && ` - ${searchParams.returnDate}`}
            </p>
          </div>

          {/* Filters */}
          <div className="bg-white dark:bg-dark-800 rounded-xl p-4 mb-6 flex flex-wrap gap-4 items-center">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-dark-200 dark:border-dark-600 hover:border-primary-500 transition-colors">
              <HiOutlineFilter className="w-5 h-5" />
              Filters
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-dark-200 dark:border-dark-600 hover:border-primary-500 transition-colors">
              <HiOutlineCurrencyDollar className="w-5 h-5" />
              Price
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-dark-200 dark:border-dark-600 hover:border-primary-500 transition-colors">
              <HiOutlineClock className="w-5 h-5" />
              Duration
            </button>
            <span className="text-dark-400 text-sm ml-auto">
              Sorted by: Best Match
            </span>
          </div>

          {/* Results List */}
          <div className="space-y-4">
            {results.data.map((flight: FlightOffer, index: number) => (
              <motion.div
                key={flight.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white dark:bg-dark-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                {flight.itineraries.map((itinerary, itinIndex) => (
                  <div key={itinIndex} className={`${itinIndex > 0 ? 'mt-4 pt-4 border-t border-dark-100 dark:border-dark-700' : ''}`}>
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                      {/* Airline Logo Placeholder */}
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center">
                          <span className="font-bold text-primary-500">
                            {flight.validatingAirlineCodes?.[0] || 'XX'}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-dark-800 dark:text-white">
                            {results.dictionaries?.carriers?.[flight.validatingAirlineCodes?.[0]] || flight.validatingAirlineCodes?.[0]}
                          </p>
                          <p className="text-sm text-dark-400">
                            {itinerary.segments.map(s => s.carrierCode + s.number).join(' • ')}
                          </p>
                        </div>
                      </div>

                      {/* Flight Details */}
                      <div className="flex-1 flex flex-col md:flex-row items-start md:items-center gap-4">
                        {/* Departure */}
                        <div className="text-center md:text-right">
                          <p className="text-xl font-bold text-dark-800 dark:text-white">
                            {formatTime(itinerary.segments[0].departure.at)}
                          </p>
                          <p className="text-sm text-dark-500">
                            {itinerary.segments[0].departure.iataCode}
                          </p>
                        </div>

                        {/* Duration & Stops */}
                        <div className="flex-1 flex items-center gap-2">
                          <div className="flex-1 relative">
                            <div className="h-0.5 bg-dark-200 dark:bg-dark-600 w-full" />
                            <IoAirplaneOutline className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 text-primary-500 bg-white dark:bg-dark-800" />
                          </div>
                          <div className="text-center">
                            <p className="text-sm font-medium text-dark-600 dark:text-dark-300">
                              {formatDuration(itinerary.duration)}
                            </p>
                            <p className="text-xs text-dark-400">
                              {itinerary.segments.length === 1
                                ? 'Direct'
                                : `${itinerary.segments.length - 1} stop${itinerary.segments.length > 2 ? 's' : ''}`}
                            </p>
                          </div>
                          <div className="flex-1 relative">
                            <div className="h-0.5 bg-dark-200 dark:bg-dark-600 w-full" />
                          </div>
                        </div>

                        {/* Arrival */}
                        <div className="text-center md:text-left">
                          <p className="text-xl font-bold text-dark-800 dark:text-white">
                            {formatTime(itinerary.segments[itinerary.segments.length - 1].arrival.at)}
                          </p>
                          <p className="text-sm text-dark-500">
                            {itinerary.segments[itinerary.segments.length - 1].arrival.iataCode}
                          </p>
                        </div>
                      </div>

                      {/* Price & Select */}
                      {itinIndex === 0 && (
                        <div className="md:border-l border-dark-100 dark:border-dark-700 md:pl-6 text-right">
                          <p className="text-2xl font-bold text-primary-500">
                            {flight.price.currency} {parseFloat(flight.price.grandTotal).toLocaleString()}
                          </p>
                          <p className="text-sm text-dark-400 mb-3">per person</p>
                          <Button variant="primary" size="sm">
                            Select
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
