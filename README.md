# Raj Joshi — Personal Portfolio

The personal portfolio and technical case study repository of Raj Joshi, showcasing enterprise systems, empirical research, and decision architectures across Business Analytics, Decision Intelligence, and Engineering Knowledge Infrastructure.

Live Website: [https://www.rajjoshi.dev](https://www.rajjoshi.dev)

---

## Overview

This repository houses the source code, content collections, design system, and static deployment pipeline for Raj Joshi's professional web presence. The platform is engineered with an editorial, data-centric design language to present technical case studies, scholarly publications, and professional background.

Core professional domains represented:
- **Business Analytics**: Transactional data modeling, cohort retention analysis, and revenue telemetry.
- **Decision Intelligence**: Connecting analytical models, CLTV projections, and churn hazards to capital allocation.
- **Empirical Research**: Consumer behavioral neuroscience and neuromarketing decision frameworks.
- **Engineering Knowledge Infrastructure**: AST-driven code discovery, canonical knowledge representation, and deterministic reasoning.

---

## Featured Work

### Customer Growth Strategy Engine
An enterprise-grade analytical decision system engineered to transform fragmented transactional histories, subscription lifecycle events, and customer support logs into structured retention economics and capital allocation models.
- **Data Architecture**: PostgreSQL dimensional star schema (`dim_customer`, `dim_subscription`, `dim_product`, `dim_date`, `fact_transaction`, `fact_support`, `fact_usage`).
- **Analytics Engine**: Python and SQL pipeline computing cohort retention matrices, customer lifetime value (CLTV) frontiers, and churn hazard rates.
- **Decision Interface**: Power BI decision cockpit translating statistical telemetry into prioritized capital allocation interventions.
- **Source Repository**: [`unhield/Customer_Growth_Strategy_Engine`](https://github.com/unhield/Customer_Growth_Strategy_Engine)

### Limoxel Platform
An open-source Engineering Knowledge Infrastructure (EKI) designed to make complex software repositories structurally discoverable, understandable, and usable as verified engineering knowledge for software engineers and autonomous AI agents.
- **Core Architecture**: Written in Go, structured across Parser, Language, Extension, and Platform subsystems.
- **Pipeline Stages**: Polyglot AST analysis $\rightarrow$ Canonical Knowledge Representation $\rightarrow$ Relational Knowledge Graph $\rightarrow$ Deterministic Machine & Developer Reasoning.
- **Source Repository**: [`unhield/limoxel`](https://github.com/unhield/limoxel)

---

## Research

### Neuromarketing: Impact of Neuromarketing on Marketing Strategy Success
Empirical research investigating consumer subconscious responses, neuroimaging modalities (fMRI, EEG, Eye-Tracking), and their application in ethical, data-driven marketing decision architectures.
- **Authors**: Raj Joshi, Hiral Parmar
- **Journal**: *Journal of Advance and Future Research (JAAFR)*
- **ISSN**: 2984-889X
- **Volume & Issue**: Vol. 4, Issue 4, April 2026, pp. 920–927
- **Paper ID**: JAAFR2604115
- **Publisher Record**: [https://rjwave.org/jaafr/viewpaperforall.php?paper=JAAFR2604115](https://rjwave.org/jaafr/viewpaperforall.php?paper=JAAFR2604115)

---

## Technology

The portfolio is built as a fast, accessible, static web application:

- **Framework**: [Astro](https://astro.build) (Static Site Generation / SSG)
- **Language**: TypeScript (Strict static typing)
- **Styling Architecture**: Vanilla CSS with CSS Custom Properties (Design Tokens)
- **Typography**: Google Fonts (*Newsreader*, *Plus Jakarta Sans*, *Inter*, *JetBrains Mono*)
- **Icons**: Lightweight inline SVGs
- **Package Manager**: npm

---

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml        # GitHub Actions deployment pipeline
├── public/
│   ├── CNAME                 # Custom domain configuration (www.rajjoshi.dev)
│   ├── favicon.svg           # Vector monogram favicon
│   ├── images/               # Production image and SVG assets
│   │   ├── og/               # Social Open Graph cards
│   │   └── projects/         # Case study architecture visualizations
│   └── robots.txt            # Search crawler directives
├── src/
│   ├── components/           # UI and navigation components
│   │   ├── hero/             # Homepage hero, badge, and credibility components
│   │   ├── home/             # Featured sections and previews
│   │   ├── navigation/       # Header, SideRail, and Footer components
│   │   ├── projects/         # Selected work showcases
│   │   ├── research/         # Research feature cards
│   │   └── ui/               # Reusable atomic UI (Badges, Buttons, Eyebrows)
│   ├── content/              # Content collection definitions
│   ├── data/                 # Central site identity & metadata config (site.ts)
│   ├── layouts/              # BaseLayout and ProjectLayout wrappers
│   ├── lib/                  # Metadata, schema generation, and utilities
│   ├── pages/                # Route definitions
│   │   ├── about/            # Perspective, background, and philosophy
│   │   ├── contact/          # Inquiries and channels
│   │   ├── research/         # Research index & Neuromarketing dossier
│   │   ├── resume/           # Structured web resume
│   │   ├── work/             # Work index, Customer Growth & Limoxel case studies
│   │   ├── 404.astro         # Not found page
│   │   └── index.astro       # Homepage
│   └── styles/               # Design token system and global stylesheets
│       ├── global.css        # Layout containers and surface utilities
│       ├── motion.css        # Transitions and reduced-motion rules
│       ├── reset.css         # Baseline CSS reset
│       ├── tokens.css        # Dark & Light custom property color palettes
│       └── typography.css    # Responsive typography scale
├── astro.config.mjs          # Astro build and output configuration
├── package.json              # Project scripts and dependencies
└── tsconfig.json             # TypeScript configuration
```

---

## Development

Prerequisites: [Node.js](https://nodejs.org) (v18 or higher recommended).

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run Astro and TypeScript diagnostic checks
npm run check
```

---

## Build & Preview

```bash
# Compile production static output to dist/
npm run build

# Preview production build locally
npm run preview
```

---

## Deployment

The platform is configured for static hosting via **GitHub Pages**:
- Deployment is automated via GitHub Actions on pushes to the `main` branch (defined in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)).
- Static files are compiled to the `dist/` directory with directory-based URL routing.
- Custom domain routing for `www.rajjoshi.dev` is managed via [`public/CNAME`](public/CNAME).

---

## Design System

The visual design system implements an editorial data aesthetic:
- **Default Dark Mode**: Deep obsidian background (`#080A0D`), graphite panels (`#0E1218`), sea-green teal accents (`#2DD4BF`), and warm copper highlights (`#E29578`).
- **Light Mode Counterpart**: Warm sandstone canvas (`#FAF8F5`) and crisp white surfaces with charcoal typography (`#12151B`).
- **Persistent Theme Toggle**: Zero-flash client preference persistence via `localStorage`.
- **Responsive Geometry**: Viewport-anchored desktop rails, sticky contents sidebars, and clean stacked mobile reflows.
- **Motion & Accessibility**: Native smooth scrolling with full `prefers-reduced-motion: reduce` accessibility compliance.

---

## Contact

- **Email**: [rajjoshi.pu@gmail.com](mailto:rajjoshi.pu@gmail.com)
- **LinkedIn**: [linkedin.com/in/rajjoshi0408](https://linkedin.com/in/rajjoshi0408)
- **GitHub**: [github.com/unhield](https://github.com/unhield)
- **Location**: Based in Gujarat, India &middot; Open to International Opportunities & Relocation

---

## License

All rights reserved. The design, technical content, case study assets, and research presentations are proprietary to Raj Joshi.
