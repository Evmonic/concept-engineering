# Concept Engineering

[![CI](https://github.com/Evmonic/concept-engineering/actions/workflows/ci.yml/badge.svg)](https://github.com/Evmonic/concept-engineering/actions/workflows/ci.yml)

Website for **Concept Engineering**, a Collingswood, NJ engineering service providing diagnostics, repair, maintenance, consulting, training, technical advisory, and cybersecurity for medical devices, electronic boards, and general electronics.

Its main difference is AI-assisted diagnostics: workflow automation speeds up fault-finding, and an experienced Biomedical & Clinical Engineer reviews every finding and leads the repair.

Designed and built by [Evmonic](https://github.com/Evmonic).

## Tech stack

| Area               | Tool                                                                   |
| ------------------ | ---------------------------------------------------------------------- |
| Framework          | [Next.js](https://nextjs.org) (App Router, TypeScript)                 |
| Styling            | [Tailwind CSS](https://tailwindcss.com)                                |
| Icons              | [Lucide](https://lucide.dev)                                           |
| Contact form email | [Resend](https://resend.com)                                           |
| Spam protection    | [Cloudflare Turnstile](https://www.cloudflare.com/products/turnstile/) |
| Hosting            | [Vercel](https://vercel.com)                                           |
| DNS and security   | [Cloudflare](https://www.cloudflare.com)                               |

## Getting started

Requires Node 22 (see `.nvmrc`).

```bash
git clone https://github.com/Evmonic/concept-engineering.git
cd concept-engineering
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

The contact form needs a few settings. Copy `.env.example` to `.env.local` and fill it in:

| Variable                         | Purpose                                      |
| -------------------------------- | -------------------------------------------- |
| `RESEND_API_KEY`                 | Resend API key with sending access           |
| `CONTACT_FROM_EMAIL`             | Sender address on the verified Resend domain |
| `CONTACT_TO_EMAIL`               | Where inquiries are delivered                |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key                |
| `TURNSTILE_SECRET_KEY`           | Cloudflare Turnstile secret key              |

Without the Resend settings, local inquiries are printed to the terminal instead of emailed. Without the Turnstile keys, the spam check is skipped. Add the same variables in the hosting provider's settings for the live site.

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
