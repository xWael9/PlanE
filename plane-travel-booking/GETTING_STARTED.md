# Getting Started with PlanE

Welcome to PlanE - your premium travel booking platform! This guide will help you get up and running in minutes.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18.0 or higher ([Download](https://nodejs.org/))
- **npm** or **yarn** (comes with Node.js)
- **Git** ([Download](https://git-scm.com/))
- **Code Editor** (VS Code recommended)

### Check Your Installation

```bash
node --version  # Should be v18.0.0 or higher
npm --version   # Should be 9.0.0 or higher
```

## Quick Start (3 Minutes)

### 1. Navigate to Project Directory

```bash
cd /Users/waelgbe/Downloads/NewGBE/plane-travel-booking
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages:
- Next.js 14
- React 18
- Tailwind CSS
- Framer Motion
- React Icons
- And more...

Expected time: 2-3 minutes

### 3. Start Development Server

```bash
npm run dev
```

You should see:
```
✓ Ready in 2.5s
○ Local:   http://localhost:3000
```

### 4. Open in Browser

Visit [http://localhost:3000](http://localhost:3000)

You should see the beautiful PlanE homepage with:
- 3D animated hero section
- Glassmorphism booking card
- Smooth animations
- Responsive design

## Project Structure Explained

```
plane-travel-booking/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout (fonts, metadata)
│   │   ├── page.tsx             # Homepage (component composition)
│   │   └── globals.css          # Global styles, utilities
│   └── components/
│       ├── Navbar.tsx           # Top navigation bar
│       ├── Hero3D.tsx           # 3D animated hero
│       ├── BookingCard.tsx      # Main booking interface
│       ├── FeaturesSection.tsx  # Why choose us
│       ├── PopularDestinations.tsx  # Destination cards
│       ├── TravelDeals.tsx      # Special offers
│       └── Footer.tsx           # Footer links
├── public/                      # Static assets (add images here)
├── tailwind.config.ts           # Design system configuration
├── next.config.mjs              # Next.js configuration
├── tsconfig.json                # TypeScript configuration
├── package.json                 # Dependencies & scripts
└── Documentation files
    ├── README.md                # Main documentation
    ├── DESIGN_SYSTEM.md         # Design guidelines
    ├── ANIMATION_GUIDE.md       # Animation reference
    ├── IMPLEMENTATION_GUIDE.md  # Detailed setup
    ├── QUICK_REFERENCE.md       # Quick lookup
    └── PROJECT_SUMMARY.md       # Overview
```

## What's Included

### Components Ready to Use

1. **Navbar** - Sticky header with scroll effects
2. **Hero3D** - Immersive 3D background
3. **BookingCard** - Multi-tab booking form
4. **FeaturesSection** - 6 feature cards with animations
5. **PopularDestinations** - Destination grid with images
6. **TravelDeals** - Deal cards + newsletter signup
7. **Footer** - Complete footer with links

### Features Implemented

✅ Responsive design (mobile, tablet, desktop)
✅ Smooth animations with Framer Motion
✅ Glassmorphism effects
✅ 3D parallax scrolling
✅ Hover micro-interactions
✅ Form validation ready
✅ TypeScript support
✅ Tailwind CSS utilities
✅ Optimized performance
✅ SEO ready

### Design System

✅ Color palette defined
✅ Typography scale
✅ Spacing system
✅ Component library
✅ Animation variants
✅ Responsive breakpoints
✅ Accessibility features

## First Steps After Installation

### 1. Customize Branding (Optional)

#### Change Colors
Edit `tailwind.config.ts`:
```typescript
primary: {
  500: '#0ea5e9',  // Change to your brand color
}
```

#### Update Logo
Edit `src/components/Navbar.tsx`:
```typescript
// Replace airplane icon with your logo
<Image src="/logo.svg" alt="Logo" width={40} height={40} />
```

#### Modify Fonts
Edit `src/app/layout.tsx`:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont..." />
```

### 2. Add Your Content

#### Destinations
Edit `src/components/PopularDestinations.tsx`:
```typescript
const destinations = [
  {
    city: 'Your City',
    country: 'Country',
    image: '/images/your-image.jpg',
    price: 499,
    description: 'Your description',
  },
];
```

#### Features
Edit `src/components/FeaturesSection.tsx` to update feature text and icons.

#### Deals
Edit `src/components/TravelDeals.tsx` to add your special offers.

### 3. Test Responsiveness

Open browser DevTools (F12) and test on different screen sizes:
- Mobile: 375px, 414px
- Tablet: 768px, 1024px
- Desktop: 1280px, 1920px

## Available Scripts

```bash
# Development
npm run dev          # Start dev server (http://localhost:3000)

# Production
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript checker (if configured)

# Clean Install
rm -rf node_modules package-lock.json
npm install          # Fresh install
```

## Common Tasks

### Add New Page

1. Create file: `src/app/about/page.tsx`
```typescript
export default function AboutPage() {
  return (
    <main>
      <h1>About Us</h1>
    </main>
  );
}
```

2. Access at: `http://localhost:3000/about`

### Add New Component

1. Create file: `src/components/YourComponent.tsx`
```typescript
'use client';

export default function YourComponent() {
  return <div>Your content</div>;
}
```

2. Import in page: `import YourComponent from '@/components/YourComponent';`

### Add Images

1. Place images in `/public/images/`
2. Reference as: `/images/your-image.jpg`
3. Use Next.js Image component:
```typescript
import Image from 'next/image';

<Image
  src="/images/your-image.jpg"
  alt="Description"
  width={800}
  height={600}
/>
```

## Troubleshooting

### Port Already in Use

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
npm run dev -- -p 3001
```

### Module Not Found

```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
```

### Build Errors

```bash
# Check TypeScript errors
npm run build

# Fix common issues
npm install --save-dev @types/react @types/node
```

### Styling Not Working

1. Check if Tailwind classes are correct
2. Restart dev server
3. Clear browser cache (Cmd/Ctrl + Shift + R)

## Development Tips

### VS Code Extensions (Recommended)

1. **ES7+ React/Redux/React-Native snippets** - Code snippets
2. **Tailwind CSS IntelliSense** - Autocomplete for Tailwind
3. **Prettier** - Code formatting
4. **ESLint** - Code linting
5. **Auto Rename Tag** - Rename paired tags

### Keyboard Shortcuts

```
Cmd/Ctrl + P         → Quick file open
Cmd/Ctrl + Shift + P → Command palette
Cmd/Ctrl + /         → Toggle comment
Alt + Up/Down        → Move line
Cmd/Ctrl + D         → Select next occurrence
```

### Hot Reload

The development server supports hot reload:
- Edit any file
- Save (Cmd/Ctrl + S)
- Browser updates automatically
- No need to refresh

## Next Steps

### Learning Path

1. **Explore Components** (30 min)
   - Open each component file
   - Understand the structure
   - See how animations work

2. **Customize Design** (1 hour)
   - Change colors
   - Update fonts
   - Add your logo
   - Modify hero background

3. **Add Content** (2 hours)
   - Update destinations
   - Add real images
   - Write copy
   - Update deals

4. **Learn Documentation** (1 hour)
   - Read DESIGN_SYSTEM.md
   - Review ANIMATION_GUIDE.md
   - Check QUICK_REFERENCE.md

### Recommended Reading

1. **Next.js Documentation**
   - https://nextjs.org/docs
   - Learn App Router
   - Understand routing

2. **Tailwind CSS**
   - https://tailwindcss.com/docs
   - Learn utility classes
   - Understand responsive design

3. **Framer Motion**
   - https://www.framer.com/motion
   - Learn animation basics
   - Explore examples

## Getting Help

### Documentation Files

1. **README.md** - Overview and setup
2. **DESIGN_SYSTEM.md** - Colors, typography, spacing
3. **ANIMATION_GUIDE.md** - All animations explained
4. **IMPLEMENTATION_GUIDE.md** - Detailed customization
5. **QUICK_REFERENCE.md** - Quick lookups
6. **PROJECT_SUMMARY.md** - Project overview

### Online Resources

- **Next.js Discord**: https://nextjs.org/discord
- **Tailwind Discord**: https://discord.gg/tailwindcss
- **Stack Overflow**: Tag questions with `nextjs`, `tailwindcss`

### Common Questions

**Q: Can I use this for commercial projects?**
A: Yes, it's MIT licensed.

**Q: Do I need to know React?**
A: Basic React knowledge helps, but the code is well-commented.

**Q: Can I change the design?**
A: Absolutely! Everything is customizable.

**Q: Is it production-ready?**
A: Yes, but you'll want to add real data and APIs.

**Q: Does it work on mobile?**
A: Yes, fully responsive and mobile-optimized.

## Performance Checklist

Before deploying:

- [ ] Optimize all images (use WebP format)
- [ ] Add proper meta tags for SEO
- [ ] Test on real mobile devices
- [ ] Run Lighthouse audit (target 90+ score)
- [ ] Enable compression (Vercel does this automatically)
- [ ] Set up analytics (Google Analytics)
- [ ] Configure error tracking (Sentry)
- [ ] Test all forms and interactions
- [ ] Check cross-browser compatibility
- [ ] Review accessibility (WCAG)

## Ready to Deploy?

When you're ready to show your site to the world:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin your-repo-url
   git push -u origin main
   ```

2. **Deploy to Vercel** (Recommended)
   - Visit vercel.com
   - Click "Import Project"
   - Select your GitHub repository
   - Click "Deploy"
   - Done! Your site is live

3. **Custom Domain** (Optional)
   - Add domain in Vercel dashboard
   - Update DNS settings
   - Wait for propagation (up to 48 hours)

## Success!

You're now ready to build an amazing travel booking platform!

**Your site is running at**: http://localhost:3000

**What to do next**:
1. Explore the components
2. Customize the design
3. Add your content
4. Deploy to Vercel
5. Share with the world!

---

**Need help?** Check the other documentation files or visit the Next.js Discord.

**Happy coding!** 🚀✈️
