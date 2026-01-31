import { Suspense, lazy } from 'react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import HeroOptimized from '@/components/home/HeroOptimized'
import HeroContent from '@/components/home/HeroContent'

// Lazy load below-fold components for better initial load
const FeaturedDestinations = lazy(() => import('@/components/home/FeaturedDestinations'))
const Features = lazy(() => import('@/components/home/Features'))
const Partners = lazy(() => import('@/components/home/Partners'))

// Loading placeholder for lazy components
function SectionLoader() {
  return (
    <div className="py-20 flex items-center justify-center bg-dark-900">
      <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )
}

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section - Fast CSS-only background */}
      <section className="relative w-full min-h-screen overflow-visible">
        <HeroOptimized />
        <HeroContent />
      </section>

      {/* Partners - Lazy loaded */}
      <Suspense fallback={<SectionLoader />}>
        <Partners />
      </Suspense>

      {/* Featured Destinations - Lazy loaded */}
      <Suspense fallback={<SectionLoader />}>
        <FeaturedDestinations />
      </Suspense>

      {/* Features - Lazy loaded */}
      <Suspense fallback={<SectionLoader />}>
        <Features />
      </Suspense>

      {/* Call to Action */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-primary-600 via-primary-500 to-accent-500 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join millions of travelers who trust PlanE for their adventures.
            Sign up today and get exclusive deals on your first booking.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-primary-600 hover:bg-dark-50 font-semibold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
              Get Started Free
            </button>
            <button className="bg-transparent border-2 border-white text-white hover:bg-white/10 font-semibold py-4 px-8 rounded-xl transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
