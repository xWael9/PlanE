# PlanE Quick Reference

## Color Palette (Hex Codes)

### Primary Blues
```
#0ea5e9 - Primary 500 (Main brand)
#0284c7 - Primary 600 (Dark variant)
#38bdf8 - Primary 400 (Light variant)
#bae6fd - Primary 200 (Very light)
```

### Accent Gold
```
#f59e0b - Accent 400 (Main accent)
#d97706 - Accent 500 (Dark)
#fbbf24 - Accent 300 (Light)
```

### Tropical Colors
```
#047857 - Tropical Green
#14b8a6 - Tropical Teal
#0ea5e9 - Tropical Sky
#0284c7 - Tropical Ocean
```

### Neutrals
```
#fafafa - Neutral 50 (Lightest)
#171717 - Neutral 900 (Darkest)
#737373 - Neutral 500 (Mid gray)
```

## Common Tailwind Classes

### Buttons
```tsx
// Primary
className="px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-2xl font-semibold shadow-elevation-2 hover:shadow-elevation-3"

// Secondary
className="px-8 py-4 bg-white/10 backdrop-blur-md text-white rounded-2xl border border-white/20"

// Ghost
className="px-6 py-3 text-neutral-700 hover:text-primary-600 rounded-xl hover:bg-primary-50"
```

### Cards
```tsx
// Glass Card
className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 shadow-glass"

// Elevated Card
className="bg-white rounded-3xl p-6 shadow-elevation-2 hover:shadow-elevation-3"
```

### Inputs
```tsx
className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
```

### Text
```tsx
// Heading
className="text-4xl lg:text-5xl font-display font-bold text-neutral-900"

// Gradient Text
className="bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-tropical-green"

// Body
className="text-lg text-neutral-600"
```

## Framer Motion Snippets

### Basic Fade In
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
```

### Scroll Reveal
```tsx
<motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
>
```

### Hover Scale
```tsx
<motion.div
  whileHover={{ scale: 1.05, y: -10 }}
  transition={{ duration: 0.3 }}
>
```

### Stagger Children
```tsx
const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

<motion.div variants={container} initial="hidden" animate="visible">
  {items.map(item => (
    <motion.div key={item.id} variants={item}>
  ))}
</motion.div>
```

## Component Templates

### Section Template
```tsx
<section className="py-20 lg:py-32 bg-white">
  <div className="container mx-auto px-4">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center mb-16"
    >
      <h2 className="text-4xl lg:text-5xl font-display font-bold mb-4">
        Section Title
      </h2>
      <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
        Description
      </p>
    </motion.div>

    {/* Content */}
  </div>
</section>
```

### Card Grid Template
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  {items.map((item, index) => (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="card-elevated"
    >
      {/* Card content */}
    </motion.div>
  ))}
</div>
```

## File Locations Quick Map

```
Need to change...                      →  Edit this file:
────────────────────────────────────────────────────────────
Brand colors                           →  tailwind.config.ts
Fonts                                  →  src/app/layout.tsx
Logo                                   →  src/components/Navbar.tsx
Hero background                        →  src/components/Hero3D.tsx
Booking form                           →  src/components/BookingCard.tsx
Navigation links                       →  src/components/Navbar.tsx
Features                               →  src/components/FeaturesSection.tsx
Destinations                           →  src/components/PopularDestinations.tsx
Deals                                  →  src/components/TravelDeals.tsx
Footer links                           →  src/components/Footer.tsx
Global styles                          →  src/app/globals.css
Homepage layout                        →  src/app/page.tsx
```

## Keyboard Shortcuts (Development)

```
Ctrl/Cmd + K                → Quick Open (VS Code)
Ctrl/Cmd + Shift + P        → Command Palette
Ctrl/Cmd + /                → Toggle Comment
Alt + Up/Down               → Move Line
Ctrl/Cmd + D                → Select Next Occurrence
```

## Terminal Commands

