# PlanE Component Architecture

Visual guide to understanding how components work together.

## Page Composition Hierarchy

```
┌─────────────────────────────────────────────┐
│              page.tsx (Root)                │
│                                             │
│  ┌───────────────────────────────────────┐ │
│  │           <Navbar />                   │ │
│  │  - Logo & brand                        │ │
│  │  - Navigation links                    │ │
│  │  - User actions                        │ │
│  │  - Mobile menu                         │ │
│  └───────────────────────────────────────┘ │
│                                             │
│  ┌───────────────────────────────────────┐ │
│  │         Hero Section                   │ │
│  │  ┌─────────────────────────────────┐  │ │
│  │  │      <Hero3D />                  │  │ │
│  │  │  - 3D background layers          │  │ │
│  │  │  - Floating elements             │  │ │
│  │  │  - Parallax effects              │  │ │
│  │  └─────────────────────────────────┘  │ │
│  │                                        │ │
│  │  ┌─────────────────────────────────┐  │ │
│  │  │    Hero Content                  │  │ │
│  │  │  - Headline                      │  │ │
│  │  │  - Subtext                       │  │ │
│  │  │                                  │  │ │
│  │  │  ┌───────────────────────────┐  │  │ │
│  │  │  │  <BookingCard />          │  │  │ │
│  │  │  │  - Tab navigation         │  │  │ │
│  │  │  │  - Form fields            │  │  │ │
│  │  │  │  - Search button          │  │  │ │
│  │  │  └───────────────────────────┘  │  │ │
│  │  └─────────────────────────────────┘  │ │
│  └───────────────────────────────────────┘ │
│                                             │
│  ┌───────────────────────────────────────┐ │
│  │    <FeaturesSection />                 │ │
│  │  - Section header                      │ │
│  │  - Feature cards grid (6 items)        │ │
│  │  - Icon + title + description          │ │
│  └───────────────────────────────────────┘ │
│                                             │
│  ┌───────────────────────────────────────┐ │
│  │  <PopularDestinations />               │ │
│  │  - Section header                      │ │
│  │  - Destination cards grid (6 items)    │ │
│  │  - Image + overlay + info + CTA        │ │
│  │  - View all button                     │ │
│  └───────────────────────────────────────┘ │
│                                             │
│  ┌───────────────────────────────────────┐ │
│  │      <TravelDeals />                   │ │
│  │  - Section header                      │ │
│  │  - Deal cards grid (3 items)           │ │
│  │  - Newsletter signup section           │ │
│  └───────────────────────────────────────┘ │
│                                             │
│  ┌───────────────────────────────────────┐ │
│  │         <Footer />                     │ │
│  │  - Brand info                          │ │
│  │  - Links columns (4 sections)          │ │
│  │  - Newsletter signup                   │ │
│  │  - Social links                        │ │
│  │  - Copyright                           │ │
│  └───────────────────────────────────────┘ │
└─────────────────────────────────────────────┘
```

## Component Data Flow

### Navbar Component

```
Navbar
├── State
│   ├── isScrolled (boolean)
│   │   └── Updates on window scroll
│   └── isMobileMenuOpen (boolean)
│       └── Toggle on menu button click
│
├── Props
│   └── None (stateless regarding parent)
│
└── Behavior
    ├── On scroll > 50px
    │   └── Change background & text colors
    ├── On menu button click
    │   └── Toggle mobile menu
    └── On nav link click
        └── Smooth scroll to section
```

### Hero3D Component

```
Hero3D
├── Animations
│   ├── Parallax layers (3 layers)
│   │   ├── Layer 1: Far mountains (translateZ: -100px)
│   │   ├── Layer 2: Mid mountains (translateZ: -50px)
│   │   └── Layer 3: Front hills (translateZ: 0px)
│   │
│   ├── Floating clouds (5 elements)
│   │   └── Move in X & Y (8s cycle)
│   │
│   ├── Tropical elements (4 elements)
│   │   └── Float & rotate (6s cycle)
│   │
│   └── Particles (30 elements)
│       └── Rise up, fade in/out
│
└── Scroll Effects
    ├── opacity: 1 → 0
    ├── scale: 1 → 1.2
    └── y: 0 → 200
```

### BookingCard Component

