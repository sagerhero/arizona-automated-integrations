# Arizona Automated Integrations

A production-ready website for Arizona Automated Integrations — an AI & business automation agency serving small and medium businesses in Arizona.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Deployment:** Vercel

## Getting Started

1. **Clone the repo:**
   ```bash
   git clone <your-repo-url>
   cd arizona-automated-integrations
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` with your values.

4. **Run the dev server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Project Structure

```
app/              → Pages (Home, About, Services, Contact, Privacy)
components/
  layout/         → Navbar, Footer, ScrollProgress, CookieBanner
  home/           → Hero, Stats, ServicesPreview, WhyChooseUs, FAQ, ROI Calculator
  services/       → ServiceDetail
  contact/        → ContactForm, CalendlyEmbed
  ui/             → Button, Card, Accordion, Input, SectionWrapper
  chat/           → ChatWidget
lib/              → Constants, types, theme context
```

## Features

- Dark/light mode toggle
- Scroll-triggered animations
- Animated stat counters
- Interactive ROI calculator
- Accordion FAQ
- Live chat widget (placeholder — ready for AI integration)
- Contact form with client-side validation
- Cookie consent banner
- Scroll progress indicator
- Fully responsive (mobile-first)
- SEO optimized (meta tags, JSON-LD, sitemap, robots.txt)
- Accessible (ARIA labels, keyboard navigation)

## Deployment

Push to GitHub and connect to [Vercel](https://vercel.com) for automatic deployments.
