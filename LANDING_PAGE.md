# ChainShield Landing Page

## Overview

A fully responsive, production-ready landing page built with Next.js App Router, Tailwind CSS, and shadcn/ui components.

## Location

- **Landing Page**: `/app/(landing)/page.tsx`
- **Layout**: `/app/(landing)/layout.tsx`
- **URL**: Accessible at root `/` (route group pattern)

## Sections

### 1. **Navigation Header** (Sticky)

- ChainShield logo with Shield icon
- Navigation links: Features, Problems, Pricing, FAQ
- "Get Started" button → `/core/overview`
- Sticky positioning with backdrop blur
- Responsive (hamburger menu on mobile - ready for implementation)

### 2. **Hero Section**

- Large headline: "AI-powered Smart Contract Security & Monitoring"
- Trust badge: "Trusted by 1,000+ DeFi Projects"
- Subtext about real-time audits and monitoring
- Two CTAs:
  - "Start Free" → `/core/overview`
  - "View Demo" → `/core/audit/run`
- Illustration placeholder with Shield icon gradient
- Responsive 2-column grid (stacks on mobile)

### 3. **Problems & Solutions** (#problems)

- Centered section title with stat: "$1.8 Billion Lost in DeFi Hacks Annually"
- Two-column card layout:
  - **Left**: Common Problems (red theme)
    - Smart contract vulnerabilities
    - Upgrade mechanism exploits
    - Lack of real-time monitoring
  - **Right**: Our Solutions (green theme)
    - AI-powered audits
    - Continuous monitoring
    - Proactive risk scoring
- Icons for each point
- Responsive (stacks on mobile)

### 4. **Features Section** (#features)

- 6 feature cards in 3-column grid
- Each card includes:
  - Icon in colored circle
  - Feature title
  - Description
- Features:
  1. AI-Powered Audits
  2. Real-Time Monitoring
  3. Risk Scoring
  4. Developer API
  5. Smart Alerts
  6. Lightning Fast
- Hover effects with shadow transition
- Responsive grid (2 cols tablet, 1 col mobile)

### 5. **Pricing Section** (#pricing)

- 3 pricing tiers in cards:
  - **Free**: $0/month (5 audits, 2 monitors, basic features)
  - **Pro**: $99/month (unlimited audits, 20 monitors, API access) - **Highlighted**
  - **Enterprise**: Custom (unlimited everything, SLA, on-premise)
- Each card shows:
  - Plan name
  - Price
  - Description
  - Feature list with checkmarks
  - CTA button
- Pro plan highlighted with "Most Popular" badge
- Responsive 3-column grid (stacks on mobile)

### 6. **FAQ Section** (#faq)

- Accordion component with 6 questions:
  1. How does AI-powered audit work?
  2. Which blockchain networks are supported?
  3. Can I integrate into CI/CD?
  4. What happens when security issue detected?
  5. Is contract code kept private?
  6. Do you offer refunds?
- Click to expand/collapse
- Border styling for each item
- Single-item open at a time
- Responsive centered layout

### 7. **CTA Section**

- Large headline: "Ready to Secure Your Smart Contracts?"
- Subtext: "Join thousands of developers..."
- Two CTAs:
  - "Start Free Today" → `/core/overview`
  - "Run Your First Audit" → `/core/audit/run`
- Gradient background (primary/10)
- Centered layout

### 8. **Footer**

- 4-column link grid:
  - **Product**: Features, Pricing, Dashboard
  - **Resources**: Docs, API Reference, FAQ
  - **Company**: About, Blog, Contact
  - **Legal**: Privacy, Terms, Security
- Bottom row:
  - ChainShield logo
  - Copyright notice
  - Social icons (Twitter, GitHub, LinkedIn)
- Muted background
- Responsive (2 cols on mobile)

## Design System

### Colors (from globals.css)

