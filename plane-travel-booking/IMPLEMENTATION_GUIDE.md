# PlanE Implementation Guide

Step-by-step guide to set up and customize the PlanE travel booking platform.

## Quick Start

### 1. Initial Setup

```bash
# Navigate to project directory
cd plane-travel-booking

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the homepage.

### 2. Project Structure Overview

```
plane-travel-booking/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with fonts
│   │   ├── page.tsx             # Homepage composition
│   │   └── globals.css          # Global styles & utilities
│   └── components/
│       ├── Navbar.tsx           # Navigation bar
│       ├── Hero3D.tsx           # 3D animated hero
│       ├── BookingCard.tsx      # Booking form with tabs
│       ├── FeaturesSection.tsx  # Features grid
│       ├── PopularDestinations.tsx  # Destinations
│       ├── TravelDeals.tsx      # Deals section
│       └── Footer.tsx           # Footer
├── tailwind.config.ts           # Design system config
├── next.config.mjs              # Next.js settings
├── package.json                 # Dependencies
├── DESIGN_SYSTEM.md             # Design documentation
└── ANIMATION_GUIDE.md           # Animation reference
```

## Customization Guide

### Color Scheme Customization

**Location**: `tailwind.config.ts`

```typescript
// Change primary brand color
primary: {
  500: '#0ea5e9',  // Change this to your brand color
  // Auto-generate shades using tools like:
  // - https://uicolors.app
  // - https://tailwindshades.com
}

// Change accent color
accent: {
  400: '#f59e0b',  // Your accent color
}
```

**Quick color palette generators**:
- UI Colors: https://uicolors.app
- Tailwind Shades: https://tailwindshades.com
- Coolors: https://coolors.co

### Typography Customization

**Option 1: Use Google Fonts** (Current setup)

Edit `src/app/layout.tsx`:

```typescript
// Replace with your chosen fonts
<link
  href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Montserrat:wght@300;400;500;600;700&display=swap"
  rel="stylesheet"
/>
```

Update `tailwind.config.ts`:

```typescript
fontFamily: {
  sans: ['Poppins', 'system-ui', 'sans-serif'],
  display: ['Montserrat', 'system-ui', 'sans-serif'],
}
```

**Option 2: Use Local Fonts**

1. Add font files to `/public/fonts/`
2. Update `src/app/globals.css`:

```css
@font-face {
  font-family: 'YourFont';
  src: url('/fonts/YourFont.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
}
```

### Logo Customization

**Location**: `src/components/Navbar.tsx`

Replace the airplane icon with your logo:

```typescript
// Current:
<IoAirplaneSharp className="text-3xl text-primary-600" />

// Replace with image:
<Image
  src="/logo.svg"
  alt="PlanE Logo"
  width={40}
  height={40}
  className="text-primary-600"
/>

// Or custom SVG:
<svg width="40" height="40" viewBox="0 0 40 40">
  {/* Your logo SVG path */}
</svg>
```

### Hero Background Customization

**Location**: `src/components/Hero3D.tsx`

**Option 1: Change gradient colors**

```typescript
// Line 23-24
className="absolute inset-0 bg-gradient-to-br from-[YOUR_COLOR] via-[YOUR_COLOR] to-[YOUR_COLOR]"
```

**Option 2: Use background image**

```typescript
<div
  className="absolute inset-0 bg-cover bg-center"
  style={{
    backgroundImage: 'url(/images/hero-bg.jpg)',
  }}
/>
<div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/60" />
```

**Option 3: Use video background**

```typescript
<video
  autoPlay
  loop
  muted
  playsInline
  className="absolute inset-0 w-full h-full object-cover"
>
  <source src="/videos/hero-bg.mp4" type="video/mp4" />
</video>
```

### Destination Images

**Location**: `src/components/PopularDestinations.tsx`

Replace Unsplash URLs with your own images:

```typescript
const destinations = [
  {
    city: 'Paris',
    country: 'France',
    image: '/images/destinations/paris.jpg',  // Use local images
    // or keep Unsplash for quick testing
    image: 'https://images.unsplash.com/photo-ID?w=800&q=80',
  },
];
```

**Optimize images**:
1. Use Next.js Image component for automatic optimization
2. Serve WebP format
3. Implement lazy loading
4. Use appropriate sizes (800x600px recommended)

## Adding New Features

### 1. Add New Booking Tab

**Location**: `src/components/BookingCard.tsx`

```typescript
// Step 1: Add to tabs array
const tabs = [
  // ... existing tabs
  {
    id: 'activities' as BookingTab,
    label: 'Activities',
    icon: IoTicketOutline
  },
];

// Step 2: Create booking form component
const ActivityBookingForm = () => (
  <div className="space-y-6">
    {/* Your form fields */}
  </div>
);

// Step 3: Add to conditional rendering
{activeTab === 'activities' && <ActivityBookingForm />}
```

### 2. Add New Section to Homepage

**Location**: `src/app/page.tsx`

```typescript
import YourNewSection from '@/components/YourNewSection';

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      {/* ... existing sections ... */}

      {/* Add your new section */}
      <YourNewSection />

      <Footer />
    </main>
  );
}
```

**Create the component**: `src/components/YourNewSection.tsx`

```typescript
'use client';

