# URBAN TROP | Architecture & Design

Portfolio website for **URBAN TROP**, an architecture and design studio.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **UI Library:** [React 19](https://react.dev/) with React Compiler enabled
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/postcss`)
- **Animations & Smooth Scroll:**
  - [GSAP](https://gsap.com/) (`gsap`, `@gsap/react`, `ScrollTrigger`)
  - [Framer Motion](https://www.framer.com/motion/)
  - [Lenis](https://lenis.darkroom.engineering/)
  - [SplitType](https://github.com/lukePeavey/split-type)
- **3D & WebGL:**
  - [Three.js](https://threejs.org/) (`@react-three/fiber`, `@react-three/drei`)
  - [OGL](https://github.com/oframe/ogl)
- **Image Optimization:** `next/image` with `sharp`
- **SEO:** Next.js App Router `sitemap.js` (`/sitemap.xml`) and `robots.js` (`/robots.txt`)
- **Linting & Tooling:** ESLint (`eslint-config-next`), TypeScript support

## Project Structure

```text
├── public/
│   ├── images/           # Project & portfolio imagery (.webp)
│   ├── services-icons/   # Service category icons
│   └── videos/           # Showroom media
├── src/
│   ├── app/
│   │   ├── about/        # Studio & about page
│   │   ├── contact/      # Contact & social links page
│   │   ├── gallery/      # Visual gallery page
│   │   ├── projects/     # Projects index & dynamic [category] pages
│   │   ├── services/     # Services page
│   │   ├── layout.js     # Root layout & metadata
│   │   ├── page.js       # Home page
│   │   ├── robots.js     # Robots.txt generator
│   │   └── sitemap.js    # Sitemap.xml generator
│   └── components/       # Reusable UI, navigation, transitions & 3D/WebGL components
├── next.config.ts        # Next.js configuration
└── package.json          # Dependencies and scripts
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build & Production

```bash
npm run build
npm start
```
