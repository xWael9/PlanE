import Hero3D from '@/components/Hero3D';
import Navbar from '@/components/Navbar';
import BookingCard from '@/components/BookingCard';
import FeaturesSection from '@/components/FeaturesSection';
import PopularDestinations from '@/components/PopularDestinations';
import TravelDeals from '@/components/TravelDeals';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navbar />

      {/* Hero Section with 3D Background */}
      <section className="relative min-h-screen">
        <Hero3D />
        <div className="relative z-10 container mx-auto px-4 pt-32 pb-20">
          <div className="max-w-7xl mx-auto">
            {/* Hero Content */}
            <div className="text-center mb-12 lg:mb-16">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6 animate-slide-up">
                Discover Your Next
                <span className="block text-gradient-gold mt-2">Adventure</span>
              </h1>
              <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto animate-fade-in">
                Premium travel experiences at your fingertips. Book flights, hotels, and more with exclusive deals.
              </p>
            </div>

            {/* Booking Card */}
            <div className="animate-scale-in">
              <BookingCard />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <FeaturesSection />

      {/* Popular Destinations */}
      <PopularDestinations />

      {/* Travel Deals */}
      <TravelDeals />

      {/* Footer */}
      <Footer />
    </main>
  );
}
