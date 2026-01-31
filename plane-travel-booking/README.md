# PlanE - Premium Travel Booking Platform

A stunning, modern travel booking platform built with Next.js 14, featuring immersive 3D animations, glassmorphism design, and premium user experience.

## Features

- **3D Animated Hero Section** - Immersive parallax background with tropical/landscape-inspired animations
- **Glassmorphism Design** - Modern glass effect UI with backdrop blur
- **Multi-Service Booking** - Air Tickets, Hotels, Car Rentals, Transfers, and Tourism packages
- **Smooth Animations** - Powered by Framer Motion for fluid transitions
- **Fully Responsive** - Mobile-first design approach
- **Premium Color Palette** - Carefully selected colors for a luxury travel brand
- **Micro-interactions** - Delightful hover effects and loading states

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Advanced animations
- **React Icons** - Icon library
- **Lottie React** - Micro-animations (ready for integration)
- **Mapbox GL** - Interactive maps (ready for integration)

## Color Palette

### Primary (Brand Blue)
- `#0ea5e9` - Main brand color
- `#0284c7` - Dark variant
- `#38bdf8` - Light variant

### Accent (Warm Gold)
- `#f59e0b` - Accent color for CTAs and highlights
- `#d97706` - Dark variant

### Tropical Theme
- `#047857` - Tropical green
- `#14b8a6` - Tropical teal
- `#0ea5e9` - Tropical sky

### Neutral
- Full grayscale palette from `#fafafa` to `#0a0a0a`

## Typography

- **Display Font**: Clash Display (Headings and hero text)
- **Body Font**: Inter (Body text and UI)
- **Mono Font**: JetBrains Mono (Code and monospace elements)

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
plane-travel-booking/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with fonts
│   │   ├── page.tsx             # Homepage
│   │   └── globals.css          # Global styles
│   └── components/
│       ├── Navbar.tsx           # Navigation bar
│       ├── Hero3D.tsx           # 3D animated hero section
│       ├── BookingCard.tsx      # Main booking form with tabs
│       ├── FeaturesSection.tsx  # Features/benefits section
│       ├── PopularDestinations.tsx  # Destinations grid
│       ├── TravelDeals.tsx      # Deals and newsletter
│       └── Footer.tsx           # Footer with links
├── tailwind.config.ts           # Tailwind configuration
├── next.config.mjs              # Next.js configuration
└── package.json                 # Dependencies
```

## Component Overview

### Hero3D
- Parallax 3D background with layered mountains/landscapes
- Floating clouds and tropical elements
- Animated particles
- Gradient overlays for depth
- Responsive scroll animations

### BookingCard
- Glassmorphism floating card
- 5 booking types with animated tabs
- Form validation ready
- Smooth transitions between forms
- Mobile-optimized layout

### Navbar
- Sticky header with scroll effects
- Transforms from transparent to solid on scroll
- Mobile menu with animations
- Smooth logo animations

### FeaturesSection
- Grid of 6 key features
- Icon animations on hover
- Gradient backgrounds
- Staggered reveal animations

### PopularDestinations
- Image cards with hover effects
- Gradient overlays
- Price display
- Zoom animations on hover

### TravelDeals
- Deal countdown timers
- Progress bars for claimed deals
- Newsletter signup section
- Limited-time offer badges

## Suggested Lottie Animations

Add these Lottie animations to enhance the user experience:

1. **Loading States**:
   - Flight taking off animation
   - Search/loading spinner

2. **Success States**:
   - Booking confirmation checkmark
   - Travel bag packing animation

3. **Micro-interactions**:
   - Airplane flying path
   - Location pin drop
   - Calendar flip

4. **Empty States**:
   - No results found animation
   - Search suggestions

### How to Add Lottie

```tsx
import Lottie from 'lottie-react';
import animationData from './animation.json';

<Lottie
  animationData={animationData}
  loop={true}
  className="w-64 h-64"
/>
```

## Framer Motion Variants Reference

Common animation patterns used in the project:

```typescript
// Fade in from bottom
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

// Stagger children
const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

// Scale in
const scaleIn = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: { scale: 1, opacity: 1 }
};
```

## Mapbox Integration

To integrate Mapbox for interactive maps:

1. Get your Mapbox access token from [mapbox.com](https://mapbox.com)

2. Add to `.env.local`:
```
NEXT_PUBLIC_MAPBOX_TOKEN=your_token_here
```

3. Example usage:
```tsx
import Map from 'react-map-gl';

<Map
  mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
  initialViewState={{
    longitude: -74.5,
    latitude: 40,
    zoom: 9
  }}
  mapStyle="mapbox://styles/mapbox/streets-v12"
/>
```

## Performance Optimizations

- Image optimization with Next.js Image component (ready to implement)
- Code splitting with dynamic imports
- CSS-in-JS with Tailwind for minimal bundle size
- Framer Motion animations use GPU acceleration
- Lazy loading for below-fold content

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

- [ ] Add search functionality with real API integration
- [ ] Implement user authentication
- [ ] Add booking confirmation flow
- [ ] Integrate payment gateway
- [ ] Add user reviews and ratings
- [ ] Implement saved favorites
- [ ] Add multi-language support
- [ ] Implement dark mode
- [ ] Add accessibility improvements (ARIA labels)
- [ ] PWA support for offline functionality

## License

MIT License - feel free to use this project for your own purposes.

## Credits

- Design inspiration: Modern travel booking platforms
- Images: Unsplash
- Icons: React Icons (Feather Icons, Ionicons)
- Fonts: Google Fonts
