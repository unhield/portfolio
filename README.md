# Raj Joshi — Portfolio v2

Personal portfolio and engineering case studies website for Raj Joshi (`https://raj.unids.com`).

## Technology Stack

- **Framework**: [Astro](https://astro.build) (Static Site Generation / SSG)
- **Language**: TypeScript (Strict type checking)
- **Styling**: Modern CSS with CSS Custom Properties (Design Tokens)
- **Content**: Astro Content Collections with Zod schemas
- **Hosting / Deployment**: GitHub Pages via GitHub Actions

## Project Structure

```text
src/
├── components/          # Reusable UI, navigation, and section components
├── content/             # Structured markdown collections (projects, research)
├── data/                # Typed configuration and metadata
├── layouts/             # BaseLayout and ProjectLayout wrappers
├── lib/                 # Metadata and utility helper functions
├── pages/               # Static route definitions
└── styles/              # Design tokens, reset, typography, global & motion CSS

public/                  # Static assets (CNAME, robots.txt, icons, images)
```

## Local Development

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run type checking
npm run check

# Build production static output (dist/)
npm run build

# Preview production build locally
npm run preview
```

## Deployment Architecture

The website deploys to **GitHub Pages** using static output format with directory index structure. Deployment is automated via GitHub Actions on pushes to the `main` branch. Custom domain configuration is preserved via `public/CNAME`.
