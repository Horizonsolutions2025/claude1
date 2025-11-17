# Manara - AI Growth Services In a Box

A premium, modern AI automation agency website for **ManaraGrowth** — a Moroccan AI agency that builds websites and automation systems for businesses.

## 🌟 Brand Identity

- **Company:** ManaraGrowth (branded as "Manara")
- **Tagline:** "AI Growth Services In a Box"
- **Mission:** We build websites and automation systems that make Moroccan businesses run smoother and grow faster
- **Cultural Context:** "Manara" means lighthouse in Arabic — symbolizing guidance through digital transformation

## 🎨 Design System

### Color Palette

- **Background:** `#F9F2E2` (warm cream)
- **Primary Text:** `#0A0B0B` (near-black)
- **Accent:** `#003030` (deep teal)
- **Supporting Grey:** `#666666` (body text)

### Typography

- **Headlines:** Nitti Grotesk Condensed Bold (fallback: Archivo Bold)
- **Subheadings/Emphasis:** Adelle Sans Cnd SemiBold in teal
- **Body Text:** Adelle Sans Cnd Regular in grey
- **Logo Text:** Nitti Grotesk Black in near-black

### Design Principles

- Warm, inviting, premium aesthetic (inspired by Ben.ai)
- Generous white space and breathing room
- Clean geometric layouts, minimal decoration
- Subtle, smooth animations (60fps)
- Professional B2B vibe
- Mobile-first responsive design

## 🛠 Technical Stack

- **React 18** with TypeScript
- **Vite** for fast builds
- **Tailwind CSS** for styling
- **Framer Motion** for smooth animations
- Modern web practices (semantic HTML, accessibility)

## 📂 Project Structure

```
src/
├── components/
│   ├── Navigation.tsx    # Sticky nav with hide/show on scroll
│   ├── Hero.tsx          # Hero section with magnetic CTA
│   ├── Services.tsx      # 3 service cards with animations
│   ├── Process.tsx       # 3-step process section
│   ├── Stats.tsx         # Animated counter stats
│   ├── CTA.tsx           # Call-to-action section
│   └── Footer.tsx        # Footer with 3 columns
├── App.tsx               # Main app component
├── main.tsx              # Entry point
└── index.css             # Global styles & Tailwind config
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## ✨ Features

### Navigation
- Sticky navigation bar
- Hide on scroll down, show on scroll up
- Mobile-responsive hamburger menu
- Smooth section scrolling

### Hero Section
- Eye-catching headline and subheadline
- Magnetic hover effect on primary CTA
- Subtle animated background shapes
- Scroll indicator

### Services Section
- 3 service cards with icons
- Hover animations (lift and shadow)
- "Learn more" links with animated arrows

### Process Section
- 3-step visual process (Discover, Build, Grow)
- Animated connecting line (desktop)
- Large decorative step numbers

### Stats Section
- Animated counters on scroll
- Social proof metrics
- "Made in Casablanca 🇲🇦" pride

### CTA Section
- Prominent call-to-action
- Direct email link for booking calls
- Subtle border hover effect

### Footer
- 3-column layout (Brand, Links, Connect)
- Social media links (Instagram, LinkedIn)
- Bottom bar with copyright and policies

## 🎭 Animations

All animations use Framer Motion for smooth, performant interactions:

- Fade in + slide up on scroll (stagger children)
- Smooth easing functions (ease-out for entrances)
- Intersection Observer for scroll-triggered animations
- Subtle hover states on all interactive elements
- Magnetic hover effect on primary CTAs
- 60fps performance target

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints:
  - Mobile: < 768px
  - Tablet: 768px - 1024px
  - Desktop: > 1024px

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Proper heading hierarchy
- Color contrast compliance

## 📧 Contact

- **Email:** hello@managrowth.com
- **Location:** Casablanca, Morocco 🇲🇦

## 📄 License

© 2025 ManaraGrowth. All rights reserved.

---

Built with ❤️ in Casablanca
