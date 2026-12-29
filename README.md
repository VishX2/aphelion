# Aphelion

A science magazine website built while learning Next.js and Node.js.

**Live site:** https://your-link.vercel.app

## Features
- Article and topic pages loaded from Postgres
- JSON API for articles
- Newsletter signup

## Tech
Next.js, JavaScript, Tailwind CSS, Neon Postgres, Vercel

## Run locally
1. `npm install`
2. Add `DATABASE_URL` to `.env.local`
3. `node --env-file=.env.local scripts/seed.mjs`
4. `node --env-file=.env.local scripts/create-subscribers.mjs`
5. `npm run dev`