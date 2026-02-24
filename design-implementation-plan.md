# Deleite Infinity — Design Implementation Plan

**Stack:** Next.js (App Router) + TypeScript + Tailwind CSS  
**Date:** February 2026

---

## Step 0: Project Scaffolding

- Initialize a Next.js (App Router) project with TypeScript
- Install Tailwind CSS v4 and configure it
- Install dependencies: `framer-motion`, `react-icons`, `lottie-react`
- Install the `CircularTestimonials` component via `npx shadcn@latest add`
- Set up the folder structure:
  - `app/` — pages and layout
  - `components/` — reusable UI components
  - `components/ui/` — shadcn/primitives
  - `components/sections/` — each landing page section as its own component
  - `public/images/` — placeholder images for hero, testimonials, amplify section, etc.
  - `public/lottie/` — placeholder Lottie JSON files (or SVG fallbacks)

---

## Step 1: Design System — Tailwind Configuration

- Extend `tailwind.config.ts` with **all** design tokens from PRD Section 1:
  - **Colors**: `primary`, `secondary`, `accent`, `surface`, `text-primary`, `text-secondary`, `text-inverse`, `overlay`, `glass`, `glass-border`
  - **Typography**: Configure `Playfair Display`, `Inter`, and `JetBrains Mono` font families; define the responsive type scale (`hero`, `h2`, `h3`, `label`, `body`, `body-bold`, `small`, `price`) using `clamp()` for fluid sizing
  - **Spacing**: Map the 4px-grid scale (`space-1` through `space-40`)
  - **Border Radius**: `sm`, `md`, `lg`, `xl`, `full`
  - **Shadows**: `sm`, `md`, `lg`, `xl`, `glow`
  - **Z-Index**: `base`, `cards`, `sticky`, `navbar`, `overlay`, `modal`
- Set up CSS custom properties in `globals.css` as the PRD requires (all components reference CSS variables, not hard-coded values)
- Add Google Fonts preconnect links and `font-display: swap` in the root layout

---

## Step 2: Global Layout & Base Styles (`app/layout.tsx` + `globals.css`)

- Configure the root `<html>` with `scroll-behavior: smooth`
- Set up the max-width 1440px centred container utility
- Define responsive grid utilities matching the breakpoint matrix (4-col mobile, 8-col tablet, 12-col desktop/wide) with appropriate gutters
- Add global focus-visible ring styles for WCAG AA compliance
- Set base body font to Inter, text color to `--color-text-primary`
- Add SEO meta: `<title>`, `<meta description>`, Open Graph, Twitter Card tags

---

## Step 3: Reusable `<FadeInOnScroll>` Wrapper Component

- Build a client component using `IntersectionObserver` (threshold: 0.15)
- Props: `delay` (for stagger), `direction` (up/right/left), `once` (default true)
- Initial state: `opacity: 0; translateY(24px)` — final state: `opacity: 1; translateY(0)`
- Duration 0.6s with `cubic-bezier(0.25, 0.46, 0.45, 0.94)`
- Support staggered children via configurable delay offsets

---

## Step 4: Navbar Component (`components/Navbar.tsx`)

- Sticky header with three-zone flexbox (logo left, nav links center, CTA right)
- 72px height on desktop, 64px on mobile
- Scroll behaviour: transparent at top, solid `--color-primary` with backdrop blur after 80px scroll (throttled via `requestAnimationFrame`)
- Nav links: Home, About, Services, Projects, Contact — uppercase Inter 400
- CTA button: "Book Consultation" — pill-shaped, outlined, hover fills with `--color-secondary`
- Mobile hamburger: full-screen overlay with slide-up animation, stacked links at `--text-h3` size
- Smooth-scroll anchor links with `scroll-margin-top: 72px` on target sections

---

## Step 5: Section 1 — Hero (`components/sections/Hero.tsx`)

