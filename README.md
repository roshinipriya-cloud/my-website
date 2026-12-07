# Elecombadu Roshinipriya — 3D Developer Portfolio

A classic, refined, production-quality 3D developer portfolio built with **React**, **Vite**, **Three.js** (`@react-three/fiber` & `@react-three/drei`), **Framer Motion**, and **CSS3**.

## Features

- **Classic 3D Aesthetic**: Deep navy (`#0A0F1E`–`#111827`), brushed slate glassmorphism, layered shadows, soft reflections, and champagne gold accents (`#D4AF37`).
- **Interactive 3D Scene**: Lazy-loaded React Three Fiber geometric centerpiece with brushed metal & frosted glass materials, subtle mouse parallax, depth fog, and automatic CSS 3D fallback when WebGL is unavailable.
- **Zero Photos**: No headshots, stock images, or avatars — featuring layered 3D Playfair Display hero typography with a light sweep alongside the 3D sculpture.
- **All Portfolio Sections**:
  - 3D Loading Screen (`ER` monogram + progress bar)
  - Hero, About Me (with Quick Facts & 3D Strength chips), Technical Skills (grouped including Internship Stack), Projects (`Book-a-Doctor` & `Competitive Price Scraper`), Education Timeline, SmartBridge Internship Timeline, Certifications, Achievements, Contact Me (3D cards + validated contact form with `mailto:` fallback), and Footer.
- **Accessibility & Motion**: Semantic HTML5 landmarks, keyboard navigation, WCAG AA contrast, and full `prefers-reduced-motion` support.
- **Built-in Edit Mode**: Discreet **Edit** button in the navbar protected by a passcode prompt (`src/config/editConfig.js`), featuring live preview, add/remove/reorder controls, **Save** (`localStorage`), **Cancel**, and **Reset to Default**.

## Prerequisites

- Node.js `v18+` (tested with `v20.18.0`)
- npm

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the Vite development server
npm run dev
```

Open the URL printed in your terminal (default: `http://localhost:5173`).

## Production Build & Preview

```bash
# Build optimized static bundle into dist/
npm run build

# Preview the production build locally
npm run preview
```

## Editing Portfolio Content

### Option 1: Edit the Central Data File
Open [`src/data/portfolioData.js`](src/data/portfolioData.js) and update any section (personal info, skills, projects, education, experience, certifications, achievements, strengths, or contact links).

### Option 2: Built-in Browser Edit Mode
1. Click the **Edit** button on the right side of the navigation bar.
2. Enter the passcode (default: `Roshini@2026`, configurable in [`src/config/editConfig.js`](src/config/editConfig.js)).
3. Modify any section, reorder items, toggle **Side Dock** or **Live Preview**, and click **Save** (saved to browser `localStorage`) or **Reset to Default** to restore `src/data/portfolioData.js`.

## Deployment (Vercel / Netlify)

### Vercel
1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com).
3. Framework preset: **Vite** (`npm run build`, output directory: `dist`).
4. Click **Deploy**.

### Netlify
1. Connect your GitHub repository in [Netlify](https://netlify.com).
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Click **Deploy site**.
