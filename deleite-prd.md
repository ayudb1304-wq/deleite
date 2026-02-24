# Deleite Infinity — Landing Page Product Requirements Document

Version 1.0 | February 2026

---

## 1. Design System Foundations

### 1.1 Color Palette

All colours are defined as CSS custom properties on `:root`. Every component references these variables — no hard-coded hex values anywhere in component files.

| Token                     | Hex       | Role                                                                 |
|---------------------------|-----------|----------------------------------------------------------------------|
| `--color-primary`         | `#09637E` | Dark teal. Navbar solid state, dark section backgrounds, footer.     |
| `--color-secondary`       | `#088395` | Medium teal. Primary CTA buttons, links on hover, active states.     |
| `--color-accent`          | `#7AB2B2` | Sage teal. Icon fills, subtle borders, tag backgrounds, focus rings. |
| `--color-surface`         | `#EBF4F6` | Ice-blue off-white. Light section backgrounds, card surfaces.        |
| `--color-white`           | `#FFFFFF` | Pure white. Card backgrounds inside dark sections, overlay text.     |
| `--color-text-primary`    | `#0A2A33` | Near-black teal. All body text on light backgrounds.                 |
| `--color-text-secondary`  | `#3D6B7A` | Muted teal-grey. Subheadlines, captions, designations.              |
| `--color-text-inverse`    | `#EBF4F6` | Ice-blue. All text on dark (`--color-primary`) backgrounds.          |
| `--color-overlay`         | `rgba(9, 99, 126, 0.72)` | Hero image overlay gradient start colour.           |
| `--color-glass`           | `rgba(235, 244, 246, 0.12)` | Glassmorphism card fill on dark backgrounds.     |
| `--color-glass-border`    | `rgba(122, 178, 178, 0.18)` | Glassmorphism card border.                       |

### 1.2 Typography

**Font stack:**

| Role       | Family            | Weight(s)       | Fallback Stack                          |
|------------|-------------------|-----------------|-----------------------------------------|
| Display    | Playfair Display  | 400, 700        | Georgia, "Times New Roman", serif       |
| Body       | Inter             | 300, 400, 500   | -apple-system, "Segoe UI", sans-serif   |
| Monospace  | JetBrains Mono    | 400             | "Courier New", monospace                |

Load via Google Fonts. Use `font-display: swap` on both families. Preconnect to `fonts.googleapis.com` and `fonts.gstatic.com` in `<head>`.

**Type scale (desktop / tablet / mobile):**

| Token          | Desktop        | Tablet (768px) | Mobile (375px) | Weight | Family           | Line-height | Letter-spacing |
|----------------|----------------|----------------|----------------|--------|------------------|-------------|----------------|
| `--text-hero`  | 72px / 4.5rem  | 56px / 3.5rem  | 40px / 2.5rem  | 400    | Playfair Display | 1.05        | -0.02em        |
| `--text-h2`    | 48px / 3rem    | 40px / 2.5rem  | 32px / 2rem    | 400    | Playfair Display | 1.1         | -0.015em       |
| `--text-h3`    | 32px / 2rem    | 28px / 1.75rem | 24px / 1.5rem  | 700    | Playfair Display | 1.2         | -0.01em        |
| `--text-label` | 13px / 0.8125rem | 13px         | 12px / 0.75rem | 500    | Inter            | 1.0         | 0.12em         |
| `--text-body`  | 18px / 1.125rem| 17px / 1.0625rem| 16px / 1rem   | 300    | Inter            | 1.75        | 0.005em        |
| `--text-body-bold` | 18px       | 17px           | 16px           | 500    | Inter            | 1.75        | 0.005em        |
| `--text-small` | 14px / 0.875rem| 14px           | 13px           | 400    | Inter            | 1.6         | 0.01em         |
| `--text-price` | 36px / 2.25rem | 32px / 2rem    | 28px / 1.75rem | 700    | Playfair Display | 1.1         | -0.01em        |

Section labels (e.g. "SERVICES", "PORTFOLIO") use `--text-label` in all-uppercase with `letter-spacing: 0.12em`.

### 1.3 Spacing Scale

Based on a 4px grid. Defined as CSS custom properties:

```
--space-1:  4px;     --space-2:  8px;     --space-3:  12px;
--space-4:  16px;    --space-5:  20px;    --space-6:  24px;
--space-8:  32px;    --space-10: 40px;    --space-12: 48px;
--space-16: 64px;    --space-20: 80px;    --space-24: 96px;
--space-32: 128px;   --space-40: 160px;
```

### 1.4 Border Radius Tokens