import { motion } from 'framer-motion';

const YourNewSection = () => {
  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-display font-bold mb-4">
            Your Section Title
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Your description
          </p>
        </motion.div>

        {/* Your content */}
      </div>
    </section>
  );
};

export default YourNewSection;
```

### 3. Add Navigation Links

**Location**: `src/components/Navbar.tsx`

```typescript
const navLinks = [
  { name: 'Flights', href: '#flights' },
  { name: 'Hotels', href: '#hotels' },
  { name: 'Packages', href: '#packages' },
  { name: 'Deals', href: '#deals' },
  // Add new links:
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];
```

### 4. Create New Pages

**Create**: `src/app/about/page.tsx`

```typescript
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function AboutPage() {
  return (
    <main>
      <Navbar />

      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-display font-bold mb-8">
            About PlanE
          </h1>
          {/* Your content */}
        </div>
      </section>

      <Footer />
    </main>
  );
}
```

## Integrations

### 1. Mapbox Integration

**Install**:
```bash
npm install react-map-gl mapbox-gl
```

**Setup**:
1. Get API key from [mapbox.com](https://mapbox.com)
2. Create `.env.local`:
```
NEXT_PUBLIC_MAPBOX_TOKEN=your_token_here
```

**Usage**: Create `src/components/MapView.tsx`

```typescript
'use client';

import Map, { Marker } from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

export default function MapView() {
  return (
    <Map
      mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
      initialViewState={{
        longitude: -74.5,
        latitude: 40,
        zoom: 9
      }}
      style={{ width: '100%', height: 400 }}
      mapStyle="mapbox://styles/mapbox/streets-v12"
    >
      <Marker longitude={-74.5} latitude={40} />
    </Map>
  );
}
```

### 2. Lottie Animations

**Create**: `src/components/LoadingAnimation.tsx`

```typescript
'use client';

import Lottie from 'lottie-react';

// Option 1: Import local JSON
import flightAnimation from '@/animations/flight.json';

export default function LoadingAnimation() {
  return (
    <Lottie
      animationData={flightAnimation}
      loop={true}
      className="w-64 h-64"
    />
  );
}

// Option 2: Fetch from URL
export function DynamicLottie({ url }: { url: string }) {
  const [animationData, setAnimationData] = useState(null);

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(setAnimationData);
  }, [url]);

  if (!animationData) return <div>Loading...</div>;

  return <Lottie animationData={animationData} />;
}
```

**Where to find Lottie files**:
- LottieFiles: https://lottiefiles.com
- IconScout: https://iconscout.com/lottie-animations

**Recommended animations**:
1. Flight loading: https://lottiefiles.com/search?q=airplane
2. Success: https://lottiefiles.com/search?q=success
3. Location: https://lottiefiles.com/search?q=location

### 3. Form Validation with React Hook Form

**Install**:
```bash
npm install react-hook-form zod @hookform/resolvers
```

**Example**: Enhanced booking form

```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

const schema = z.object({
  from: z.string().min(2, 'Required'),
  to: z.string().min(2, 'Required'),
  departure: z.string(),
  passengers: z.string(),
});

type FormData = z.infer<typeof schema>;

