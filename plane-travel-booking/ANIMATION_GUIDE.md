# PlanE Animation Guide

Complete guide to all animations and effects used in the PlanE platform.

## Framer Motion Setup

### Basic Import
```typescript
import { motion, AnimatePresence } from 'framer-motion';
```

### Core Concepts
- `motion.div` - Animated wrapper for any element
- `AnimatePresence` - For exit animations
- `variants` - Reusable animation objects
- `useScroll`, `useTransform` - Scroll-based animations

## Animation Variants Library

### 1. Fade In Animations

#### Fade In Up
```typescript
const fadeInUp = {
  hidden: {
    opacity: 0,
    y: 20
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut'
    }
  }
};

// Usage
<motion.div
  initial="hidden"
  animate="visible"
  variants={fadeInUp}
>
  Content
</motion.div>
```

#### Fade In Down
```typescript
const fadeInDown = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 }
  }
};
```

#### Simple Fade In
```typescript
const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8 }
  }
};
```

### 2. Scale Animations

#### Scale In
```typescript
const scaleIn = {
  hidden: {
    scale: 0.9,
    opacity: 0
  },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut'
    }
  }
};
```

#### Scale Bounce
```typescript
const scaleBounce = {
  hidden: { scale: 0 },
  visible: {
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 500,
      damping: 30
    }
  }
};
```

### 3. Slide Animations

#### Slide In Left
```typescript
const slideInLeft = {
  hidden: { x: -100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.6 }
  }
};
```

#### Slide In Right
```typescript
const slideInRight = {
  hidden: { x: 100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.6 }
  }
};
```

### 4. Stagger Animations

#### Container with Stagger
```typescript
const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

// Usage
<motion.div variants={container} initial="hidden" animate="visible">
  {items.map(item => (
    <motion.div key={item.id} variants={item}>
      {item.content}
    </motion.div>
  ))}
</motion.div>
```

### 5. Hover Animations

#### Lift on Hover
```typescript
<motion.div
  whileHover={{ y: -10 }}
  transition={{ duration: 0.3 }}
>
  Card Content
</motion.div>
```

#### Scale on Hover
```typescript
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  transition={{ duration: 0.2 }}
>
  Button
</motion.button>
```

#### Rotate on Hover
```typescript
<motion.div
  whileHover={{ rotate: 5, scale: 1.1 }}
  transition={{ duration: 0.3 }}
>
  Icon
</motion.div>
```

### 6. Scroll Animations

#### Parallax Effect
```typescript
import { useScroll, useTransform } from 'framer-motion';

const { scrollYProgress } = useScroll();
const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

<motion.div style={{ y, opacity }}>
  Parallax Content
</motion.div>
```

#### Reveal on Scroll
```typescript
<motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: '-100px' }}
  transition={{ duration: 0.6 }}
>
  Content
</motion.div>
```

### 7. Page Transitions

#### Layout Animations
```typescript
<motion.div layoutId="card">
  Shared Layout
</motion.div>
```

#### Tab Switching
```typescript
<AnimatePresence mode="wait">
  <motion.div
    key={activeTab}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.3 }}
  >
    Tab Content
  </motion.div>
</AnimatePresence>
```

## Tailwind CSS Animations

### Custom Animations in Config

```typescript
// Already defined in tailwind.config.ts
animation: {
  'float': 'float 6s ease-in-out infinite',
  'float-slow': 'float 8s ease-in-out infinite',
  'slide-up': 'slideUp 0.6s ease-out',
  'fade-in': 'fadeIn 0.8s ease-out',
  'shimmer': 'shimmer 2s linear infinite',
  'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
}
```

### Usage in Components

```tsx
// Floating animation
<div className="animate-float">
  Floating element
</div>

// Delayed float
<div className="animate-float-delayed">
  Delayed floating
</div>

// Shimmer effect
<div className="shimmer bg-gradient-to-r from-transparent via-white to-transparent">
  Loading shimmer
</div>
```

## 3D Effects

### Parallax Float (Hero Section)

```css
.parallax-float {
  animation: parallax-float 8s ease-in-out infinite;
}

@keyframes parallax-float {
  0%, 100% { transform: translateY(0) translateZ(0); }
  50% { transform: translateY(-30px) translateZ(20px); }
}
```

### Preserve 3D Utilities

```tsx
<div className="preserve-3d perspective-1000">
  <div className="backface-hidden">
    3D Content
  </div>
</div>
```

## Micro-interactions

### 1. Button Press
```typescript
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="btn-primary"
>
  Click Me
</motion.button>
```

### 2. Icon Pulse
```typescript
<motion.div
  animate={{
    scale: [1, 1.2, 1],
    opacity: [0.5, 0.8, 0.5]
  }}
  transition={{
    duration: 2,
    repeat: Infinity,
    ease: 'easeInOut'
  }}
>
  <Icon />
</motion.div>
```

### 3. Notification Badge
```typescript
<motion.div
  initial={{ scale: 0 }}
  animate={{ scale: 1 }}
  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
  className="badge"
>
  New
</motion.div>
```

### 4. Loading Spinner
```typescript
<motion.div
  animate={{ rotate: 360 }}
  transition={{
    duration: 1,
    repeat: Infinity,
    ease: 'linear'
  }}
>
  <LoadingIcon />
</motion.div>
```

## Lottie Animations

### Setup Lottie

```typescript
import Lottie from 'lottie-react';
import animationData from './animation.json';

<Lottie
  animationData={animationData}
  loop={true}
  autoplay={true}
  className="w-64 h-64"
/>
```