```
BookingCard
├── State
│   ├── activeTab ('flights' | 'hotels' | 'cars' | 'transfers' | 'tourism')
│   └── tripType ('roundtrip' | 'oneway')
│
├── Structure
│   ├── Tab Navigation (5 tabs)
│   │   └── Animated indicator follows active tab
│   │
│   └── Form Content (conditional based on activeTab)
│       ├── FlightBookingForm
│       │   ├── From input
│       │   ├── To input
│       │   ├── Swap button
│       │   ├── Departure date
│       │   ├── Return date (if roundtrip)
│       │   ├── Passengers selector
│       │   └── Search button
│       │
│       ├── HotelBookingForm
│       ├── CarBookingForm
│       ├── TransferBookingForm
│       └── TourismBookingForm
│
└── Animations
    ├── Tab switch: Fade out → Fade in (300ms)
    └── Form fields: Stagger appear on mount
```

## Animation Flow Diagram

### Page Load Sequence

```
Time (ms)    Component              Animation
─────────────────────────────────────────────────────
0            Navbar                 Slide down from top
                                    (duration: 800ms)

200          Hero3D Background      Fade in layers
                                    Layer 1 → Layer 2 → Layer 3
                                    (stagger: 200ms each)

400          Hero Headline          Slide up + fade in
                                    (duration: 600ms)

600          Hero Subtext           Fade in
                                    (duration: 800ms)

800          BookingCard            Scale in
                                    (duration: 500ms)

─── User scrolls down ───

On scroll    FeaturesSection        Reveal when in viewport
                                    Stagger children (100ms)
                                    Each card: slide up + fade

On scroll    PopularDestinations    Reveal when in viewport
                                    Stagger children (100ms)
                                    Each card: slide up + fade

On scroll    TravelDeals            Reveal when in viewport
                                    Deal cards stagger
                                    Newsletter section fades in
```

### Hover Interaction Flow

```
User Action          →    Component Response
─────────────────────────────────────────────────

Hover on card        →    ├─ Translate Y: -10px
                          ├─ Shadow: Increase elevation
                          └─ Image: Scale 1.1x

Hover on button      →    ├─ Scale: 1.05x
                          └─ Shadow: Increase elevation

Hover on feature     →    ├─ Card lift: -10px
                          ├─ Icon rotate: 5deg
                          └─ Glow effect appears

Click on button      →    ├─ Scale: 0.95x
                          └─ Ripple effect (optional)
```

## State Management

### Component State (Local)

```
Navbar
└── useState
    ├── isScrolled: boolean
    └── isMobileMenuOpen: boolean

BookingCard
└── useState
    ├── activeTab: BookingTab
    ├── tripType: 'roundtrip' | 'oneway'
    └── formData: object (ready to implement)

SearchResults (to be implemented)
└── useState
    ├── results: array
    ├── loading: boolean
    └── error: string | null
```

### Global State (Future)

```
Context/Redux Store (suggested structure)
├── user
│   ├── isAuthenticated
│   ├── profile
│   └── preferences
├── booking
│   ├── searchParams
│   ├── selectedFlight
│   └── passengers
└── ui
    ├── theme (light/dark)
    └── language
```

## Styling Architecture

### Tailwind Utility Classes

```
Component Level
├── Layout
│   ├── Container: "container mx-auto px-4"
│   ├── Grid: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
│   └── Flex: "flex items-center justify-between"
│
├── Spacing
│   ├── Padding: "p-6 lg:p-8"
│   ├── Margin: "mb-6 lg:mb-8"
│   └── Gap: "space-y-4" or "gap-4"
│
├── Typography
│   ├── Headings: "text-4xl lg:text-5xl font-display font-bold"
│   ├── Body: "text-lg text-neutral-600"
│   └── Gradient: "bg-clip-text text-transparent bg-gradient-to-r"
│
├── Colors
│   ├── Background: "bg-white" or "bg-primary-500"
│   ├── Text: "text-neutral-900" or "text-white"
│   └── Border: "border border-neutral-200"
│
├── Effects
│   ├── Glass: "backdrop-blur-xl bg-white/10 border-white/20"
│   ├── Shadow: "shadow-elevation-2 hover:shadow-elevation-3"
│   └── Rounded: "rounded-2xl" or "rounded-3xl"
│
└── Responsive
    ├── Breakpoint: "hidden lg:flex"
    └── Size: "w-full lg:w-1/2"
```

### Custom CSS Classes

```
globals.css
├── Utilities
│   ├── .glass
│   ├── .glass-strong
│   ├── .glass-subtle
│   ├── .text-gradient
│   └── .text-gradient-gold
│
├── Components
│   ├── .btn-primary
│   ├── .btn-secondary
│   ├── .btn-ghost
│   ├── .input-glass
│   ├── .card-glass
│   └── .card-elevated
│
└── Animations
    ├── .parallax-float
    ├── .parallax-float-slow
    └── .shimmer
```

