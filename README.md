# Concept Engineering

[![CI](https://github.com/Evmonic/concept-engineering/actions/workflows/ci.yml/badge.svg)](https://github.com/Evmonic/concept-engineering/actions/workflows/ci.yml)

Website for **Concept Engineering**, a Collingswood, NJ engineering service providing diagnostics, repair, maintenance, consulting, training, technical advisory, and cybersecurity for medical devices, electronic boards, and general electronics.

Its main difference is AI-assisted diagnostics: workflow automation speeds up fault-finding, and an experienced Biomedical & Clinical Engineer reviews every finding and leads the repair.

Live at **[conceptengineeringsolutions.com](https://conceptengineeringsolutions.com)**. Designed and built by [Evmonic](https://github.com/Evmonic).

## Tech stack

| Area               | Tool                                                                                                    |
| ------------------ | ------------------------------------------------------------------------------------------------------- |
| Framework          | [Next.js](https://nextjs.org) (App Router, TypeScript)                                                  |
| Styling            | [Tailwind CSS](https://tailwindcss.com)                                                                 |
| Icons              | [Lucide](https://lucide.dev)                                                                            |
| Contact form email | [Resend](https://resend.com)                                                                            |
| Spam protection    | [Cloudflare Turnstile](https://www.cloudflare.com/products/turnstile/)                                  |
| Hosting            | [Cloudflare Workers](https://workers.cloudflare.com) via [vinext](https://github.com/cloudflare/vinext) |
| DNS and redirects  | [Cloudflare](https://www.cloudflare.com)                                                                |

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

Without the Resend settings, local inquiries are printed to the terminal instead of emailed. Without the Turnstile keys, the spam check is skipped.

On Cloudflare, the two email addresses are set in `cloudflare.config.ts`, and the two secrets (`RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`) are stored as Worker secrets in the Cloudflare dashboard. For a local Cloudflare preview, put the secrets in `.dev.vars` (git-ignored). The Turnstile site key is read from `.env.local` at build time.

## Scripts

| Command                 | What it does                         |
| ----------------------- | ------------------------------------ |
| `npm run dev`           | Start the local dev server           |
| `npm run build`         | Create a production build            |
| `npm run start`         | Serve the production build           |
| `npm run lint`          | Run ESLint                           |
| `npm run build:vinext`  | Build the Cloudflare Workers version |
| `npm run start:vinext`  | Preview the Cloudflare build locally |
| `npm run deploy:vinext` | Build and deploy to Cloudflare       |

## Deployment

The site runs on Cloudflare Workers in the Concept Engineering Cloudflare account (pinned by `accountId` in `cloudflare.config.ts`) and is served on `conceptengineeringsolutions.com`. `www` redirects to the main domain with a Cloudflare redirect rule.

To deploy:

```bash
npx cf auth login   # once; approve access to the Concept Engineering account
npm run deploy:vinext
```

DNS for the domain is managed in Cloudflare. It includes the Google Workspace (MX, SPF, DKIM, DMARC) and Resend records, so take care when editing it.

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

GitHub Actions runs lint and a production build on every push and pull request to `main`.

## License

© 2026 Concept Engineering. All rights reserved. The source code is public for portfolio purposes; the brand, logo and content may not be reused.
