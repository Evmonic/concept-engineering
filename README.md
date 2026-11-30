# Concept Engineering

[![CI](https://github.com/Evmonic/concept-engineering/actions/workflows/ci.yml/badge.svg)](https://github.com/Evmonic/concept-engineering/actions/workflows/ci.yml)

Website for **Concept Engineering**, a Collingswood, NJ engineering service providing diagnostics, repair, maintenance, consulting, training, and technical advisory for medical devices, electronic boards, and general electronics.

Its main difference is AI-assisted diagnostics: workflow automation speeds up fault-finding, and an experienced Biomedical & Clinical Engineer reviews every finding and leads the repair.

Designed and built by [Evmonic](https://github.com/Evmonic).

## Tech stack

| Area                 | Tool                                                   |
| -------------------- | ------------------------------------------------------ |
| Framework            | [Next.js](https://nextjs.org) (App Router, TypeScript) |
| Styling              | [Tailwind CSS](https://tailwindcss.com)                |
| Icons                | [Lucide](https://lucide.dev)                           |
| Content and bookings | [Sanity](https://www.sanity.io) (planned)              |
| Email                | [Resend](https://resend.com) (planned)                 |
| Hosting              | [Vercel](https://vercel.com)                           |
| DNS and security     | [Cloudflare](https://www.cloudflare.com)               |

## Getting started

Requires Node 22 (see `.nvmrc`).

```bash
git clone https://github.com/Evmonic/concept-engineering.git
cd concept-engineering
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command         | What it does               |
| --------------- | -------------------------- |
| `npm run dev`   | Start the local dev server |
| `npm run build` | Create a production build  |
| `npm run start` | Serve the production build |
| `npm run lint`  | Run ESLint                 |

## Project structure

```
src/
  app/            Routes, layout and global styles
  components/     UI components (home/ holds homepage sections)
  lib/            Site config and shared data
public/brand/     Logo assets
```

## Brand

| Token          | Hex       | Use                            |
| -------------- | --------- | ------------------------------ |
| `ink`          | `#16191A` | Dark backgrounds, body text    |
| `brand`        | `#0C89C5` | Logo blue, icons               |
| `brand-bright` | `#1E9BDB` | Buttons and highlights on dark |
| `brand-deep`   | `#0A6FA3` | Links and labels on white      |
| `mist`         | `#EEF5FA` | Light section backgrounds      |

Font: DM Sans.

## Continuous integration

GitHub Actions runs lint and a production build on every push and pull request to `main`. Dependabot checks for dependency updates weekly.

## License

© 2026 Concept Engineering. All rights reserved. The source code is public for portfolio purposes; the brand, logo and content may not be reused.
