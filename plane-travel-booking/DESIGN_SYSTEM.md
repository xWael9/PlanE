# PlanE Design System

## Brand Identity

### Brand Values
- **Premium** - High-quality service and attention to detail
- **Trustworthy** - Secure, reliable booking experience
- **Modern** - Cutting-edge technology and design
- **Global** - Connecting travelers worldwide

### Voice & Tone
- Confident but approachable
- Professional yet friendly
- Aspirational and inspirational
- Clear and concise

## Color System

### Primary Palette

#### Brand Blue (Primary)
```css
--primary-50: #f0f9ff
--primary-100: #e0f2fe
--primary-200: #bae6fd
--primary-300: #7dd3fc
--primary-400: #38bdf8
--primary-500: #0ea5e9  /* Main brand color */
--primary-600: #0284c7
--primary-700: #0369a1
--primary-800: #075985
--primary-900: #0c4a6e
```

**Usage**: Primary actions, links, brand elements, navigation highlights

#### Warm Gold (Accent)
```css
--accent-50: #fef3c7
--accent-100: #fde68a
--accent-200: #fcd34d
--accent-300: #fbbf24
--accent-400: #f59e0b  /* Main accent color */
--accent-500: #d97706
--accent-600: #b45309
```

**Usage**: CTAs, highlights, special offers, badges, premium features

### Secondary Palette

#### Tropical Theme
```css
--tropical-green: #047857
--tropical-teal: #14b8a6
--tropical-sky: #0ea5e9
--tropical-ocean: #0284c7
```

**Usage**: Hero backgrounds, destination cards, illustrations, overlays

#### Neutral Grays
```css
--neutral-50: #fafafa
--neutral-100: #f5f5f5
--neutral-200: #e5e5e5
--neutral-300: #d4d4d4
--neutral-400: #a3a3a3
--neutral-500: #737373
--neutral-600: #525252
--neutral-700: #404040
--neutral-800: #262626
--neutral-900: #171717
```

**Usage**: Text, borders, backgrounds, UI elements

### Semantic Colors

#### Success
- Default: `#10b981`
- Light: `#34d399`
- Dark: `#059669`

**Usage**: Booking confirmations, success messages, verified badges

#### Error
- Default: `#ef4444`
- Light: `#f87171`
- Dark: `#dc2626`

**Usage**: Error messages, warnings, required fields

#### Info
- Default: `#3b82f6`
- Light: `#60a5fa`
- Dark: `#2563eb`

**Usage**: Informational messages, tooltips, help text

## Typography

### Font Families

#### Display Font - Clash Display
```css
font-family: 'Clash Display', system-ui, sans-serif;
```
**Usage**:
- Hero headings
- Section titles
- Large display text
- Marketing content

**Weights**: 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold)

#### Body Font - Inter
```css
font-family: 'Inter', system-ui, sans-serif;
```
**Usage**:
- Body text
- UI elements
- Form labels
- Navigation items

**Weights**: 300 (Light), 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold), 800 (Extrabold), 900 (Black)

#### Monospace Font - JetBrains Mono
```css
font-family: 'JetBrains Mono', monospace;
```
**Usage**:
- Code snippets
- Booking references
- Technical data

**Weights**: 400 (Regular), 500 (Medium), 600 (Semibold)

### Type Scale

```css
/* Display Sizes */
display-1: 5rem (80px)    /* Hero headlines */
display-2: 4rem (64px)    /* Major section headers */
display-3: 3rem (48px)    /* Sub-section headers */

/* Heading Sizes */
h1: 2.5rem (40px)
h2: 2rem (32px)
h3: 1.5rem (24px)
h4: 1.25rem (20px)
h5: 1.125rem (18px)
h6: 1rem (16px)

/* Body Sizes */
body-xl: 1.25rem (20px)
body-lg: 1.125rem (18px)
body: 1rem (16px)
body-sm: 0.875rem (14px)
body-xs: 0.75rem (12px)
```