```bash
# Development
npm run dev               # Start dev server
npm run build            # Build for production
npm start                # Start production server
npm run lint             # Run ESLint

# Package Management
npm install              # Install dependencies
npm install <package>    # Add new package
npm uninstall <package>  # Remove package
npm update               # Update packages

# Git
git status               # Check status
git add .                # Stage all changes
git commit -m "message"  # Commit changes
git push                 # Push to remote
```

## Environment Variables

Create `.env.local`:

```env
# Mapbox
NEXT_PUBLIC_MAPBOX_TOKEN=your_token_here

# API URLs
NEXT_PUBLIC_API_URL=https://api.yoursite.com

# Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

## Responsive Breakpoints

```css
sm:  640px   /* Small tablets */
md:  768px   /* Tablets */
lg:  1024px  /* Laptops */
xl:  1280px  /* Desktops */
2xl: 1536px  /* Large screens */
```

Usage:
```tsx
className="text-sm md:text-base lg:text-lg xl:text-xl"
```

## Icon Libraries

```tsx
// Feather Icons (via react-icons)
import { FiSearch, FiUser, FiHeart } from 'react-icons/fi';

// Ionicons
import { IoAirplaneOutline, IoBedOutline } from 'react-icons/io5';

// Material Design
import { MdSwapHoriz, MdClose } from 'react-icons/md';
```

Browse all icons: https://react-icons.github.io/react-icons

## Image Optimization

```tsx
import Image from 'next/image';

<Image
  src="/images/photo.jpg"    // or external URL
  alt="Description"
  width={800}                 // Required
  height={600}                // Required
  quality={85}                // 1-100
  priority                    // For above-fold images
  loading="lazy"              // Default for below-fold
  placeholder="blur"          // Show blur while loading
  blurDataURL="data:..."      // Optional blur preview
  className="rounded-2xl"
/>
```

## API Route Template

```typescript
// src/app/api/example/route.ts
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  try {
    const data = await fetchData();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const body = await request.json();
  // Handle POST request
  return NextResponse.json({ success: true });
}
```

## Common TypeScript Types

```typescript
// Component Props
interface ComponentProps {
  title: string;
  description?: string;  // Optional
  onClick: () => void;
  children: React.ReactNode;
}

// State
const [isOpen, setIsOpen] = useState<boolean>(false);
const [data, setData] = useState<DataType[]>([]);

// Events
const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {};
const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {};
```

## Performance Tips

1. **Use Next.js Image** for all images
2. **Dynamic imports** for heavy components
3. **Lazy load** below-fold content
4. **Optimize fonts** with next/font
5. **Minimize bundle** with code splitting
6. **Use React.memo** for expensive components
7. **Debounce** search inputs
8. **Cache API** responses

## SEO Checklist

```typescript
// In each page.tsx
export const metadata: Metadata = {
  title: 'Page Title | PlanE',
  description: 'Page description (150-160 chars)',
  keywords: 'travel, flights, hotels',
  openGraph: {
    title: 'Page Title',
    description: 'Page description',
    images: ['/og-image.jpg'],
  },
};
```

## Deployment Checklist

- [ ] Update `.env.local` variables in hosting platform
- [ ] Test production build locally (`npm run build && npm start`)
- [ ] Optimize images (compress, correct sizes)
- [ ] Add analytics (Google Analytics, Plausible)
- [ ] Set up error tracking (Sentry)
- [ ] Configure custom domain
- [ ] Add SSL certificate
- [ ] Test on real devices
- [ ] Run Lighthouse audit
- [ ] Set up monitoring

## Support & Documentation

- **Next.js**: https://nextjs.org/docs
- **Tailwind**: https://tailwindcss.com/docs
- **Framer Motion**: https://www.framer.com/motion
- **TypeScript**: https://www.typescriptlang.org/docs
- **Stack Overflow**: Tag questions with `nextjs`, `tailwindcss`, `framer-motion`

## Project Stats

```
Components:      7 main components
Lines of Code:   ~2,500
Bundle Size:     ~150KB (estimated)
Dependencies:    12 production
Load Time:       < 2s (optimized)
Lighthouse:      90+ score (target)
```
