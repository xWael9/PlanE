import type { Metadata } from 'next'
import { Inter, Outfit } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'PlanE - Your Journey Starts Here',
  description: 'Discover amazing travel deals on flights, hotels, and car rentals. Book your next adventure with PlanE - the smartest way to travel.',
  keywords: ['travel', 'flights', 'hotels', 'booking', 'vacation', 'car rental', 'travel deals'],
  authors: [{ name: 'PlanE' }],
  openGraph: {
    title: 'PlanE - Your Journey Starts Here',
    description: 'Discover amazing travel deals on flights, hotels, and car rentals.',
    type: 'website',
    locale: 'en_US',
    siteName: 'PlanE',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PlanE - Your Journey Starts Here',
    description: 'Discover amazing travel deals on flights, hotels, and car rentals.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="font-sans bg-white dark:bg-dark-900 text-dark-800 dark:text-white min-h-screen">
        {children}
      </body>
    </html>
  )
}
