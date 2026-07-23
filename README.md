# EnglishDailyLearning

A conventional Next.js App Router project for daily English video lessons,
vocabulary practice, dictation, and listening quizzes.

## Requirements

- Node.js 20.9 or newer
- npm

## Start the project

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Copy `.env.example` to `.env.local` when the public URL or contact email differs
from the defaults. `NEXT_PUBLIC_SITE_URL` is used for canonical URLs, robots.txt,
structured data, and the XML sitemap.

## Available commands

```bash
npm run dev     # Start Next.js in development mode
npm run build   # Create a production build
npm run start   # Run the production build
npm run lint    # Check the code
npm test        # Run lint and a production build
```

## Project structure

- `app/page.tsx` — homepage
- `app/daily/2026-07-22/page.tsx` — the current dated lesson page
- `app/data/lessons.ts` — lesson content shared by the activity and reference
- `app/lessons/` — crawlable lesson directory
- `app/sitemap.ts` and `app/robots.ts` — search-engine discovery files
- `app/about/`, `app/contact/`, `app/privacy/`, `app/terms/` — trust pages
- `app/ui/` — interactive lesson and homepage components
- `app/globals.css` — global styles and Tailwind CSS
- `public/` — public images and metadata assets

## Add a new daily lesson

1. Add the lesson content to `LESSONS` in `app/data/lessons.ts`.
2. Create its dated route under `app/daily/YYYY-MM-DD/page.tsx` using the current
   lesson page as the template.
3. Use the same lesson record for the interactive activity, metadata, structured
   data, and the server-rendered reference.

Every record in `LESSONS` is automatically added to `/lessons` and `/sitemap.xml`.

The application uses standard Next.js commands and can be deployed to Vercel
or another platform that supports Next.js.
