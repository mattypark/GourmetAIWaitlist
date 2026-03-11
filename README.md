# Gourmet AI — Landing Page

A high-polish landing page for [Gourmet AI](https://gourmetai.run), an app that turns a photo of your fridge into personalized recipes. Built with Next.js 14, Framer Motion, Tailwind CSS, and Lenis smooth scrolling.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)

## Features

- **Intro Animation & Page Transitions** — Branded loading sequence with smooth route transitions
- **Scroll-Triggered Animations** — 60fps Framer Motion animations using GPU-accelerated transforms
- **Smooth Scrolling** — Lenis-powered buttery scroll experience
- **Waitlist API** — Server-side endpoint with rate limiting, input validation, and Supabase storage
- **Confirmation Emails** — Automated waitlist emails via Resend
- **Fully Responsive** — Mobile-first design with tablet and desktop breakpoints
- **Accessible** — Reduced motion support, ARIA labels, keyboard navigation, WCAG AA contrast

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Smooth Scroll | Lenis |
| Database | Supabase |
| Email | Resend |
| Icons | Lucide React |
| Hosting | Vercel |

## Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### Setup

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.local.example .env.local
# Fill in your Supabase and Resend credentials in .env.local

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Production Build

```bash
npm run build
npm run start
```

## Project Structure

```
app/
  layout.tsx              # Root layout, fonts, providers
  page.tsx                # Home — assembles all sections
  globals.css             # CSS variables, global styles
  api/waitlist/route.ts   # Waitlist API (rate limiting, validation)
  privacy/page.tsx        # Privacy policy
  terms/page.tsx          # Terms of service
components/
  sections/               # Page sections
    Hero.tsx              # Hero with headline reveal
    ScrollText.tsx        # Parallax scroll text
    WhyBuilding.tsx       # Founder story section
    Features.tsx          # Feature grid with hover effects
    HowItWorks.tsx        # Step-by-step with phone mockups
    CTA.tsx               # Waitlist call-to-action
  IntroAnimation.tsx      # Branded loading animation
  Navigation.tsx          # Fixed header with full-screen menu
  Footer.tsx              # Footer with animated links
  WaitlistFlow.tsx        # Multi-step waitlist form
  PhoneMockup.tsx         # Device mockup component
  AnimatedSection.tsx     # Reusable scroll animation wrapper
  PageTransition.tsx      # Route transition wrapper
  providers/
    MotionProvider.tsx    # Framer Motion config
    SmoothScroll.tsx      # Lenis smooth scroll provider
hooks/
  useScrollAnimation.ts   # Custom scroll animation hooks
lib/
  animations.ts           # Framer Motion variant library
  supabase.ts             # Supabase client singleton
```

## Environment Variables

See `.env.local.example` for required variables:

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key |
| `RESEND_API_KEY` | Resend API key (server-only) |

## License

MIT