```
--radius-sm:  6px;    /* Small chips, tags */
--radius-md:  12px;   /* Buttons, inputs */
--radius-lg:  20px;   /* Cards */
--radius-xl:  28px;   /* Pricing cards, image containers */
--radius-full: 9999px; /* Pill buttons, avatars */
```

### 1.5 Shadow Tokens

```
--shadow-sm:    0 1px 3px rgba(9, 99, 126, 0.06);
--shadow-md:    0 4px 16px rgba(9, 99, 126, 0.08);
--shadow-lg:    0 12px 40px rgba(9, 99, 126, 0.12);
--shadow-xl:    0 20px 60px rgba(9, 99, 126, 0.16);
--shadow-glow:  0 0 40px rgba(8, 131, 149, 0.25);
```

### 1.6 Z-Index Layers

```
--z-base:    0;
--z-cards:   10;
--z-sticky:  100;
--z-navbar:  1000;
--z-overlay: 1100;
--z-modal:   1200;
```

---

## 2. Global Layout & Grid

**Container:** Max-width `1440px`, centred with `margin: 0 auto`.

**Gutter and padding per breakpoint:**

| Breakpoint       | Viewport    | Side padding | Grid columns | Column gap |
|------------------|-------------|-------------|--------------|------------|
| Mobile           | < 768px     | 20px        | 4            | 16px       |
| Tablet           | 768–1023px  | 40px        | 8            | 24px       |
| Desktop          | 1024–1439px | 64px        | 12           | 24px       |
| Wide             | >= 1440px   | 80px        | 12           | 32px       |

Use CSS Grid (`display: grid`) with `grid-template-columns: repeat(var(--cols), 1fr)`. Each section is a full-width row containing a nested container grid.

Vertical rhythm between major sections: `--space-32` (128px) on desktop, `--space-24` (96px) on tablet, `--space-20` (80px) on mobile.

---

## 3. Navbar Component

**Layout:** Sticky (`position: sticky; top: 0`). Three-zone flexbox: logo (left), nav links (center), CTA (right).

**Dimensions:**
- Height: 72px on desktop, 64px on mobile.
- Logo area: left-aligned, max-height 32px for logo mark + wordmark "DELEITE INFINITY" set in `--text-label` (all-caps, tracking 0.12em, Playfair Display 700).
- Nav links: "Home", "About", "Services", "Projects", "Contact" in Inter 400, 14px, tracking 0.04em, uppercase.
- CTA: "Book Consultation" in Inter 500, 14px, uppercase. Pill-shaped (`--radius-full`), border `1px solid var(--color-accent)`, no fill. On hover: fill `--color-secondary`, text `--color-white`, `transition: all 0.3s ease`.

**Scroll behaviour:**
- At `scrollY === 0`: `background: transparent`, text colour `--color-white`, positioned over the hero image.
- At `scrollY > 80px`: `background: var(--color-primary)`, `backdrop-filter: blur(12px)`, `box-shadow: var(--shadow-md)`. Transition: `background 0.4s ease, box-shadow 0.4s ease`.

**Mobile (< 768px):** Collapse nav links into a hamburger icon (3 horizontal lines, 2px stroke, `--color-white`). Tap opens a full-screen overlay (`--color-primary` background, `--z-overlay`) with vertically stacked links at `--text-h3` size. Close icon top-right. Overlay animates in with `opacity 0.3s ease` and content slides up `translateY(20px) -> translateY(0)` over 0.4s.

---

## 4. Section 1 — Hero (PROBLEM)

**Visual reference:** Sol Haus hero (image 1).

**Structure:** Full-viewport section (`min-height: 100vh; 100svh on mobile`). Single full-bleed background image of a completed Deleite interior. On top: a gradient overlay from `var(--color-overlay)` (left/bottom) to `transparent` (right/top) using `linear-gradient(160deg, var(--color-overlay) 40%, transparent 85%)`.

**Content placement:** All text lives in the bottom-left quadrant of the viewport, starting at column 1 and spanning 7 of 12 columns on desktop.

**Content stack (top to bottom):**
1. **Headline**: "Your Dream Home Interior. Done Right. Done Once." Set in Playfair Display, `--text-hero` (72px desktop). Colour `--color-white`. Maximum width 680px so it wraps to 2–3 lines. Each period-separated phrase should feel like a visual beat — CSS `word-spacing: 0.05em`. No all-caps treatment (unlike Sol Haus); use sentence case for warmth.
2. **Vertical space:** `--space-8` (32px).
3. **Subheadline**: "You saved for years to own this home — and now one bad contractor could turn your dream flat into a money pit. Deleite Infinity designs, builds, and delivers interiors you love, so you never pay twice for the same job." Set in Inter 300, `--text-body` (18px). Colour `--color-text-inverse` at 85% opacity. Max-width 520px.
4. **Vertical space:** `--space-10` (40px).
5. **CTA**: "Book Your Free Design Consultation" — underline-and-arrow style (matching Sol Haus). Inter 500, 14px, uppercase, tracking 0.08em. Colour `--color-white`. Bottom border: `1px solid var(--color-white)`, padding-bottom 8px. Arrow (`→`) right of text with 12px gap. On hover: border colour transitions to `--color-accent`, arrow translates right 4px. `transition: all 0.3s ease`.