### Line Heights
- Display text: 1.1 - 1.2
- Headings: 1.3 - 1.4
- Body text: 1.5 - 1.6
- UI elements: 1.2 - 1.3

### Letter Spacing
- Display text: -0.02em (tighter)
- Headings: -0.01em (slightly tight)
- Body text: 0em (normal)
- All caps: 0.05em (wider)

## Spacing System

### Base Unit: 4px

```css
spacing-1: 0.25rem (4px)
spacing-2: 0.5rem (8px)
spacing-3: 0.75rem (12px)
spacing-4: 1rem (16px)
spacing-5: 1.25rem (20px)
spacing-6: 1.5rem (24px)
spacing-8: 2rem (32px)
spacing-10: 2.5rem (40px)
spacing-12: 3rem (48px)
spacing-16: 4rem (64px)
spacing-20: 5rem (80px)
spacing-24: 6rem (96px)
spacing-32: 8rem (128px)
```

### Layout Guidelines
- Container max-width: 1280px (7xl)
- Content max-width: 672px (prose)
- Section padding (desktop): 80px - 128px
- Section padding (mobile): 40px - 64px
- Card padding: 24px - 48px
- Component spacing: 16px - 32px

## Border Radius

```css
none: 0
sm: 0.125rem (2px)
base: 0.25rem (4px)
md: 0.375rem (6px)
lg: 0.5rem (8px)
xl: 0.75rem (12px)
2xl: 1rem (16px)
3xl: 1.5rem (24px)
4xl: 2rem (32px)
5xl: 2.5rem (40px)
full: 9999px
```

**Usage**:
- Buttons: `rounded-xl` to `rounded-2xl`
- Cards: `rounded-2xl` to `rounded-3xl`
- Input fields: `rounded-xl`
- Badges: `rounded-full`
- Images: `rounded-2xl` or `rounded-3xl`

## Shadows

### Elevation System

```css
/* Glass Effect Shadows */
shadow-glass: 0 8px 32px 0 rgba(31, 38, 135, 0.15)
shadow-glass-lg: 0 16px 48px 0 rgba(31, 38, 135, 0.2)

/* Standard Elevation */
shadow-elevation-1: 0 2px 8px rgba(0, 0, 0, 0.08)
shadow-elevation-2: 0 4px 16px rgba(0, 0, 0, 0.12)
shadow-elevation-3: 0 8px 32px rgba(0, 0, 0, 0.16)

/* Glow Effects */
shadow-glow: 0 0 20px rgba(14, 165, 233, 0.3)
shadow-glow-lg: 0 0 40px rgba(14, 165, 233, 0.4)
```

**Usage**:
- Glass cards: `shadow-glass`
- Elevated cards: `shadow-elevation-2`
- Floating elements: `shadow-elevation-3`
- Hover states: Increase shadow level
- Active/focus: Add glow effect

## Effects

### Glassmorphism