## Responsive Breakpoints

```
Screen Size          Breakpoint    Layout
────────────────────────────────────────────
Mobile (Portrait)    < 640px       ├─ Single column
                                   ├─ Stacked navigation
                                   └─ Full-width cards

Mobile (Landscape)   640px - 767px ├─ Single column
Tablet (Portrait)                  ├─ 2-column grid
                                   └─ Larger touch targets

Tablet (Landscape)   768px - 1023px├─ 2-column grid
                                   ├─ Side-by-side nav
                                   └─ Medium cards

Laptop               1024px - 1279px├─ 3-column grid
                                    ├─ Full desktop nav
                                    └─ Hover effects

Desktop              1280px+        ├─ 3-4 column grid
Large Screen                        ├─ Max-width container
                                    └─ Enhanced spacing
```

## Performance Optimization

### Component Lazy Loading

```
Future optimization (when needed):
├── Dynamic imports
│   ├── const MapView = dynamic(() => import('./MapView'))
│   ├── const LottieAnimation = dynamic(() => import('./Lottie'))
│   └── const HeavyComponent = dynamic(() => import('./Heavy'))
│
├── Viewport-based loading
│   └── Only load when scrolled into view
│
└── Code splitting
    └── Separate bundles per route
```

### Image Optimization

```
Next.js Image Component
├── Automatic format selection (WebP/AVIF)
├── Lazy loading by default
├── Responsive srcset generation
├── Blur placeholder support
└── CDN optimization (on Vercel)
```

## Integration Points (Ready to Implement)

```
API Integration Points
├── /api/flights/search
│   └── BookingCard → Search button
│
├── /api/hotels/search
│   └── BookingCard → Search button
│
├── /api/destinations/featured
│   └── PopularDestinations → Data fetch
│
├── /api/deals/active
│   └── TravelDeals → Data fetch
│
└── /api/newsletter/subscribe
    └── Footer/TravelDeals → Email form
```

## File Dependencies

```
Dependency Graph
├── page.tsx
│   ├── → Navbar.tsx
│   │   └── → react-icons
│   │   └── → framer-motion
│   │
│   ├── → Hero3D.tsx
│   │   └── → framer-motion
│   │
│   ├── → BookingCard.tsx
│   │   └── → react-icons
│   │   └── → framer-motion
│   │
│   ├── → FeaturesSection.tsx
│   │   └── → react-icons
│   │   └── → framer-motion
│   │
│   ├── → PopularDestinations.tsx
│   │   └── → react-icons
│   │   └── → framer-motion
│   │
│   ├── → TravelDeals.tsx
│   │   └── → react-icons
│   │   └── → framer-motion
│   │
│   └── → Footer.tsx
│       └── → react-icons
│       └── → framer-motion
│
├── globals.css
│   └── → tailwindcss
│
└── tailwind.config.ts
    └── → Design system tokens
```

## Build Output Structure

```
After 'npm run build':

.next/
├── static/
│   ├── chunks/          # Code-split bundles
│   ├── css/             # Compiled CSS
│   └── media/           # Optimized images
│
├── server/
│   └── pages/           # Server-rendered pages
│
└── cache/               # Build cache
```

## Best Practices Applied

### Component Organization
✅ One component per file
✅ Clear naming convention
✅ Logical file structure
✅ TypeScript for type safety

### Performance
✅ Lazy load animations (viewport-based)
✅ CSS transforms for animations
✅ Optimize re-renders with React.memo (when needed)
✅ Code splitting ready

### Accessibility
✅ Semantic HTML elements
✅ Keyboard navigation support
✅ Focus indicators
✅ ARIA labels (ready to add)

### Code Quality
✅ Consistent formatting
✅ Descriptive variable names
✅ Comments for complex logic
✅ Reusable utilities

## Testing Strategy (Suggested)

```
Testing Pyramid
├── Unit Tests
│   ├── Utility functions
│   ├── Component rendering
│   └── Animation variants
│
├── Integration Tests
│   ├── Form submissions
│   ├── Tab switching
│   └── Navigation flow
│
└── E2E Tests
    ├── Complete booking flow
    ├── Search functionality
    └── Mobile responsiveness
```

This architecture supports:
- Easy maintenance
- Simple customization
- Scalable structure
- Performance optimization
- Future enhancements