**Bottom padding:** `--space-20` (80px) from viewport bottom to CTA.

**Entrance animation:** Headline fades in and translates up (`opacity: 0, translateY(30px)` to `opacity: 1, translateY(0)`) over 0.8s with `ease-out`. Subheadline follows with a 0.15s delay. CTA follows with a 0.3s delay.

**Mobile (< 768px):** Headline spans full width (4 columns), `--text-hero` drops to 40px. Subheadline max-width removed (full width). Bottom padding reduces to `--space-12` (48px).

---

## 5. Section 2 — Pain Points (AMPLIFY)

**Visual reference:** Sol Haus about section (image 2) — asymmetric two-column layout with text left and images right.

**Background:** `var(--color-surface)` (#EBF4F6). Full-width. Padding: `--space-32` (128px) top and bottom on desktop.

**Layout:** Two columns, asymmetric. Left column spans 5 of 12 grid columns. Right column spans 6 of 12 (with a 1-column gap).

**Left column content (top to bottom):**
1. **Section label**: "THE REAL COST" — `--text-label`, uppercase, `--color-accent`, `margin-bottom: --space-6` (24px).
2. **Heading**: "What Bad Interiors Actually Cost You" — Playfair Display, `--text-h2` (48px), `--color-text-primary`. `margin-bottom: --space-12` (48px).
3. **Pain-point cards** (3 total, stacked vertically, `gap: --space-8` (32px)):

   Each card is a horizontal flex container:
   - **Left icon area**: 48x48px circle with `background: var(--color-white)`, `box-shadow: var(--shadow-sm)`. Contains a teal-coloured icon (see below). Flex-shrink 0.
   - **Right text area**: `padding-left: --space-5` (20px).
     - **Bold lead**: Inter 500, `--text-body-bold`, `--color-text-primary`. Displays the bold portion of the PASTOR bullet (e.g. "₹2–5 Lakhs in rework.").
     - **Body text**: Inter 300, `--text-body`, `--color-text-secondary`. Displays the explanation text. `margin-top: --space-1` (4px).

   Icon assignments:
   - Card 1 (financial): Rupee sign or wallet icon — `--color-secondary` fill.
   - Card 2 (emotional): Home/house icon with a crack or stress indicator — `--color-secondary` fill.
   - Card 3 (time): Clock or calendar icon — `--color-secondary` fill.

   **Copy mapping:**
   - Card 1 bold: "₹2–5 Lakhs in rework." Body: "Cheap contractors cut corners. You discover warped cabinets, peeling paint, and misaligned tiles six months in — and pay a second team to fix what the first one broke."
   - Card 2 bold: "A home that drains you instead of recharging you." Body: "You walk in after a 10-hour workday to clashing colours, cluttered layouts, and rooms that feel smaller than they are. Your own home stresses you out."
   - Card 3 bold: "6–12 months lost to delays and ghosting." Body: "The carpenter stops showing up. The painter needs 'just one more week.' Your move-in date slides from Diwali to next Diwali — and nobody answers your calls."

**Right column:** Two images in an asymmetric masonry layout mirroring Sol Haus image 2:
- **Image A** (large): Spans the full right-column width, aspect ratio approximately 3:4 (portrait). `border-radius: --radius-xl` (28px). Shows a completed Deleite living room or kitchen interior. `object-fit: cover`.
- **Image B** (small): Sits top-right, overlapping Image A by approximately 40px on the left and 20px on the top, width 45% of the right column, aspect ratio 1:1. `border-radius: --radius-lg` (20px). Shows a close-up detail (wallpaper texture, fixture, material swatch). `box-shadow: var(--shadow-lg)`.

**Scroll animation:** Entire section fades in-up on entering viewport (IntersectionObserver, threshold 0.15). Left column content staggers: label at 0s, heading at 0.1s, card 1 at 0.2s, card 2 at 0.3s, card 3 at 0.4s. Right-column images slide in from the right (`translateX(40px)`) with 0.6s `ease-out`.

**Tablet (768–1023px):** Stack to single column. Images sit above text. Image B hides. Image A becomes full-width at 56vh max-height. Pain cards remain stacked.

**Mobile (< 768px):** Same single-column stack. Padding reduces to `--space-20` top/bottom. Heading drops to `--text-h2` mobile size (32px). Icon circles shrink to 40x40px.

---

## 6. Section 3 — Solution Bento Grid (SOLUTION)

**Visual reference:** Sol Haus services section (image 4) — dark background, left text column, right 2x2 bento grid of white cards.

**Background:** `var(--color-primary)` (#09637E). Full-width. Behind the solid colour, render a faded botanical/interior photograph at 6% opacity (`opacity: 0.06; mix-blend-mode: luminosity`) to add subtle texture without visual noise. Padding: `--space-32` top/bottom.

**Layout:** Two zones. Left zone spans 4 of 12 columns. Right zone spans 7 of 12 (1-column gap).

**Left zone (top to bottom):**
1. **Section label**: "WHAT WE DO" — `--text-label`, uppercase, `--color-accent`.
2. **Vertical space:** `--space-6`.
3. **Heading**: "One Team. One Timeline. Zero Surprises." — Playfair Display, `--text-h2`, `--color-text-inverse`.
4. **Vertical space:** `--space-8`.
5. **Intro body**: "Here is what changes when you hand your home to Deleite Infinity." — Inter 300, `--text-body`, `--color-text-inverse` at 80% opacity. Max-width 320px.
6. **Vertical space:** `--space-10`.
7. **CTA link**: "Explore Our Process →" — underline-and-arrow style. Inter 500, 14px, uppercase, `--color-white`. On hover: arrow moves right 4px, underline colour shifts to `--color-accent`.

**Right zone — 2x2 Bento Grid:**

`display: grid; grid-template-columns: 1fr 1fr; gap: --space-6` (24px).

Each card:
- **Container**: `background: var(--color-white)`. `border-radius: --radius-lg` (20px). `padding: --space-8` (32px). No border. `box-shadow: none` (cards sit flat; the white on dark teal provides sufficient contrast). On hover: `transform: translateY(-4px); box-shadow: var(--shadow-lg); transition: all 0.35s ease`.
- **Number**: "01" / "02" / "03" / "04" — Inter 400, `--text-small`, `--color-accent`. Top-left of card. `margin-bottom: --space-4`.
- **Lottie container**: 80x80px area. `margin-bottom: --space-5`. Contains a Lottie animation illustrating the benefit (see below). Lottie plays on hover; pauses at first frame when not hovered. If Lottie assets are unavailable, fall back to static SVG icons with a `scale(1.05)` hover transition.
- **Title**: Inter 500, 16px, uppercase, tracking 0.06em, `--color-text-primary`. `margin-bottom: --space-3`.
- **Body**: Inter 300, `--text-small` (14px), `--color-text-secondary`. Line-height 1.6.

**Card copy mapping (from PASTOR Section 3):**

| Card | Number | Title              | Body                                                                                                                                                                     | Lottie concept          |
|------|--------|--------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------|
| 1    | 01     | SINGLE POINT OF CONTACT | No chasing five different vendors. One project manager owns your timeline, your budget, and your sanity. You call one number. You get answers the same day.             | Phone/headset animation  |
| 2    | 02     | TRUSTED MATERIALS  | We use premium Korian wallpapers — not the stuff that bubbles and peels in Bengaluru humidity. Every paint brand, every fixture, every hinge gets picked for durability first, looks second. | Material swatch flip     |
| 3    | 03     | REMOTE EXECUTION   | Half our clients manage projects remotely. We send photo updates, video walkthroughs, and progress reports on schedule. Your flat gets built whether you are in Bengaluru or Bahrain. | Location pin pulse       |
| 4    | 04     | DESIGNED FOR YOU   | We do not do cookie-cutter "modern grey" for every flat. We sit with you (or hop on a video call), understand how you live, and design around that.                     | Paintbrush/palette morph |

**Scroll animation:** Cards stagger in: top-left at 0s, top-right at 0.12s, bottom-left at 0.24s, bottom-right at 0.36s. Each enters with `opacity: 0, translateY(24px)` to resting state over 0.5s `ease-out`.

**Tablet:** Switch to single column for left zone (full width) above the bento grid (full width, still 2x2).

**Mobile:** Bento grid collapses to a single column (4 cards stacked). Left zone heading drops to `--text-h2` mobile (32px). Padding reduces to `--space-20`.

---

## 7. Section 4 — Testimonial Carousel (TRANSFORMATION)

**Component:** Install via:
```bash
npx shadcn@latest add https://21st.dev/r/maxim.bort.devel/circular-testimonials
```
This adds `CircularTestimonials` to `src/components/ui/circular-testimonials.tsx`. Dependencies: `react-icons`, `framer-motion`.

**Background:** `var(--color-white)` (#FFFFFF). Padding: `--space-32` top/bottom.

**Layout:** Centered container, max-width 896px (`56rem` — the component's internal max-width).

**Above the component — Section header:**
1. **Section label**: "TESTIMONIALS" — `--text-label`, uppercase, `--color-accent`, centred. `margin-bottom: --space-3`.
2. **Heading**: "Real Projects. Real Families." — Playfair Display, `--text-h2`, `--color-text-primary`, centred. `margin-bottom: --space-16` (64px).

**Component props:**

```tsx
<CircularTestimonials
  autoplay={true}
  testimonials={[
    {
      quote:
        "We bought our first flat and had no idea where to start with interiors. Deleite took our rough Pinterest board and turned it into a full design plan in one week. The modular kitchen fits everything we need. The wardrobe uses every inch of space. Friends walk in and ask who did it. Total project time: 45 days. We moved in on the date they promised.",
      name: "Arjun & Meera S.",
      designation: "First-time homeowners, Yelahanka",
      src: "/images/testimonial-arjun-meera.jpg",
    },
    {
      quote:
        "I was nervous hiring an interior team I could not supervise in person. Deleite sent me daily photo updates and a weekly video walkthrough on WhatsApp. When I flew in for the final reveal, the painting, wallpaper, and furniture matched the 3D render almost exactly. They handled every vendor, every delivery, every problem — and I never had to take a single day off work for it.",
      name: "Faizan K.",
      designation: "NRI homeowner, managed project remotely from Dubai",
      src: "/images/testimonial-faizan.jpg",
    },
  ]}
  colors={{
    name: "#0A2A33",
    designation: "#3D6B7A",
    testimony: "#3D6B7A",
    arrowBackground: "#09637E",
    arrowForeground: "#EBF4F6",
    arrowHoverBackground: "#088395",
  }}
  fontSizes={{
    name: "1.5rem",
    designation: "0.925rem",
    quote: "1.125rem",
  }}
/>
```

**Image requirements:**
- `testimonial-arjun-meera.jpg`: Photo of the completed 1 BHK at Arun Patios (living area or kitchen). Aspect ratio should work well within the component's 24rem-tall circular image container. Warm, well-lit interior shot.
- `testimonial-faizan.jpg`: Photo of the completed Horamavu flat (living room or bedroom). Same aspect ratio and lighting guidelines.
- If more than 2 testimonials are added later, the component handles any array length.

**Font override:** The component uses inline styles. To ensure Playfair Display applies to the `.name` element, add a global CSS rule:
```css
.testimonial-container .name {
  font-family: 'Playfair Display', Georgia, serif;
}
```

**Scroll animation:** The entire testimonial section fades in-up (opacity + translateY) on intersection. Internal carousel transitions are handled by the component's built-in Framer Motion animations (0.8s cubic-bezier for image transforms, word-by-word quote reveal).

**Mobile:** The component is internally responsive — it switches from a 2-column grid (image | text) to a single-column stack at 768px. No additional overrides needed. Arrow buttons move below the quote text.

---

## 8. Section 5 — Pricing Tiers (OFFER)

**Background:** `var(--color-surface)` (#EBF4F6). Padding: `--space-32` top/bottom.

**Header (centred):**
1. **Section label**: "PRICING" — `--text-label`, uppercase, `--color-accent`. `margin-bottom: --space-3`.
2. **Heading**: "Pick the Package That Fits Your Home" — Playfair Display, `--text-h2`, `--color-text-primary`. `margin-bottom: --space-4`.
3. **Subline**: "All packages include a free initial design consultation and a 1-year service warranty." — Inter 300, `--text-body`, `--color-text-secondary`. `margin-bottom: --space-16` (64px).

**Card layout:** `display: grid; grid-template-columns: repeat(3, 1fr); gap: --space-6` (24px). Max-width 1080px, centred.

**Each pricing card:**
- **Container**: `background: var(--color-white)`. `border-radius: --radius-xl` (28px). `padding: --space-10` (40px) top/bottom, `--space-8` (32px) left/right. `box-shadow: var(--shadow-md)`. `backdrop-filter: blur(8px)`. `border: 1px solid var(--color-glass-border)`. On hover: `transform: translateY(-6px); box-shadow: var(--shadow-xl); transition: all 0.35s ease`.
- **Recommended badge** (Standard card only): Absolutely positioned, top-centre, offset -14px from top edge. Pill-shaped (`--radius-full`). `background: var(--color-secondary)`. `color: var(--color-white)`. Inter 500, 12px, uppercase, tracking 0.08em. Padding: 6px 20px. Text: "MOST POPULAR".

**Card content stack (top to bottom):**
1. **Tier name**: Inter 500, 13px, uppercase, tracking 0.1em, `--color-accent`. (e.g. "ESSENTIAL", "STANDARD", "PREMIUM").
2. **Space:** `--space-3`.
3. **Price**: "₹1.5 Lakhs" / "₹4.5 Lakhs" / "₹12 Lakhs" — Playfair Display, `--text-price`, `--color-text-primary`.
4. **Price qualifier**: "starting at" — Inter 300, `--text-small`, `--color-text-secondary`. Sits directly above the price number (visually reads as "starting at / ₹4.5 Lakhs").
5. **Space:** `--space-2`.
6. **Best for**: "1 BHK / Studio" / "2–3 BHK" / "Villas / Commercial" — Inter 400, `--text-small`, `--color-text-secondary`.
7. **Space:** `--space-8`.
8. **Divider**: `1px solid var(--color-accent)` at 20% opacity. Full card width (edge to edge, accounting for padding with negative margins).
9. **Space:** `--space-8`.
10. **Timeline**: "2–3 weeks" / "45–60 days" / "75–100 days" — label "Timeline" in Inter 500, `--text-small`, `--color-text-secondary`; value in Inter 400, `--text-body`, `--color-text-primary`. Displayed as label-value pair.
11. **Space:** `--space-6`.
12. **Includes list**: Bulleted list. Each item: Inter 300, `--text-small`, `--color-text-secondary`. Bullet: a small 6px circle in `--color-accent`. Line-height 2.0 for generous vertical rhythm.

    - Essential: Interior painting | Wallpaper selection & fixing | Basic furnishing consultation | Colour palette design.
    - Standard: Full interior design | Modular kitchen | Wardrobes | Painting | Wallpaper | Lighting plan | Furniture layout.
    - Premium: End-to-end design + project management | Premium materials | Custom furniture | False ceiling | Electrical & plumbing coordination.

13. **Space:** `--space-10`.
14. **CTA button**: Full-width. Height 52px. `border-radius: --radius-md` (12px). Text: "Get Started" — Inter 500, 15px, uppercase, tracking 0.06em.
    - Essential & Premium cards: `background: transparent`. `border: 1.5px solid var(--color-secondary)`. `color: var(--color-secondary)`. On hover: `background: var(--color-secondary); color: var(--color-white)`.
    - Standard (recommended) card: `background: var(--color-secondary)`. `color: var(--color-white)`. No border. On hover: `background: var(--color-primary); box-shadow: var(--shadow-glow)`.
    - All: `transition: all 0.3s ease`. `cursor: pointer`.

**Scroll animation:** Three cards stagger in: left at 0s, centre at 0.15s, right at 0.3s. Each enters with `opacity: 0, translateY(24px)`.

**Tablet (768–1023px):** Three columns remain but cards get tighter padding (`--space-6` all around). Font sizes remain the same.

**Mobile (< 768px):** Single column stack. Cards go full-width with `--space-4` gap. Standard (recommended) card renders first (re-order with CSS `order: -1`). "MOST POPULAR" badge remains.

---

## 9. Section 6 — Final CTA + Footer (RESPONSE)

**Background:** Gradient from `var(--color-primary)` to `#065365` (a slightly deeper teal), direction `160deg`. Full-width. Padding: `--space-32` top, `--space-16` bottom.

**CTA block (centred, max-width 640px):**
1. **Heading**: "Your home deserves better than 'good enough.'" — Playfair Display, `--text-h2`, `--color-text-inverse`. Text-align centre.
2. **Space:** `--space-6`.
3. **Body**: "Book a free 30-minute design consultation. Tell us about your space, your timeline, and your budget — and we will show you exactly what is possible." — Inter 300, `--text-body`, `--color-text-inverse` at 85% opacity. Text-align centre.
4. **Space:** `--space-10`.
5. **CTA button**: "Book Your Free Consultation →" — centred, inline-flex. Height 56px. `padding: 0 --space-10` (40px). `border-radius: --radius-full`. `background: var(--color-white)`. `color: var(--color-primary)`. Inter 500, 15px, uppercase, tracking 0.06em. On hover: `background: var(--color-accent); color: var(--color-primary); box-shadow: var(--shadow-glow)`. `transition: all 0.3s ease`. Arrow (`→`) has `margin-left: 8px` and translates right 4px on hover.

**Contact strip** — below CTA, centred, `margin-top: --space-16`:
- Four items in a horizontal flex row (wrap on mobile), gap `--space-10`:
  - WhatsApp: icon (WhatsApp brand icon, `--color-accent`) + "+91-8310313234" linking to `https://wa.me/918310313234`.
  - Email: mail icon + "crm@deleiteinfinity.com" with `mailto:` link.
  - Address: map-pin icon + "Kolte Patil Mirabilis, Horamavu Agara Road, Bengaluru".
  - Hours: clock icon + "Mon–Sat, 9 AM – 6 PM".
- All text: Inter 300, `--text-small`, `--color-text-inverse` at 70% opacity. Icons: 18px, `--color-accent`. On hover: text opacity rises to 100%.

**Divider:** `1px solid rgba(122, 178, 178, 0.2)`. `margin-top: --space-12`.

**Footer bar:** Flex row, space-between. `padding-top: --space-6`.
- Left: "© 2026 Deleite Infinity. Bengaluru." — Inter 300, `--text-small`, `--color-text-inverse` at 50% opacity.
- Right: Social icons (Instagram, WhatsApp, LinkedIn) — 20px, `--color-accent`. `gap: --space-5`. On hover: `color: var(--color-white)`. `transition: color 0.2s ease`.

**Mobile:** Contact strip stacks vertically (flex-direction: column, gap `--space-6`). Footer bar also stacks centred.

---

## 10. Animation & Interaction Specification

### 10.1 Scroll-triggered fade-in

Every major section uses an IntersectionObserver-based fade-in. Implementation recommendation: a reusable `<FadeInOnScroll>` wrapper component.

- **Trigger threshold:** 0.15 (fires when 15% of the element is visible).
- **Initial state:** `opacity: 0; transform: translateY(24px)`.
- **Final state:** `opacity: 1; transform: translateY(0)`.
- **Duration:** 0.6s. **Easing:** `cubic-bezier(0.25, 0.46, 0.45, 0.94)`.
- **Stagger children:** When a section has multiple staggered elements, each child delays by 0.1–0.15s (defined per-section above).
- **Once only:** Animation triggers once. Do not re-animate on scroll-up.

### 10.2 Navbar scroll transition

Described in Section 3. Uses a scroll event listener (throttled to 16ms via `requestAnimationFrame`) checking `window.scrollY > 80`.

### 10.3 Hover states (global rules)

- **Buttons (filled):** Scale to `1.02`, shadow deepens. `transition: all 0.3s ease`.
- **Buttons (outlined):** Fill transitions in. `transition: all 0.3s ease`.
- **Underline links:** Arrow icon translates right 4px. `transition: transform 0.25s ease`.
- **Cards:** Translate up 4–6px, shadow deepens. `transition: all 0.35s ease`.
- **Images (in grid/masonry):** Scale to `1.03` inside overflow-hidden container. `transition: transform 0.5s ease`.

### 10.4 Lottie integration (Section 3 bento cards)

- Source: Provide LottieFiles JSON animations, loaded via `lottie-react` or `@lottiefiles/react-lottie-player`.
- Behaviour: Paused at frame 0 by default. Plays forward on card hover. Reverses on mouse-leave (or snaps to frame 0 if reverse is not smooth).
- Size: 80x80px container.
- Fallback: If Lottie assets are not yet available, use static SVG icons from Lucide or Phosphor icon libraries (outline style, `stroke-width: 1.5`, colour `--color-secondary`).

### 10.5 Testimonial carousel

All transitions handled internally by the `CircularTestimonials` component:
- Image transforms: 0.8s `cubic-bezier(0.4, 2, 0.3, 1)`.
- Quote text: Framer Motion word-by-word stagger (0.02s per word).
- Autoplay interval: 5 seconds.
- Keyboard: Left/Right arrow keys navigate.

### 10.6 Smooth scroll

All in-page anchor links (`#services`, `#pricing`, etc.) use `scroll-behavior: smooth` on `html`. Offset by navbar height (72px) using `scroll-margin-top: 72px` on target sections.

---

## 11. Responsiveness Matrix

| Section        | Desktop (1024+)                                 | Tablet (768–1023)                             | Mobile (< 768)                              |
|----------------|--------------------------------------------------|-----------------------------------------------|----------------------------------------------|
| Navbar         | 3-zone flex, 72px tall                           | Same, may condense link spacing               | Hamburger menu, 64px tall                    |
| Hero           | 7/12 col text, 72px heading                     | 8/12 col, 56px heading                        | Full-width, 40px heading                     |
| Amplify        | 2-col (5+6), masonry images right               | Single col, image above, Image B hidden       | Single col, 32px heading, 40px icons          |
| Solution       | 2-zone (4+7), 2x2 bento grid                   | Single col text above 2x2 grid                | Single col text above single-col cards       |
| Testimonials   | 2-col grid internal to component                | 2-col grid (component handles)                | Single col stack (component handles)         |
| Pricing        | 3-col cards                                      | 3-col tighter padding                         | Single col, "Standard" card first via order  |
| Final CTA      | Centred block, horizontal contact strip          | Same, contact strip may wrap                  | Stacked contact strip, centred footer        |

All breakpoint transitions use the fluid type and spacing values defined in Section 1.2 and 1.3. No abrupt layout jumps — prefer CSS `clamp()` for fluid sizing between breakpoints where possible (e.g., `font-size: clamp(2rem, 4vw, 3rem)` for `--text-h2`).

---

## 12. Accessibility & Performance

### 12.1 WCAG AA Compliance

| Foreground              | Background    | Contrast Ratio | Pass? |
|-------------------------|---------------|----------------|-------|
| `#0A2A33` (text)        | `#EBF4F6`     | 13.8:1         | Yes   |
| `#3D6B7A` (secondary)   | `#EBF4F6`     | 5.2:1          | Yes   |
| `#EBF4F6` (inverse)     | `#09637E`     | 6.1:1          | Yes   |
| `#FFFFFF` (white)        | `#09637E`     | 7.4:1          | Yes   |
| `#FFFFFF` (white)        | `#088395`     | 5.8:1          | Yes   |

All interactive elements must have a visible focus ring: `outline: 2px solid var(--color-accent); outline-offset: 3px` on `:focus-visible`. Remove default outline only when a custom one is applied.

### 12.2 Semantic HTML

- Use `<header>` for navbar, `<main>` for page content, `<footer>` for final section.
- Each section is a `<section>` with an `aria-labelledby` pointing to its heading `id`.
- Pricing cards use `<article>` tags.
- CTA buttons use `<button>` or `<a>` (depending on whether they navigate or trigger a modal). Never a styled `<div>`.
- Images use descriptive `alt` text. Decorative/background images use `alt=""` and `aria-hidden="true"`.

### 12.3 Performance

- **Images:** Serve in WebP format with JPEG fallback via `<picture>`. Lazy-load all images below the fold (`loading="lazy"`). Hero image is eagerly loaded (`loading="eager"`, `fetchpriority="high"`).
- **Fonts:** Preconnect + `font-display: swap`. Subset to Latin if file size is a concern.
- **Lottie:** Load JSON files asynchronously. Do not block initial render. Total Lottie payload should not exceed 200KB for all four animations combined.
- **CSS:** Use CSS custom properties for theming. Purge unused styles in production.
- **JavaScript:** Minimize client-side JS. The only required libraries are `framer-motion` (used by CircularTestimonials), `react-icons`, and optionally `lottie-react`. Tree-shake unused exports.
- **Core Web Vitals targets:** LCP < 2.5s, FID < 100ms, CLS < 0.1.

### 12.4 SEO Baseline

- Single `<h1>` (the hero headline).
- Logical heading hierarchy: `<h2>` for section headings, `<h3>` for card titles / sub-sections.
- `<title>`: "Deleite Infinity | Premium Interior Design in Bengaluru".
- `<meta name="description">`: "Deleite Infinity designs, builds, and delivers home interiors in Bengaluru. From 1 BHK flats to villas — one team, one timeline, zero surprises."
- Open Graph and Twitter Card meta tags with hero image.

---

## Appendix: Asset Checklist

| Asset                            | Format     | Dimensions / Notes                          |
|----------------------------------|------------|---------------------------------------------|
| Hero background image            | WebP/JPEG  | 2560x1440 minimum, interior photography     |
| Amplify Image A                  | WebP/JPEG  | 800x1067 (3:4), completed living/kitchen    |
| Amplify Image B                  | WebP/JPEG  | 480x480 (1:1), material/detail close-up     |
| Testimonial — Arjun & Meera      | WebP/JPEG  | 800x800 min, completed 1BHK Arun Patios     |
| Testimonial — Faizan             | WebP/JPEG  | 800x800 min, completed Horamavu flat         |
| Solution background texture      | WebP/JPEG  | 1920x1080, faded interior, used at 6% opacity|
| Lottie — phone/headset           | JSON       | < 50KB                                       |
| Lottie — material swatch         | JSON       | < 50KB                                       |
| Lottie — location pin            | JSON       | < 50KB                                       |
| Lottie — paintbrush/palette      | JSON       | < 50KB                                       |
| Logo — Deleite Infinity          | SVG        | Horizontal lockup, white + dark versions     |
| Social icons (IG, WA, LinkedIn)  | SVG/Lucide | 20px render size                             |
| Favicon                          | ICO/PNG    | 32x32 and 180x180 (Apple touch)             |
