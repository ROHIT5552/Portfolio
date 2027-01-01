# Portfolio 2026

A world-class developer portfolio built with Next.js, React 19, TypeScript, Tailwind CSS, Framer Motion, and Lenis smooth scroll.

## Features

- Premium SaaS-inspired design with glassmorphism and animated gradients
- Dark & light themes with system preference support
- Fully responsive, mobile-first layout
- Magnetic buttons, scroll reveals, and micro-interactions
- SEO optimized with sitemap, robots.txt, and JSON-LD structured data
- Accessibility friendly with reduced motion support
- Performance optimized with static generation and image formats

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI:** React 19, TypeScript, Tailwind CSS v4
- **Animation:** Framer Motion, Lenis
- **Components:** shadcn/ui patterns, Lucide Icons
- **Theming:** next-themes

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

## Customization

Edit your personal information in `src/lib/data.ts`:

- Name, title, bio, email, location
- Social links and resume URL
- Skills, projects, and work experience

## Deploy

Optimized for [Vercel](https://vercel.com). Push to GitHub and import the repository, or:

```bash
npx vercel
```

## Project Structure

```
src/
├── app/              # Next.js App Router pages & layout
├── components/
│   ├── effects/      # Animations & visual effects
│   ├── icons/        # Custom SVG icons
│   ├── layout/       # Navbar, footer, theme, smooth scroll
│   ├── sections/     # Page sections (hero, about, etc.)
│   ├── seo/          # SEO components
│   └── ui/           # Reusable UI primitives
└── lib/              # Utilities & site data
```