export function BookingForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
    // Handle form submission
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('from')} placeholder="From" />
      {errors.from && <span>{errors.from.message}</span>}

      {/* Other fields */}

      <button type="submit">Search</button>
    </form>
  );
}
```

### 4. API Integration

**Create**: `src/lib/api.ts`

```typescript
// Example: Flight search API
export async function searchFlights(params: {
  from: string;
  to: string;
  date: string;
}) {
  const response = await fetch('/api/flights/search', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });

  if (!response.ok) throw new Error('Failed to search flights');

  return response.json();
}
```

**Create API route**: `src/app/api/flights/search/route.ts`

```typescript
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();

  // Call external API or database
  const results = await externalFlightAPI.search(body);

  return NextResponse.json(results);
}
```

**Use in component**:

```typescript
'use client';

import { useState } from 'react';
import { searchFlights } from '@/lib/api';

export function FlightSearch() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);

  const handleSearch = async (params) => {
    setLoading(true);
    try {
      const data = await searchFlights(params);
      setResults(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {loading ? <LoadingAnimation /> : <ResultsList results={results} />}
    </div>
  );
}
```

## Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin your-repo-url
git push -u origin main
```

2. **Deploy**:
   - Visit [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel auto-detects Next.js
   - Click "Deploy"

3. **Environment Variables**:
   - Add any API keys in Vercel dashboard
   - Settings → Environment Variables

### Deploy to Netlify

```bash
npm run build
```

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Deploy:
```bash
netlify deploy --prod
```

### Custom Server Deployment

**Build**:
```bash
npm run build
```

**Start**:
```bash
npm start
```

**Requirements**:
- Node.js 18+ installed
- Process manager (PM2 recommended)

```bash
# Install PM2
npm install -g pm2

# Start app
pm2 start npm --name "plane" -- start

# Monitor
pm2 logs plane
```

## Performance Optimization

### 1. Image Optimization

**Use Next.js Image component**:

```typescript
import Image from 'next/image';

<Image
  src="/images/destination.jpg"
  alt="Destination"
  width={800}
  height={600}
  quality={85}
  loading="lazy"
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..."
/>
```

### 2. Code Splitting

**Dynamic imports**:

```typescript
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('@/components/HeavyComponent'), {
  loading: () => <LoadingSpinner />,
  ssr: false // Disable server-side rendering if needed
});
```

### 3. Font Optimization

Already implemented with `next/font`:

```typescript
// src/app/layout.tsx
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  preload: true,
});
```

### 4. Bundle Analysis

```bash
# Install analyzer
npm install @next/bundle-analyzer

# Add to next.config.mjs
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer(nextConfig);

# Analyze
ANALYZE=true npm run build
```

## Testing

### Unit Testing with Jest

**Install**:
```bash
npm install -D jest @testing-library/react @testing-library/jest-dom
```

**Create**: `jest.config.js`

```javascript
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
};
```

**Example test**: `src/components/__tests__/Navbar.test.tsx`

```typescript
import { render, screen } from '@testing-library/react';
import Navbar from '../Navbar';

describe('Navbar', () => {
  it('renders logo', () => {
    render(<Navbar />);
    expect(screen.getByText(/PlanE/i)).toBeInTheDocument();
  });
});
```

### E2E Testing with Playwright

```bash
npm install -D @playwright/test

# Run tests
npx playwright test
```

## Troubleshooting

### Common Issues

**1. Hydration Errors**
```
Error: Hydration failed because the initial UI does not match
```
**Solution**: Ensure client-only code uses `'use client'` directive

**2. Module Not Found**
```
Cannot find module '@/components/...'
```
**Solution**: Check `tsconfig.json` paths configuration

**3. Framer Motion Errors**
```
Warning: React does not recognize the `xyz` prop
```
**Solution**: Update Framer Motion to latest version

**4. Build Errors**
```
Type error: Property does not exist
```
**Solution**: Add proper TypeScript types or use `// @ts-ignore`

## Support Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Framer Motion**: https://www.framer.com/motion
- **React Icons**: https://react-icons.github.io/react-icons

## Next Steps

1. **Customize branding** (colors, fonts, logo)
2. **Add real content** (destinations, deals)
3. **Integrate APIs** (flight search, hotels)
4. **Add authentication** (user accounts)
5. **Implement booking flow** (checkout, payments)
6. **Add analytics** (Google Analytics, Mixpanel)
7. **SEO optimization** (meta tags, sitemap)
8. **Accessibility audit** (WCAG compliance)
9. **Performance testing** (Lighthouse)
10. **Launch marketing site**
