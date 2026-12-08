# Borderless Education

Website for Borderless Education: agentic AI platforms for English and math academies.

**One teacher. Every student seen.**

## Stack

- Next.js (App Router)
- Montserrat via `@fontsource/montserrat` (self-hosted, no Google Fonts call)
- Plain CSS in `app/globals.css`. Brand colors are CSS variables at the top (`--black`, `--yellow`).

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit

- Page content: `app/page.jsx` (steps, features, platforms are arrays at the top of the file)
- Booking link and contact email: `app/config.js`
- Colors and type: `app/globals.css`

## Deploy

Import the repo into Vercel. No settings needed.