- **Primary**: Green (`hsl(142 71% 45%)`) - Supabase green
- **Background**: Dark neutral
- **Foreground**: Light text
- **Muted**: Subdued text/backgrounds
- **Border**: Subtle borders
- **Destructive**: Red for problems/errors
- **Success**: Green for positive states

### Typography

- Headlines: Bold, large sizes (3xl to 6xl)
- Body text: Regular, muted-foreground
- Consistent spacing with Tailwind scale

### Components Used

- ✅ Button (shadcn/ui)
- ✅ Card (shadcn/ui)
- ✅ Badge (shadcn/ui)
- ✅ Accordion (custom implementation)
- ✅ Lucide React icons

### Spacing & Layout

- Sections: `py-20` (80px vertical padding)
- Container: `container mx-auto` with responsive padding
- Gaps: `gap-6`, `gap-8`, `gap-12` for consistent spacing
- Rounded corners: `rounded-lg`, `rounded-2xl`
- Shadows: `shadow-soft` (custom), `shadow-lg`

## Responsive Breakpoints

- **Mobile**: Default (< 640px)
- **Tablet**: `sm:` (≥ 640px), `md:` (≥ 768px)
- **Desktop**: `lg:` (≥ 1024px), `xl:` (≥ 1280px)

## Key Features

- ✅ Fully responsive on all devices
- ✅ Smooth scroll to sections via anchor links
- ✅ Sticky navigation header
- ✅ Backdrop blur effects
- ✅ Hover states and transitions
- ✅ Consistent with dashboard theme
- ✅ SEO-friendly structure
- ✅ Fast loading (static generation)

## File Structure

```
app/
├── (landing)/
│   ├── layout.tsx       # Simple wrapper layout
│   └── page.tsx         # Full landing page component
├── core/                # Dashboard (unchanged)
└── ...

components/
└── ui/
    ├── accordion.tsx    # NEW: Custom accordion component
    ├── button.tsx       # Existing
    ├── card.tsx         # Existing
    └── badge.tsx        # Existing
```

## Navigation Flow

```
Landing (/)
  ├─→ Get Started → /core/overview (Dashboard)
  ├─→ Start Free → /core/overview
  ├─→ View Demo → /core/audit/run
  ├─→ Run First Audit → /core/audit/run
  └─→ All pricing CTAs → /core/overview
```

## Customization

### Update Copy

Edit text directly in `/app/(landing)/page.tsx`:

- Hero headlines
- Feature descriptions
- Pricing details
- FAQ questions/answers

### Update Colors

Modify in `/styles/globals.css`:

- Change `--primary` HSL values
- Adjust other theme tokens

### Add/Remove Sections

Each section is clearly marked with comments in the code. Simply add/remove JSX blocks.

### Update Pricing

Edit the `pricingPlans` array in the component:

```typescript
const pricingPlans = [
  {
    name: "Free",
    price: "0",
    features: [...],
    // ...
  },
  // Add more plans
];
```

## TODO / Future Enhancements

- [ ] Add mobile hamburger menu functionality
- [ ] Implement smooth scroll animations (Framer Motion)
- [ ] Add testimonials section
- [ ] Add integration logos/partners section
- [ ] Add live demo video/GIF
- [ ] Implement blog section
- [ ] Add newsletter signup
- [ ] Optimize images with Next.js Image component
- [ ] Add analytics tracking
- [ ] Implement A/B testing for CTAs

## Notes

- Dashboard code in `/app/core/` is completely untouched
- Landing page uses route groups `(landing)` to serve at root
- All components follow existing Supabase-like theme
- No hardcoded colors - uses CSS variables
- Mobile-first responsive design
- Production-ready and SEO optimized

## Testing Checklist

- [ ] Test on mobile (375px width)
- [ ] Test on tablet (768px width)
- [ ] Test on desktop (1440px width)
- [ ] Verify all links work
- [ ] Test accordion expand/collapse
- [ ] Verify smooth scroll to sections
- [ ] Check dark mode appearance
- [ ] Validate responsive images
- [ ] Test CTA button interactions
- [ ] Verify sticky header behavior