```css
/* Standard Glass */
.glass {
  backdrop-filter: blur(16px);
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

/* Strong Glass */
.glass-strong {
  backdrop-filter: blur(24px);
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

/* Subtle Glass */
.glass-subtle {
  backdrop-filter: blur(12px);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

### Gradients

```css
/* Hero Gradient */
bg-hero-gradient: linear-gradient(135deg, #0ea5e9 0%, #0284c7 50%, #047857 100%)

/* Tropical Gradient */
bg-tropical-gradient: linear-gradient(180deg, rgba(4, 120, 87, 0.8) 0%, rgba(14, 165, 233, 0.6) 100%)

/* Glass Gradient */
bg-glass-gradient: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))
```

## Animations

### Duration
```css
duration-fast: 150ms     /* Micro-interactions */
duration-base: 300ms     /* Standard transitions */
duration-slow: 500ms     /* Complex animations */
duration-slower: 800ms   /* Page transitions */
```

### Easing Functions
```css
ease-out: cubic-bezier(0, 0, 0.2, 1)
ease-in: cubic-bezier(0.4, 0, 1, 1)
ease-in-out: cubic-bezier(0.4, 0, 0.2, 1)
ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55)
```

### Common Animations

#### Hover States
- Scale: 1.05 (subtle) to 1.1 (prominent)
- Translate Y: -4px to -8px
- Shadow: Increase elevation
- Duration: 300ms

#### Focus States
- Ring: 2px solid primary color
- Offset: 2px
- Duration: 150ms

#### Loading States
- Pulse: opacity 0.5 to 1
- Spin: 360deg rotation
- Duration: 1000ms to 2000ms

## Components

### Buttons

#### Primary Button
```css
Class: btn-primary
Background: gradient from primary-500 to primary-600
Text: white
Padding: 16px 32px
Border-radius: 16px
Shadow: elevation-2
Hover: scale 1.05, shadow elevation-3
Active: scale 0.95
```

#### Secondary Button
```css
Class: btn-secondary
Background: white/10 with backdrop-blur
Text: white
Border: 1px solid white/20
Padding: 16px 32px
Border-radius: 16px
Hover: bg white/20, border white/30
```

#### Ghost Button
```css
Class: btn-ghost
Background: transparent
Text: neutral-700
Padding: 12px 24px
Border-radius: 12px
Hover: bg primary-50, text primary-600
```

### Input Fields

```css
Class: input-glass
Background: white/80 with backdrop-blur
Border: 1px solid neutral-200
Padding: 12px 16px
Border-radius: 12px
Focus: ring-2 ring-primary-500, border-transparent
Placeholder: neutral-400
```

### Cards

#### Glass Card
```css
Class: card-glass
Apply: glass effect
Padding: 24px
Border-radius: 24px
Shadow: shadow-glass
Hover: shadow-glass-lg
```

#### Elevated Card
```css
Class: card-elevated
Background: white
Padding: 24px
Border-radius: 24px
Shadow: elevation-2
Hover: elevation-3
```

## Iconography

### Icon Sizes
```css
xs: 16px
sm: 20px
base: 24px
lg: 32px
xl: 48px
2xl: 64px
```

### Icon Style
- Line icons (Feather Icons style)
- 2px stroke width
- Rounded corners
- Consistent optical size

### Icon Colors
- Primary actions: primary-500
- Secondary actions: neutral-500
- On colored backgrounds: white
- Destructive actions: red-500

## Accessibility

### Color Contrast
- Body text: Minimum 4.5:1 contrast ratio
- Large text: Minimum 3:1 contrast ratio
- UI components: Minimum 3:1 contrast ratio

### Focus Indicators
- Visible focus ring on all interactive elements
- 2px ring with primary-500 color
- 2px offset for clarity

### Touch Targets
- Minimum size: 44x44px
- Adequate spacing between targets: 8px minimum

### Motion
- Respect prefers-reduced-motion
- Provide alternatives for critical animations
- Keep animation duration reasonable (< 1s)

## Responsive Breakpoints

```css
sm: 640px   /* Small tablets */
md: 768px   /* Tablets */
lg: 1024px  /* Small laptops */
xl: 1280px  /* Laptops */
2xl: 1536px /* Large screens */
```

### Mobile-First Approach
- Design for mobile (375px) first
- Progressively enhance for larger screens
- Test on real devices
- Consider touch interactions

## Best Practices

### Performance
- Use CSS transforms for animations (GPU accelerated)
- Lazy load images and components
- Optimize font loading
- Minimize layout shifts

### Consistency
- Use design tokens (Tailwind classes)
- Follow naming conventions
- Reuse components
- Maintain spacing rhythm

### User Experience
- Provide feedback for all interactions
- Use loading states for async operations
- Show clear error messages
- Guide users with micro-interactions

### Code Quality
- Keep components focused and small
- Use TypeScript for type safety
- Follow React best practices
- Write semantic HTML