### Recommended Lottie Animations

1. **Flight Loading** (During search)
   - Source: LottieFiles
   - Keywords: "airplane loading", "flight search"
   - Duration: 2-3 seconds, loop

2. **Success Checkmark** (Booking confirmed)
   - Source: LottieFiles
   - Keywords: "success checkmark", "confirmation"
   - Duration: 1-2 seconds, play once

3. **Location Pin Drop** (Destination selected)
   - Source: LottieFiles
   - Keywords: "location pin", "map marker"
   - Duration: 1 second, play once

4. **Calendar Flip** (Date selection)
   - Source: LottieFiles
   - Keywords: "calendar animation"
   - Duration: 0.5 seconds, play once

5. **Empty State** (No results)
   - Source: LottieFiles
   - Keywords: "empty state", "no results"
   - Duration: 2-3 seconds, loop

### Example Implementation

```typescript
// components/LoadingState.tsx
import Lottie from 'lottie-react';
import flightLoading from '@/animations/flight-loading.json';

const LoadingState = () => (
  <div className="flex flex-col items-center justify-center p-12">
    <Lottie
      animationData={flightLoading}
      loop={true}
      className="w-64 h-64"
    />
    <p className="mt-4 text-neutral-600">Searching for best flights...</p>
  </div>
);
```

## Performance Best Practices

### 1. Use GPU-Accelerated Properties
Prefer these properties for animations:
- `transform` (translate, scale, rotate)
- `opacity`

Avoid animating:
- `width`, `height`
- `top`, `left`, `right`, `bottom`
- `margin`, `padding`

### 2. Optimize Framer Motion

```typescript
// Use layout animations sparingly
<motion.div layout>Content</motion.div>

// Reduce motion for accessibility
const shouldReduceMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

<motion.div
  animate={shouldReduceMotion ? {} : { y: -10 }}
>
  Content
</motion.div>
```

### 3. Lazy Load Animations

```typescript
// Only animate when in view
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true, amount: 0.3 }}
>
  Content
</motion.div>
```

## Animation Timing Reference

### Duration Guidelines
- **Micro-interactions**: 150-200ms
  - Button hover, focus states
  - Checkbox toggle, radio selection

- **Standard transitions**: 300-400ms
  - Dropdown menus
  - Tooltips
  - Modal overlays

- **Complex animations**: 500-800ms
  - Page transitions
  - Card flips
  - Stagger animations

- **Ambient animations**: 2000ms+
  - Background effects
  - Floating elements
  - Pulsing effects

### Easing Functions

```typescript
// Use these for different effects
const easings = {
  // Smooth and natural (best for most cases)
  easeOut: [0, 0, 0.2, 1],

  // Quick start, slow end (good for entrances)
  easeIn: [0.4, 0, 1, 1],

  // Balanced (good for loops)
  easeInOut: [0.4, 0, 0.2, 1],

  // Bouncy (good for playful interactions)
  bounce: [0.68, -0.55, 0.265, 1.55],

  // Spring (natural physics)
  spring: { type: 'spring', stiffness: 500, damping: 30 }
};
```

## Complete Animation Examples

### 1. Animated Card on Hover

```typescript
<motion.div
  className="card-elevated cursor-pointer"
  whileHover={{
    y: -10,
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)'
  }}
  transition={{ duration: 0.3 }}
>
  <motion.img
    whileHover={{ scale: 1.1 }}
    transition={{ duration: 0.6 }}
    src={image}
    alt={alt}
  />
  <div className="p-6">
    <h3>{title}</h3>
    <p>{description}</p>
  </div>
</motion.div>
```

### 2. Sequential Reveal

```typescript
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

<motion.div
  variants={container}
  initial="hidden"
  animate="show"
>
  {features.map(feature => (
    <motion.div key={feature.id} variants={item}>
      <FeatureCard {...feature} />
    </motion.div>
  ))}
</motion.div>
```

### 3. Scroll-Triggered Counter

```typescript
import { motion, useInView } from 'framer-motion';

const Counter = ({ value }: { value: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
    >
      {isInView && (
        <motion.span
          initial={{ display: 'inline-block' }}
          animate={{
            scale: [1, 1.2, 1],
            color: ['#000', '#0ea5e9', '#000']
          }}
          transition={{ duration: 0.5 }}
        >
          {value}+
        </motion.span>
      )}
    </motion.span>
  );
};
```

## Accessibility Considerations

### Respect User Preferences

```typescript
// Check for reduced motion preference
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

const animationProps = prefersReducedMotion
  ? {}
  : {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 }
    };

<motion.div {...animationProps}>
  Content
</motion.div>
```

### Provide Alternatives

```typescript
// Use instant transitions for reduced motion
const transition = prefersReducedMotion
  ? { duration: 0 }
  : { duration: 0.6, ease: 'easeOut' };
```

## Debugging Animations

### Enable Motion DevTools

```typescript
// Add to layout or app component
import { MotionConfig } from 'framer-motion';

<MotionConfig isValidProp={() => true}>
  <YourApp />
</MotionConfig>
```

### Common Issues & Solutions

1. **Animation not triggering**
   - Check initial/animate states
   - Verify component is mounted
   - Check AnimatePresence usage

2. **Janky animations**
   - Use transform instead of position
   - Reduce number of animated elements
   - Check for layout shifts

3. **Exit animations not working**
   - Wrap with AnimatePresence
   - Use unique keys
   - Set mode="wait" if needed