- Full-viewport (`min-h-screen` / `min-h-svh`) with background image + gradient overlay
- Content in bottom-left quadrant, spanning 7/12 columns on desktop
- Headline: "Your Dream Home Interior. Done Right. Done Once." — Playfair Display, `--text-hero`
- Subheadline: Inter 300, max-width 520px, 85% opacity
- CTA: underline-and-arrow style link, hover animates arrow right
- Staggered entrance animation (headline → subheadline → CTA, 0.15s delays)
- Responsive: full-width on mobile, reduced sizes per PRD

---

## Step 6: Section 2 — Pain Points / Amplify (`components/sections/PainPoints.tsx`)

- Background: `--color-surface`
- Asymmetric two-column layout (5/12 text + 6/12 images, 1-col gap)
- Left column: section label, heading, 3 pain-point cards with icon circles + bold lead + body text
- Icons from Lucide: Wallet, Home, Clock — 48px circles with shadow
- Right column: masonry layout — large portrait image (3:4) + overlapping small square image (1:1)
- Staggered scroll animation for text elements; images slide in from right
- Tablet/mobile: single column, Image B hidden on tablet, reduced sizes

---

## Step 7: Section 3 — Solution Bento Grid (`components/sections/SolutionGrid.tsx`)

- Background: `--color-primary` with faded background texture at 6% opacity
- Two zones: left text (4/12 cols) + right 2×2 bento grid (7/12 cols)
- Left: section label, heading, intro body, "Explore Our Process →" arrow link
- Right: 4 white cards — number, icon (SVG fallback from Lucide/Phosphor until Lottie available), title, body text
- Card hover: translateY(-4px) + shadow
- Staggered card entrance animation (0.12s intervals)
- Responsive: single column on mobile, cards stack vertically

---

## Step 8: Section 4 — Testimonials (`components/sections/Testimonials.tsx`)

- Background: white
- Section header centred: label + heading
- Integrate `CircularTestimonials` component with the exact props from PRD (autoplay, testimonials data, colors, fontSizes)
- Add global CSS override for `.testimonial-container .name` to use Playfair Display
- Placeholder images in `public/images/` for now
- Fade-in-up on scroll for the section wrapper

---

## Step 9: Section 5 — Pricing (`components/sections/Pricing.tsx`)

- Background: `--color-surface`
- Centred header: label, heading, subline
- 3-column card grid (max-width 1080px)
- Each card: white background, rounded-xl, shadow, hover lift
- Standard card: "MOST POPULAR" badge absolutely positioned at top
- Card content: tier name, "starting at" label, price, best-for line, divider, timeline, includes list (teal bullet circles), full-width CTA button
- Button styles differ: outlined for Essential/Premium, filled for Standard
- Staggered scroll animation (left → center → right)
- Mobile: single column, Standard card first via CSS `order: -1`

---

## Step 10: Section 6 — Final CTA + Footer (`components/sections/FooterCTA.tsx`)

- Gradient background (`--color-primary` to `#065365`, 160deg)
- Centred CTA block (max-width 640px): heading, body, pill CTA button (white bg, hover accent)
- Contact strip: 4 items in horizontal flex (WhatsApp, Email, Address, Hours) with icons from `react-icons`
- Divider line
- Footer bar: copyright left, social icons (Instagram, WhatsApp, LinkedIn) right
- Mobile: contact strip and footer stack vertically

---

## Step 11: Page Assembly (`app/page.tsx`)

- Import and compose all section components in order: Hero, PainPoints, SolutionGrid, Testimonials, Pricing, FooterCTA
- Wrap each section in `<section>` with `id` and `aria-labelledby` for accessibility + anchor navigation
- Add `<main>` wrapper around all sections
- Ensure single `<h1>` in Hero; all section headings are `<h2>`

---

## Step 12: Final Polish

- Verify all responsive breakpoints in browser (mobile 375px, tablet 768px, desktop 1024px, wide 1440px)
- Confirm scroll animations trigger once and stagger correctly
- Validate focus-visible rings on all interactive elements
- Test navbar transparency → solid transition on scroll
- Add placeholder images with proper `alt` text (descriptive for content images, empty for decorative)
- Confirm `loading="lazy"` on below-fold images, `loading="eager"` + `fetchpriority="high"` on hero
- Run Lighthouse check targeting LCP < 2.5s, CLS < 0.1
